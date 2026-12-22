<div align="center">

# Sky Glob · Edge Hub

<img src="https://pbizk.com/assets/og-logo.jpg" alt="Sky Glob" width="420">

**Bookmarks gathering dust? One click to a start page.**

[![Sky Glob](https://pbizk.com/badge.svg?v=3)](https://pbizk.com/?utm_source=badge) &nbsp; English · [简体中文](README.zh-CN.md)

[![Product Hunt](https://img.shields.io/badge/Product%20Hunt-Live%20today-DA552F?style=for-the-badge&logo=producthunt&logoColor=white)](https://www.producthunt.com/products/sky-glob?launch=sky-glob)

Your whole web, on one page. A personal start page running on Cloudflare Workers — single-file deployment, KV for config and assets, D1 for articles and stats.

**Live demo: https://pbizk.com/** · **IP checker: https://ip.pbizk.com/**

</div>

---

![Import your browser bookmarks in one click](https://pbizk.com/assets/import-bookmarks.gif)

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/plartworker/sky-glob-portal)

One click: Cloudflare clones this repo, provisions KV + D1, and asks for your admin password. Static assets fall back to the canonical host until you upload your own.

## Features

- 47 curated sites in 5 categories (AI & Dev / Cloud & Domains / Network & Proxy / Utilities / Creative), with per-site detail pages and category landing pages
- Command palette (Ctrl+K), search suggestions, bang commands (!gh / !yt / !bd…), pinyin-initial and fuzzy search
- Quick-access Dock (heat-ranked + pinned), stars/heat/recent visits synced to KV
- 11 skins + night auto-switch, 2 languages (Chinese / English) (English by default for new visitors)
- Toolbox drawer (QR code / password / timestamp / JSON / Base64 / color), Pomodoro, sticky note, share image
- Domain-probe and Nezha node status, USD exchange rates, world clock, 3-day weather forecast
- Original content: 11 site-building guides (zh/en) and a serialized novel (8 chapters), visitor analytics (source / country / device / UV), a deployment-service landing page; health patrol every 6 hours, sites unreachable 3 times in a row are auto-discarded with a Telegram alert
- Admin panel: site CRUD, import/export (JSON / Chrome bookmarks), version history, TOTP 2FA, login rate-limiting and logs
- SEO/GEO: sitemap, llms.txt, JSON-LD, IndexNow auto-push, RSS
- PWA + new-tab extension (extension/), fully responsive (phone / tablet / desktop)

## Deploy manually

1. Create a Worker on Cloudflare and paste all of `code.js` into it.
2. Bind a KV namespace (binding name `SKY_GLOB_KV` or `SKY_GLOB_DATA`).
3. Set the `ADMIN_PASSWORD` secret to your admin password.
4. Optional: cron trigger `0 */6 * * *` (health patrol every 6 hours); bind a D1 database (`SKY_GLOB_DB`) for articles and visit stats — without it, the site falls back to KV and built-in content. Fill in Telegram / Nezha tokens in the admin panel to enable alerts and node status.

## Deployment service

Want your own start page or domain-probe monitor without the hassle? I offer a deployment service:
Telegram https://t.me/SKY_GLOB · Email j2eework@hotmail.com · GitHub https://github.com/plartworker

By **Shiguang** — Sky Glob IP checker: https://ip.pbizk.com · Domain probe: https://est.tst.loc.cc

## Layout

- `code.js` — the Worker (all pages and APIs)
- `assets/site.css` / `assets/app.js` / `assets/dict-en.js` — homepage CSS/JS and English dictionary sources (served from KV in production, assets v152; self-deploys fall back to pbizk.com assets)
- `wrangler.toml` — bindings for the one-click deploy
- `extension/` — Chrome/Edge new-tab extension
- `assets/logo/` — brand assets (moon-wreath logo dark/white/transparent, golden-koi favicon)
- `sky-ip/` — Sky Glob IP checker Worker (https://ip.pbizk.com, English at /en/*, sitemap.xml submitted to Google/Bing)
- `PRODUCT.md` / `PROMOTION.md` — product and promotion notes
- `patches/` — feature patch scripts (development history)

## Brand assets

The Sky Glob name, moon-wreath logo, golden-koi icon, and other brand assets are © 2026 Sky Glob, all rights reserved. They are **not** covered by the open-source license of the code in this repository and may not be used without prior written permission.


## Sky Glob IP — IP Checker

**https://ip.pbizk.com** (English: https://ip.pbizk.com/en) — IP purity score, DNS leak check, port scan, speed test, toolbox (JSON / QR / subnet / codec / password / short links) and AI tools, bilingual with its own sitemap (26 URLs). Source in `sky-ip/`.
