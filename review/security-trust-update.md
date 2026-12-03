# Security & Trust Update — 2026-12-03

Scope: site-wide hardening, no change to achievement data, storage IDs, guide release status or approved visual layout. Base commit: d0749a33be975fc3c0b1d35ad0e099569773a76e.

- Extracted each existing guide script byte-for-byte into its own local guide.js; removed inline image error handlers, replaced them with a first-party cover fallback script.
- Added HTML meta CSP: default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https://media.retroachievements.org https://images.launchbox-app.com; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'; worker-src 'none'; media-src 'none'; manifest-src 'self'; upgrade-insecure-requests.
- Inline styles retained deliberately to avoid changing approved artwork/layout. A meta CSP cannot enforce frame-ancestors or other header-only features; no custom HTTP headers claimed. No-referrer policy on pages and cover requests.
- External images retained because local redistribution permission has not been established. Only existing two image hosts allowed. No remote JS or network APIs intended.
- Added About & Privacy with truthful hosting and third-party image disclosures. No new analytics, cookies, personal contact data, login or account integration.
- Added canonical URLs and sitemap for published pages; removed noindex only from published guides 001/002. Guide 003 remains RC/noindex and omitted from sitemap. No indexing guarantee. No domain purchased.
- GitHub Pages HTTPS enforcement setting could not be read with connector; owner must confirm in Settings > Pages. Live site not accessible through web lookup. No antivirus verdict, reputation lookup result or firewall approval obtained; no classification requests submitted. The policy is not a means to bypass organizational network restrictions.
- Static checks: [{"path":"index.html","entries":0,"keys":[],"routeIds":0,"linkedAchievements":0,"inlineScripts":0,"inlineHandlers":0},{"path":"guides/need-for-speed-hot-pursuit-2/index.html","entries":97,"keys":["rmj:2999:base:v1"],"routeIds":0,"linkedAchievements":0,"inlineScripts":0,"inlineHandlers":0},{"path":"guides/warioware-touched/index.html","entries":45,"keys":["rmj:1199:base:v1"],"routeIds":0,"linkedAchievements":0,"inlineScripts":0,"inlineHandlers":0},{"path":"guides/new-super-mario-bros-wii/index.html","entries":86,"keys":["rmj:95:base:v1","rmj:95:route:v1"],"routeIds":349,"linkedAchievements":87,"inlineScripts":0,"inlineHandlers":0}]. Guide scripts preserved exactly. Browser test and deployment verification pending. No claim of penetration testing.

Official references:
https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP
https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors
