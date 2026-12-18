import pathlib, re
p = pathlib.Path.home()/"workspace/sky-glob-portal/code.js"
s = p.read_text()
assert "guide-grid" not in s

# 1) categories per guide
cats = {
 "domain-buying-guide":"域名", "dns-records-explained":"域名",
 "cloudflare-workers-nav-site":"部署", "vps-buying-guide":"服务器",
 "https-certificate-guide":"安全", "domain-migration-seo":"运营",
}
for slug, cat in cats.items():
    s = s.replace('{ slug:"%s", date:' % slug, '{ slug:"%s", cat:"%s", date:' % (slug, cat), 1)

# 2) simplePage CSS upgrade (shared by all inner pages, scalable)
old_css = '"main{max-width:760px;margin:0 auto;padding:48px 22px 72px}" +'
new_css = ('"main{max-width:920px;margin:0 auto;padding:40px 22px 72px}" +'
 '"body{background:radial-gradient(900px 500px at 80% -10%,rgba(245,158,11,.14),transparent 60%),radial-gradient(700px 420px at 0% 0%,rgba(56,189,248,.10),transparent 55%),#070b14;min-height:100vh}" +'
 '".lead{color:#c9cfda;font-size:16px;max-width:640px}" +'
 '".toolbar2{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:26px 0 18px}" +'
 '".chips{display:flex;flex-wrap:wrap;gap:8px}" +'
 '".chip{border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#e8e4d8;border-radius:999px;padding:7px 16px;font-size:14px;cursor:pointer;font-family:inherit}" +'
 '".chip:hover{border-color:#f59e0b}.chip.on{background:linear-gradient(120deg,#f59e0b,#fbbf24);color:#1a1205;font-weight:700;border-color:transparent}" +'
 '".gsearch{flex:1;min-width:180px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:9px 18px;color:#fff;font-size:14px;font-family:inherit;outline:none}" +'
 '".gsearch:focus{border-color:#f59e0b}" +'
 '".guide-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:16px}" +'
 '".gcard{display:block;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.10);border-radius:18px;padding:20px;transition:transform .18s ease,border-color .18s ease}" +'
 '".gcard:hover{transform:translateY(-3px);border-color:rgba(245,158,11,.55);text-decoration:none}" +'
 '".gcard h2{font-size:18px;line-height:1.45;margin:10px 0 8px;color:#fff}" +'
 '".gcard p{color:#b9c0cd;font-size:14px;margin:0}" +'
 '".tag{display:inline-block;font-size:12px;font-weight:700;color:#fbbf24;border:1px solid rgba(245,158,11,.5);border-radius:999px;padding:2px 10px}" +'
 '".gmeta{display:flex;justify-content:space-between;align-items:center}" +'
 '".empty{color:#9aa3b2;padding:40px 0;text-align:center;display:none}" +'
 '".foot{margin-top:44px;padding-top:20px;border-top:1px solid rgba(255,255,255,.1);color:#9aa3b2;font-size:14px}" +')
assert old_css in s
s = s.replace(old_css, new_css, 1)

# 3) guides index route rewrite
old_route_start = s.index('    if (url.pathname === "/guides"')
old_route_end = s.index('    if (url.pathname.startsWith("/guides/")')
new_route = '''    if (url.pathname === "/guides" && (method === "GET" || method === "HEAD")) {
      const cats = [...new Set(GUIDES.map((g) => g.cat || "指南"))];
      const body = "<p class=\\"meta\\">ORIGINAL GUIDES · 原创</p><h1>建站指南</h1>" +
        "<p class=\\"lead\\">域名、DNS、服务器、HTTPS 与边缘部署的实操经验，全部来自本站的真实运营过程。共 " + GUIDES.length + " 篇，持续更新。</p>" +
        "<div class=\\"toolbar2\\"><div class=\\"chips\\" id=\\"chips\\"><button class=\\"chip on\\" data-cat=\\"\\">全部</button>" +
        cats.map((c) => "<button class=\\"chip\\" data-cat=\\"" + escapeHtml(c) + "\\">" + escapeHtml(c) + "</button>").join("") +
        "</div><input class=\\"gsearch\\" id=\\"gsearch\\" type=\\"search\\" placeholder=\\"搜索指南…\\"></div>" +
        "<div class=\\"guide-grid\\" id=\\"grid\\">" +
        GUIDES.map((g) => "<a class=\\"gcard\\" href=\\"/guides/" + g.slug + "\\" data-cat=\\"" + escapeHtml(g.cat || "指南") + "\\" data-text=\\"" + escapeHtml(g.title + g.desc) + "\\">" +
          "<div class=\\"gmeta\\"><span class=\\"tag\\">" + escapeHtml(g.cat || "指南") + "</span><span class=\\"meta\\">" + g.date + "</span></div>" +
          "<h2>" + escapeHtml(g.title) + "</h2><p>" + escapeHtml(g.desc) + "</p></a>").join("") +
        "</div><p class=\\"empty\\" id=\\"empty\\">没有匹配的指南，换个关键词试试。</p>" +
        "<div class=\\"foot\\">想搭同款导航站？看 <a href=\\"/advertise\\">代部署服务</a> · <a href=\\"/\\">回到导航台 →</a></div>" +
        "<script>(function(){var cat='',q='';var cards=[].slice.call(document.querySelectorAll('.gcard'));var empty=document.getElementById('empty');" +
        "function apply(){var n=0;cards.forEach(function(c){var ok=(!cat||c.dataset.cat===cat)&&(!q||c.dataset.text.indexOf(q)>-1);c.style.display=ok?'':'none';if(ok)n++;});empty.style.display=n?'none':'block';}" +
        "document.getElementById('chips').addEventListener('click',function(e){if(e.target.tagName!=='BUTTON')return;cat=e.target.dataset.cat;" +
        "[].forEach.call(this.children,function(b){b.classList.toggle('on',b===e.target);});apply();});" +
        "document.getElementById('gsearch').addEventListener('input',function(){q=this.value.trim();apply();});})();</" + "script>";
      if (ctx) ctx.waitUntil(trackVisit(env, "/guides"));
      return new Response(simplePage("建站指南 · Sky Glob 导航台", "域名注册、DNS 解析、VPS 选购、HTTPS 证书、Cloudflare Workers 部署与域名迁移的实操指南。",
        "https://pbizk.com/guides", body),
        { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }

'''
s = s[:old_route_start] + new_route + s[old_route_end:]

# 4) article page: category tag + same-cat related first
s = s.replace('const others = GUIDES.filter((x) => x.slug !== g.slug).slice(0, 3);',
 'const others = GUIDES.filter((x) => x.slug !== g.slug).sort((a,b) => ((b.cat===g.cat)?1:0)-((a.cat===g.cat)?1:0)).slice(0, 3);', 1)
s = s.replace('"<h1>" + escapeHtml(g.title) + "</h1>" + g.body +',
 '"<p><span class=\\"tag\\">" + escapeHtml(g.cat || "指南") + "</span></p><h1>" + escapeHtml(g.title) + "</h1>" + g.body +', 1)

s = s.replace("sky-glob-v35", "sky-glob-v36")
p.write_text(s)
print("patched")
