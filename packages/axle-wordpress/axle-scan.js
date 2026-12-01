/**
 * axle WordPress plugin — client-side scanner.
 *
 * Loads the target URL in a hidden iframe, then loads the bundled axe-core
 * inside that frame and runs it on the frame's document (possible because
 * WordPress admin and the site frontend share an origin). When the scan
 * finishes the results are POSTed back to WP via admin-ajax.php and stored in
 * the axle_last_scan option so PHP can render the summary on the next load.
 *
 * No external network call at all — scanning and result storage happen
 * entirely within your own WordPress (axe-core in the iframe + admin-ajax.php).
 */
(function () {
    'use strict';

    const cfg = window.axleScanConfig;
    if (!cfg) return;

    const btn = document.getElementById('axle-scan-now-btn');
    const statusEl = document.getElementById('axle-scan-status');
    const frameWrap = document.getElementById('axle-scan-frame-wrap');
    if (!btn || !statusEl || !frameWrap) return;

    btn.addEventListener('click', function (e) {
        e.preventDefault();
        runScan(cfg.targetUrl);
    });

    async function runScan(targetUrl) {
        setStatus('Loading target page…');
        btn.disabled = true;

        try {
            const iframe = createHiddenIframe(targetUrl);
            frameWrap.appendChild(iframe);

            await waitForIframeLoad(iframe);
            setStatus('Running axe-core…');

            const results = await runAxeInside(iframe);
            const payload = {
                url: targetUrl,
                violations: stripForStorage(results.violations),
                summary: countBySeverity(results.violations),
                scanned_at: Date.now(),
            };

            frameWrap.innerHTML = '';

            setStatus('Saving results…');
            await saveResult(payload);

            setStatus('Scan complete — reloading…');
            window.location.reload();
        } catch (err) {
            frameWrap.innerHTML = '';
            const msg = err && err.message ? err.message : String(err);
            if (msg.indexOf('cross-origin') !== -1 || msg.indexOf('SecurityError') !== -1) {
                setStatus(
                    'Cross-origin scan blocked. The target URL must be on the same origin as this WordPress admin (or reachable without X-Frame-Options: DENY). Try the site home URL.'
                );
            } else {
                setStatus('Scan failed: ' + msg);
            }
            btn.disabled = false;
        }
    }

    function createHiddenIframe(url) {
        const f = document.createElement('iframe');
        f.src = url;
        f.setAttribute('aria-hidden', 'true');
        f.style.cssText =
            'position:absolute; left:-10000px; top:0; width:1280px; height:900px; visibility:hidden;';
        return f;
    }

    function waitForIframeLoad(iframe) {
        return new Promise(function (resolve, reject) {
            let settled = false;
            const timer = setTimeout(function () {
                if (settled) return;
                settled = true;
                reject(new Error('Target URL did not load within 30 seconds'));
            }, 30000);
            iframe.addEventListener('load', function () {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                // Give JS on the target page a moment to initialize.
                setTimeout(resolve, 250);
            });
            iframe.addEventListener('error', function () {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                reject(new Error('Failed to load target URL'));
            });
        });
    }

    /**
     * axe-core has to be running inside the frame. Calling a copy loaded in the
     * admin page on the <iframe> element tests only that element: it cannot read
     * the document inside and reports no violations, which is what every release
     * up to 1.3.0 did. So a scan that saw nothing at all is an error, never a
     * clean result.
     */
    async function runAxeInside(iframe) {
        const doc = iframe.contentDocument;
        if (!doc || !doc.documentElement) {
            throw new Error('cross-origin: the target page cannot be read');
        }
        await loadScript(doc, cfg.axeUrl);
        const axe = iframe.contentWindow.axe;
        if (!axe) {
            throw new Error('the scanner could not start inside the target page');
        }
        const results = await axe.run(doc, {
            runOnly: {
                type: 'tag',
                values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
            },
            resultTypes: ['violations', 'passes'],
        });
        if (!results.violations.length && !results.passes.length) {
            throw new Error('the page content could not be read, so no result was saved');
        }
        return results;
    }

    function loadScript(doc, src) {
        return new Promise(function (resolve, reject) {
            const blocked = new Error(
                'the scanner file could not be loaded inside the target page (a Content-Security-Policy may be blocking it)'
            );
            const timer = setTimeout(function () { reject(blocked); }, 30000);
            const script = doc.createElement('script');
            script.src = src;
            script.addEventListener('load', function () { clearTimeout(timer); resolve(); });
            script.addEventListener('error', function () { clearTimeout(timer); reject(blocked); });
            (doc.head || doc.documentElement).appendChild(script);
        });
    }

    function countBySeverity(violations) {
        const c = { critical: 0, serious: 0, moderate: 0, minor: 0 };
        for (let i = 0; i < violations.length; i++) {
            const k = violations[i].impact || 'minor';
            if (c[k] !== undefined) c[k] += violations[i].nodes.length;
        }
        return c;
    }

    function stripForStorage(violations) {
        // Keep enough to render the admin table; drop the heavy HTML snippets
        // beyond what's needed.
        return violations.map(function (v) {
            return {
                id: v.id,
                impact: v.impact,
                help: v.help,
                helpUrl: v.helpUrl,
                description: v.description,
                nodes: v.nodes.slice(0, 10).map(function (n) {
                    return {
                        html: (n.html || '').slice(0, 500),
                        target: n.target,
                        failureSummary: n.failureSummary,
                    };
                }),
            };
        });
    }

    async function saveResult(payload) {
        const body = new URLSearchParams();
        body.set('action', 'axle_save_scan');
        body.set('_wpnonce', cfg.nonce);
        body.set('payload', JSON.stringify(payload));
        const res = await fetch(cfg.ajaxUrl, {
            method: 'POST',
            credentials: 'same-origin',
            body: body,
        });
        if (!res.ok) throw new Error('Save failed (HTTP ' + res.status + ')');
        const json = await res.json();
        if (!json || !json.success) {
            throw new Error(json && json.data ? json.data : 'Save failed');
        }
    }

    function setStatus(msg) {
        statusEl.textContent = msg;
        statusEl.style.display = msg ? '' : 'none';
    }
})();
