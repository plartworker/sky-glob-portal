import pathlib
p=pathlib.Path.home()/"workspace/your_files/code.js"; s=p.read_text()
def rep(a,b):
    global s; assert a in s, a[:80]; s=s.replace(a,b,1)
# settings GET
rep('sponsorTitle: st.sponsorTitle || "", sponsorText: st.sponsorText || "", sponsorUrl: st.sponsorUrl || "",',
    'sponsorTitle: st.sponsorTitle || "", sponsorText: st.sponsorText || "", sponsorUrl: st.sponsorUrl || "",\n        affiliate: st.affiliate || {},')
# settings POST
rep('''      if (typeof body.sponsorUrl === "string") {
        const su = body.sponsorUrl.trim().slice(0, 500);
        if (su === "" || su.startsWith("https://")) st.sponsorUrl = su;
      }''',
'''      if (typeof body.sponsorUrl === "string") {
        const su = body.sponsorUrl.trim().slice(0, 500);
        if (su === "" || su.startsWith("https://")) st.sponsorUrl = su;
      }
      if (body.affiliate && typeof body.affiliate === "object") {
        st.affiliate = st.affiliate || {};
        for (const k of ["vultr", "digitalocean", "hetzner", "cloudflare"]) {
          const v = body.affiliate[k];
          if (typeof v === "string") {
            const vv = v.trim().slice(0, 500);
            if (vv === "" || vv.startsWith("https://")) st.affiliate[k] = vv;
          }
        }
      }''')
# state expose
rep('''      return jsonRes({
        ...state,
        sponsor,''',
'''      return jsonRes({
        ...state,
        sponsor,
        affiliate: st.affiliate || {},''')
# admin inputs
rep('''          <div class="form-row">
            <input class="field" id="sponsorUrlInput" placeholder="赞助位链接 https://…（非 https 忽略）" />
          </div>''',
'''          <div class="form-row">
            <input class="field" id="sponsorUrlInput" placeholder="赞助位链接 https://…（非 https 忽略）" />
          </div>
          <div class="form-row">
            <input class="field" id="affVultrInput" placeholder="联盟链接 Vultr https://…（留空=官网）" />
            <input class="field" id="affDoInput" placeholder="联盟链接 DigitalOcean https://…" />
          </div>
          <div class="form-row">
            <input class="field" id="affHetznerInput" placeholder="联盟链接 Hetzner https://…" />
            <input class="field" id="affCfInput" placeholder="联盟链接 Cloudflare https://…" />
          </div>''')
# save body
rep('''          sponsorUrl: document.getElementById("sponsorUrlInput").value.trim(),
        } : {}),''',
'''          sponsorUrl: document.getElementById("sponsorUrlInput").value.trim(),
          affiliate: {
            vultr: document.getElementById("affVultrInput").value.trim(),
            digitalocean: document.getElementById("affDoInput").value.trim(),
            hetzner: document.getElementById("affHetznerInput").value.trim(),
            cloudflare: document.getElementById("affCfInput").value.trim(),
          },
        } : {}),''')
# CSS
rep('/* ---------- 赞助位卡 ---------- */',
'''/* ---------- 联盟推荐卡 ---------- */
    .affiliate-card{position:relative;margin-top:12px;padding:14px 16px;border-radius:16px;background:var(--card-bg);border:1px solid var(--border);box-shadow:var(--shadow-sm)}
    .affiliate-card .af-title{font-weight:700;font-size:14px;margin-bottom:8px}
    .affiliate-card .af-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .affiliate-card a{display:block;padding:8px 10px;border-radius:10px;border:1px solid var(--border);text-decoration:none;color:inherit;font-size:13px;font-weight:600;transition:transform .15s ease,border-color .15s ease}
    .affiliate-card a:hover{transform:translateY(-1px);border-color:var(--accent)}
    .affiliate-card a span{display:block;font-size:11px;font-weight:400;opacity:.72;margin-top:2px}
    .affiliate-card .af-note{font-size:11px;opacity:.6;margin-top:8px}
    /* ---------- 赞助位卡 ---------- */''')
# front script: extend sponsor fetch handler
rep('''      var t = document.getElementById("sponsorTitleInput");''',
'''      var aff = (d && d.affiliate) || {};
      var affItems = [
        ["vultr", "Vultr", "全球 VPS · 按小时计费", "https://www.vultr.com/"],
        ["digitalocean", "DigitalOcean", "云服务器 · 新手友好", "https://www.digitalocean.com/"],
        ["hetzner", "Hetzner", "德国高性价比服务器", "https://www.hetzner.com/"],
        ["cloudflare", "Cloudflare", "CDN · 域名 · Workers", "https://www.cloudflare.com/"]
      ];
      var spCard = document.querySelector(".sponsor-card");
      if (spCard && !document.querySelector(".affiliate-card")) {
        var af = document.createElement("div");
        af.className = "affiliate-card";
        af.innerHTML = '<div class="af-title">🤝 精选推荐</div><div class="af-grid">' +
          affItems.map(function (it) {
            var u = aff[it[0]] && String(aff[it[0]]).startsWith("https://") ? aff[it[0]] : it[3];
            return '<a href="' + esc(u) + '" target="_blank" rel="sponsored noopener">' + it[1] + '<span>' + it[2] + '</span></a>';
          }).join("") +
          '</div><div class="af-note">通过推荐链接注册，你的价格不变，站长可能获得返佣</div>';
        spCard.parentNode.insertBefore(af, spCard.nextSibling);
      }
      [["affVultrInput","vultr"],["affDoInput","digitalocean"],["affHetznerInput","hetzner"],["affCfInput","cloudflare"]].forEach(function (pair) {
        var el = document.getElementById(pair[0]);
        if (el && aff[pair[1]]) el.value = aff[pair[1]];
      });
      var t = document.getElementById("sponsorTitleInput");''')
# SW bump
import re
m=re.search(r'sky-glob-v(\d+)',s); v=int(m.group(1))+1
s=s.replace('sky-glob-v'+m.group(1),'sky-glob-v'+str(v))
p.write_text(s); print("ok sw v",v)
