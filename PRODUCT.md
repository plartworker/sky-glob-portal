# Sky Glob · Product Notes

A single-file Cloudflare Worker personal start page, sellable as a deployment service.

## Selling points
- Single-file deploy, Cloudflare free tier is enough, no server to buy
- 11 skins, animated starfield hero, Stardust / Starship dual modes
- Bang search (!gh / !b / !yt), pinyin-initial filtering, keyboard flow (Ctrl+K)
- Stars, heat, recent visits and ordering sync across devices (KV)
- PWA, installable to phone home screen, works offline
- Site health patrol + Telegram alerts, domain probe / Nezha integration
- Admin console: Chrome bookmark import, export backup, version history, TOTP, login rate limit

## Delivery checklist
1. Buyer provides: Cloudflare account (their own), domain (optional), admin password (set by buyer)
2. Deploy: create Worker, paste code.js, bind KV (SKY_GLOB_DATA) and D1 (SKY_GLOB_DB), set Secret ADMIN_PASSWORD
3. Bind custom domain, verify homepage, admin login, KV sync
4. Optional: Telegram alerts, probe/Nezha integration, branding and site list customization

## Pricing (draft)
- Basic ¥150: deployment + domain binding + default sites
- Standard ¥350: site list + branding customization + alerts/probe integration
- Yearly maintenance ¥800: patrol, updates, incident handling

## Security rules
- Buyers create and keep their own passwords and tokens; rotate after delivery
- No custody of buyer accounts, no backdoors
