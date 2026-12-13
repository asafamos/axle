#!/usr/bin/env bash
# Read-only health check of what axle has published: site, checkout guard,
# packages and CI. Writes nothing, creates no checkout, uses no scan quota.
# Usage: bash scripts/health.sh
cd "$(dirname "$0")/.." || exit 2
SITE="${SITE:-https://axlescan.com}"
fail=0

ok()   { printf 'OK    %s\n' "$1"; }
bad()  { printf 'FAIL  %s\n' "$1"; fail=1; }
note() { printf 'NOTE  %s\n' "$1"; }
json() { python3 -I -c "import sys,json;d=json.load(sys.stdin);print($1)" 2>/dev/null; }
get()  { curl -s --max-time 30 "$@"; }

# Pages answer
for p in / /pricing /free-scan /statement /faq /terms /privacy /accessibility /llms.txt; do
  code=$(get -o /dev/null -w '%{http_code}' "$SITE$p")
  [ "$code" = "200" ] && ok "page $p" || bad "page $p -> $code"
done

# Only the Site plan is on sale
pricing=$(get "$SITE/pricing")
if [ -z "$pricing" ]; then
  bad "pricing page is empty"
else
  case "$pricing" in *'$19'*) ok "pricing shows \$19" ;; *) bad "pricing page has no \$19" ;; esac
  case "$pricing" in *'$299'*) bad "pricing mentions the hidden \$299 plan" ;; *) ok "no hidden plan on pricing" ;; esac
fi
code=$(get -o /dev/null -w '%{http_code}' -X POST "$SITE/api/polar/checkout" \
  -H 'Content-Type: application/json' -d '{"plan":"team"}')
[ "$code" = "410" ] && ok "checkout refuses hidden plans" || bad "checkout for a hidden plan -> $code (want 410)"

# Published versions against the ones in this repo
for d in axle-cli axle-mcp axle-netlify axle-cloudflare axle-vercel axle-storybook; do
  name=$(json 'd["name"]' < "packages/$d/package.json")
  local_v=$(json 'd["version"]' < "packages/$d/package.json")
  live_v=$(npm view "$name" version --prefer-online 2>/dev/null | tail -1)
  if [ -z "$live_v" ]; then note "npm $name: could not read"
  elif [ "$live_v" = "$local_v" ]; then ok "npm $name $live_v"
  else note "npm $name: published $live_v, repo $local_v"; fi
done

wp_local=$(sed -n 's/^Stable tag: *//p' packages/axle-wordpress/readme.txt | tr -d '\r ')
wp_json=$(get "https://api.wordpress.org/plugins/info/1.2/?action=plugin_information&request%5Bslug%5D=asafamos-accessibility-scanner")
wp_live=$(printf '%s' "$wp_json" | json 'd.get("version")')
wp_error=$(printf '%s' "$wp_json" | json 'd.get("error") or ""')
if [ -n "$wp_error" ]; then bad "WordPress.org plugin: $wp_error"
elif [ "$wp_live" = "$wp_local" ]; then ok "WordPress plugin $wp_live"
else note "WordPress: published ${wp_live:-?}, repo $wp_local"; fi
note "WordPress tested up to $(printf '%s' "$wp_json" | json 'd.get("tested")'), active installs $(printf '%s' "$wp_json" | json 'd.get("active_installs")') (0 means fewer than 10)"

vs_local=$(json 'd["version"]' < packages/axle-vscode/package.json)
vs_json=$(get -X POST "https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery" \
  -H 'Content-Type: application/json' -H 'Accept: application/json;api-version=3.0-preview.1' \
  -d '{"filters":[{"criteria":[{"filterType":7,"value":"asafamos.axle-a11y"}]}],"flags":914}')
vs_live=$(printf '%s' "$vs_json" | json 'd["results"][0]["extensions"][0]["versions"][0]["version"]')
vs_inst=$(printf '%s' "$vs_json" | json 'next((int(s["value"]) for s in d["results"][0]["extensions"][0]["statistics"] if s["statisticName"]=="install"), "?")')
[ "$vs_live" = "$vs_local" ] && ok "VS Code $vs_live" || note "VS Code: published ${vs_live:-?}, repo $vs_local"
note "VS Code installs ${vs_inst:-?}"

# The GitHub Action people run: v1 must be the newest v1.x.y release
tags=$(git ls-remote --tags https://github.com/asafamos/axle-action.git 2>/dev/null)
commit() { printf '%s\n' "$tags" | awk -v t="refs/tags/$1" '$2==t{s=$1} $2==t"^{}"{p=$1} END{print (p?p:s)}'; }
newest=$(printf '%s\n' "$tags" | sed -n 's#.*refs/tags/\(v1\.[0-9]*\.[0-9]*\)$#\1#p' | sort -t. -k2,2n -k3,3n | tail -1)
if [ -z "$newest" ]; then note "GitHub Action: could not read tags"
elif [ "$(commit v1)" = "$(commit "$newest")" ]; then ok "GitHub Action v1 = $newest"
else bad "GitHub Action: v1 does not point at $newest"; fi

# The nightly self-scan of the site: it must pass, and it must still be running
if command -v gh >/dev/null; then
  nightly=$(gh run list --workflow a11y-scheduled.yml --status completed --limit 1 --json conclusion,createdAt 2>/dev/null |
    json '"%s %d %s" % (d[0]["conclusion"], (__import__("time").time() - __import__("calendar").timegm(__import__("time").strptime(d[0]["createdAt"], "%Y-%m-%dT%H:%M:%SZ"))) // 86400, d[0]["createdAt"][:10])')
  read -r result age day <<<"$nightly"
  if [ -z "$result" ]; then note "nightly self-scan: could not read"
  elif [ "$result" != "success" ]; then bad "nightly self-scan $result on $day"
  elif [ "$age" -gt 3 ]; then bad "nightly self-scan has not run since $day"
  else ok "nightly self-scan passed on $day"; fi
fi

exit $fail
