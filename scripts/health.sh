#!/usr/bin/env bash
# Read-only health check of what axle has published: site, checkout guard,
# packages and CI. Writes nothing, creates no checkout, uses no scan quota.
# Usage: bash scripts/health.sh
cd "$(dirname "$0")/.." || exit 2
SITE="https://axlescan.com"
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
case "$pricing" in *'$19'*|*'19<'*|*'>19'*) ok "pricing shows 19" ;; *) bad "pricing page has no \$19" ;; esac
case "$pricing" in *'$299'*) bad "pricing mentions the hidden \$299 plan" ;; *) ok "no hidden plan on pricing" ;; esac
code=$(get -o /dev/null -w '%{http_code}' -X POST "$SITE/api/polar/checkout" \
  -H 'Content-Type: application/json' -d '{"plan":"team"}')
[ "$code" = "410" ] && ok "checkout refuses hidden plans" || bad "checkout for a hidden plan -> $code (want 410)"

# Published versions against the ones in this repo
for d in axle-cli axle-mcp axle-netlify axle-cloudflare axle-vercel; do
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
[ "$wp_live" = "$wp_local" ] && ok "WordPress plugin $wp_live" || note "WordPress: published ${wp_live:-?}, repo $wp_local"
note "WordPress tested up to $(printf '%s' "$wp_json" | json 'd.get("tested")'), active installs $(printf '%s' "$wp_json" | json 'd.get("active_installs")') (0 means fewer than 10)"

vs_local=$(json 'd["version"]' < packages/axle-vscode/package.json)
vs_json=$(get -X POST "https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery" \
  -H 'Content-Type: application/json' -H 'Accept: application/json;api-version=3.0-preview.1' \
  -d '{"filters":[{"criteria":[{"filterType":7,"value":"asafamos.axle-a11y"}]}],"flags":914}')
vs_live=$(printf '%s' "$vs_json" | json 'd["results"][0]["extensions"][0]["versions"][0]["version"]')
vs_inst=$(printf '%s' "$vs_json" | json 'next((int(s["value"]) for s in d["results"][0]["extensions"][0]["statistics"] if s["statisticName"]=="install"), "?")')
[ "$vs_live" = "$vs_local" ] && ok "VS Code $vs_live" || note "VS Code: published ${vs_live:-?}, repo $vs_local"
note "VS Code installs ${vs_inst:-?}"

# CI (skipped inside CI itself, where the newest run is this one)
if [ -z "$GITHUB_ACTIONS" ] && command -v gh >/dev/null; then
  last=$(gh run list --status completed --limit 1 --json conclusion,workflowName,createdAt 2>/dev/null |
    json '"%s|%s|%s" % (d[0]["conclusion"], d[0]["workflowName"], d[0]["createdAt"][:10])')
  case "$last" in
    success*) ok "CI ${last#success|}" ;;
    "") note "CI: could not read" ;;
    *) bad "CI $last" ;;
  esac
fi

exit $fail
