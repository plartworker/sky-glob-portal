const API_DOC = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>免费 IP 查询 API · Sky Glob IP</title>
<meta name="description" content="Sky Glob IP 免费 JSON API：IP 查询、纯净度评分、DNS 记录、端口检测，无需注册。">
<style>body{font-family:system-ui;max-width:820px;margin:40px auto;padding:0 20px;color:#2c3e50;line-height:1.7}
code{background:#eef4f8;padding:2px 8px;border-radius:6px}pre{background:#16222e;color:#dbe7f1;padding:16px;border-radius:12px;overflow:auto}details{border:1px solid #e2eaf2;border-radius:12px;padding:12px 16px;margin-bottom:10px;background:#fbfdff}
details[open]{border-color:#bcd3e6;background:#f4f9fc}
summary{cursor:pointer;font-weight:700;color:#23405c;list-style:none;display:flex;justify-content:space-between;align-items:center}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";color:#d9a441;font-size:18px;font-weight:800}
details[open] summary::after{content:"−"}
details p{margin:10px 0 2px}
@media(prefers-color-scheme:dark){details{background:#1b2b3a;border-color:#2c4256}details[open]{background:#20344a}summary{color:#dbe7f1}}
.genitem{padding:8px 12px;border-radius:10px;cursor:pointer;font-family:monospace}
.genitem:hover{background:#eef4f8}
.genitem.sel{background:#dbeafe;outline:2px solid #4a7fa5;color:#23405c;font-weight:700}
.aff{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.aff a{padding:10px 12px!important;height:86px;box-sizing:border-box;overflow:hidden}
.aff a b{font-size:14px}
.aff a span{font-size:12px}
</style>
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"></head><body>
<h1>✦ Sky Glob IP 免费 API</h1><p>无需注册、无需 Key，返回 JSON。请合理调用（建议每分钟不超过 60 次）。</p>
<h2>查询任意 IP</h2><p><code>GET https://ip.pbizk.com/api/lookup?ip=8.8.8.8</code></p>
<pre>{"ip":"8.8.8.8","country":"美国 · 弗吉尼亚州","city":"Ashburn","asn":"AS15169",
"org":"谷歌 Google","type":"机房 / 数据中心","score":50,"blacklist":"0/5 未命中"}</pre>
<h2>查询自己的 IP</h2><p><code>GET https://ip.pbizk.com/api/me</code></p>
<h2>域名解析</h2><p><code>GET https://ip.pbizk.com/api/dns?name=pbizk.com</code></p>
<h2>端口检测</h2><p><code>GET https://ip.pbizk.com/api/port?host=8.8.8.8&port=53</code></p>
<p><a href="/">← 回到 Sky Glob IP</a></p></body></html>`;
const VERSION = "1797916819";
const HTML = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sky Glob IP · IP 地址查询 / 纯净度检测</title>
<meta name="description" content="清新淡雅的 IP 检测：IP 地址、地理位置、ASN、机房/家宽、纯净度评分、DNS 黑名单、WebRTC 泄露、延迟测试。">
<link rel="manifest" href="/manifest.webmanifest"><link rel="alternate" hreflang="zh-CN" href="https://ip.pbizk.com/"><link rel="alternate" hreflang="en" href="https://ip.pbizk.com/en"><link rel="alternate" hreflang="x-default" href="https://ip.pbizk.com/">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✦</text></svg>">
<style>
*{box-sizing:border-box}body{margin:0;color:#2c3e50;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;
background:linear-gradient(160deg,#f2f7fb 0%,#eef4f1 55%,#f7f3ea 100%);min-height:100vh}
.wrap{max-width:1180px;margin:0 auto;padding:26px 20px 36px}
header{text-align:center;margin-bottom:18px;padding-bottom:14px;position:relative}
header::after{content:"";position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:220px;height:1px;
background:linear-gradient(90deg,transparent,#d9a441,transparent)}h1{font-size:30px;display:inline;font-family:Georgia,"Times New Roman",serif;font-style:italic;letter-spacing:.04em;
background:linear-gradient(100deg,#23405c 20%,#4a7fa5 55%,#d9a441 95%);-webkit-background-clip:text;background-clip:text;color:transparent;margin:0;font-weight:800;letter-spacing:.02em;color:#23405c}
h1 .star{color:#d9a441;-webkit-text-fill-color:#d9a441;font-style:normal}.sub{color:#8aa0b4;margin:0 0 0 16px;font-size:13.5px;display:inline;letter-spacing:.14em}.sub a{color:#4a7fa5;text-decoration:none}
.card{background:rgba(255,255,255,.82);border:1px solid #e2eaf2;border-radius:18px;padding:20px;margin-bottom:12px;box-shadow:0 6px 24px rgba(70,110,150,.07);backdrop-filter:blur(6px)}
.card h2{font-size:14px;margin:0 0 14px;color:#7a8a9c;font-weight:600;letter-spacing:.08em}
.search{display:flex;gap:10px}select{padding:13px 38px 13px 16px;border-radius:12px;border:1px solid #d7e2ec;background:rgba(255,255,255,.55) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%235b7a99' stroke-width='2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E") no-repeat right 14px center;color:#2c3e50;font-size:15px;outline:none;appearance:none;cursor:pointer}
select{backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 4px 16px rgba(90,130,170,.12)}
select:focus{border-color:#7fb2d9;box-shadow:0 0 0 3px rgba(127,178,217,.25)}
textarea{border-radius:14px;border:1px solid rgba(190,210,228,.7);background:rgba(255,255,255,.55);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);padding:14px 16px;color:#2c3e50;font-size:15px;outline:none;box-shadow:0 4px 16px rgba(90,130,170,.12);resize:vertical;box-sizing:border-box}
textarea:focus{border-color:#7fb2d9;box-shadow:0 0 0 3px rgba(127,178,217,.25)}
.ai-result{margin-top:14px;padding:18px 20px;border-radius:16px;background:linear-gradient(135deg,rgba(255,255,255,.65),rgba(235,244,250,.5));backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(190,210,228,.7);box-shadow:0 8px 24px rgba(90,130,170,.14);white-space:pre-wrap;line-height:1.75;color:#2c3e50;font-size:15px}
input{flex:1;padding:13px 16px;border-radius:12px;border:1px solid #d7e2ec;background:#fff;color:#2c3e50;font-size:15px;outline:none}
input:focus{border-color:#8fb8d8}button{padding:13px 26px;border:0;border-radius:12px;background:#4a7fa5;color:#fff;font-weight:700;cursor:pointer;font-size:15px}
button:hover{background:#3d6d91}.ip{font-size:36px;font-weight:800;color:#23405c;word-break:break-all;line-height:1.2}
.tag{display:inline-block;padding:2px 10px;border-radius:999px;background:#eaf2f8;color:#4a7fa5;font-size:12px;margin-left:8px;vertical-align:middle;font-weight:700}
.copy{margin-left:10px;padding:4px 12px;font-size:12px;background:#eef4f1;color:#4a7fa5;border-radius:999px;vertical-align:middle}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 28px;margin-top:18px}.k{color:#93a5b8;font-size:12.5px}.v{font-size:15.5px;margin-top:3px;word-break:break-all;color:#2c3e50}
.score-wrap{display:flex;align-items:center;gap:22px}.score{font-size:52px;font-weight:800;color:#23405c;line-height:1}
.bar{flex:1;height:10px;background:#e8eff5;border-radius:99px;overflow:hidden}.bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#7fc8a9,#e8c97a,#e89a7a);transition:width .6s}
.verdict{color:#5c7186;margin:12px 0 0;font-size:14px}
.aff{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px}
.aff a{background:#fff;border:1px solid #e2eaf2;border-radius:14px;padding:16px;color:#2c3e50;text-decoration:none}
.aff a:hover{border-color:#bcd2e4}.aff b{display:flex;align-items:center;gap:8px;margin-bottom:4px;color:#23405c}.aff img{width:20px;height:20px;border-radius:5px}.aff span{color:#93a5b8;font-size:13px}
footer a{text-decoration:none}
footer{margin-top:14px;padding:0;border:none}
.foot-card{position:relative;overflow:hidden;background:linear-gradient(135deg,rgba(255,255,255,.92),rgba(238,246,251,.92));border:1px solid #dbe7f1;border-radius:24px;padding:34px 36px 24px;box-shadow:0 18px 44px rgba(35,64,92,.08);text-align:left}
.foot-card::before{content:"";position:absolute;right:-70px;top:-70px;width:230px;height:230px;border-radius:50%;background:radial-gradient(circle,rgba(74,127,165,.16),transparent 68%)}
.foot-grid{position:relative;display:grid;grid-template-columns:1.35fr 1fr 1fr 1fr;gap:28px}
.foot-brand{justify-content:flex-start;font-size:20px;margin-left:-6px}
.foot-brand img{width:54px;height:54px}
.foot-tag{line-height:1.8;max-width:300px}
.foot-col h4{margin:4px 0 12px;color:#23405c;font-size:14px;letter-spacing:.06em}
.foot-col a{display:block;color:#5c7186;font-size:13.5px;line-height:2.15}
.foot-col a:hover{color:#2f6f9f;transform:translateX(2px)}
.foot-bottom{position:relative;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;border-top:1px solid #e2eaf2;margin-top:26px;padding-top:16px;color:#93a5b8;font-size:12.5px;line-height:1.8}
@media(max-width:900px){.foot-grid{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.foot-grid{grid-template-columns:1fr}.foot-card{padding:26px 22px 20px}}
@media(prefers-color-scheme:dark){.foot-card{background:linear-gradient(135deg,rgba(24,36,48,.94),rgba(18,32,42,.94));border-color:#26384a}.foot-col h4{color:#e6f0f8}.foot-bottom{border-color:#26384a}}
.foot-brand{display:flex;align-items:center;justify-content:flex-start;gap:10px;font-size:17px;font-weight:800;color:#23405c;letter-spacing:.02em}
.foot-brand img{width:42px;height:42px}
.foot-tag{color:#93a5b8;font-size:13px;margin-top:6px}
.foot-links{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:16px 0 4px}
.foot-links a{padding:7px 16px;border:1px solid #dbe7f1;border-radius:999px;background:#fff;color:#4a7fa5;font-size:13px;font-weight:700}
.foot-links a:hover{background:#4a7fa5;color:#fff}
.foot-meta{color:#a3b3c4;font-size:12.5px;line-height:1.9;margin-top:12px}
@media(prefers-color-scheme:dark){footer{border-color:#26384a}.foot-brand{color:#e6f0f8}.foot-links a{background:#1b2b3a;border-color:#2c4256;color:#9db8cc}}

.ok{color:#3d9970}.warn{color:#d98a41}
.dns-row{display:flex;justify-content:space-between;gap:16px;padding:9px 12px;background:#f4f8fb;border-radius:10px;margin-top:8px;flex-wrap:wrap}
.dns-ip{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13.5px;color:#23405c;word-break:break-all}
.dns-meta{color:#93a5b8;font-size:12.5px;white-space:nowrap}
.dns-concl{margin-top:12px;display:inline-block;padding:5px 14px;border-radius:999px;font-size:13px;font-weight:700}
.dns-concl.bad{background:#fdf0e6;color:#c96a1e}.dns-concl.good{background:#e9f6ef;color:#2e7d5b}
.span2{grid-column:1/-1}
.layout{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:16px;align-items:start}
aside .card{padding:20px}aside .aff{grid-template-columns:1fr 1fr}
@media(max-width:900px){.layout{grid-template-columns:1fr}}
.topnav{display:flex;gap:8px;justify-content:center;margin-bottom:16px;flex-wrap:wrap}
.topnav .tab{padding:11px 26px;font-size:15px}
.tabs{display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap}
.tab{padding:9px 20px;border-radius:999px;background:#eef4f8;color:#5c7186;font-weight:700;cursor:pointer;border:1px solid #e2eaf2;font-size:14px}
.tab.active{background:#4a7fa5;color:#fff;border-color:#4a7fa5}
.tabpane{display:none}.tabpane.active{display:block}
.sharebtn{background:#eef4f8;color:#4a7fa5;padding:8px 14px;font-size:13px;border:1px solid #dbe7f1}
.sharebtn:hover{background:#4a7fa5;color:#fff}
@media(max-width:600px){.grid{grid-template-columns:1fr}.ip{font-size:27px}.search{flex-direction:column}}
@media(prefers-color-scheme:dark){
body{background:linear-gradient(160deg,#101820,#12202a 55%,#1a1c22);color:#dbe7f1}
.card{background:rgba(24,36,48,.88);border-color:#26384a;box-shadow:none}
h2,.k{color:#8aa6bd}.v{color:#e6f0f8}input{background:#16222e;border-color:#2c4256;color:#e6f0f8}
.tab{background:#1b2b3a;color:#9db8cc;border-color:#2c4256}.tab.active{background:#4a7fa5;color:#fff}
.dns-row{background:#1b2b3a}.aff a{background:#1b2b3a;border-color:#2c4256}.aff span{color:#8aa6bd}
.sharebtn{background:#1b2b3a;border-color:#2c4256;color:#9db8cc}footer{color:#6d8598}}
details{border:1px solid #e2eaf2;border-radius:12px;padding:12px 16px;margin-bottom:10px;background:#fbfdff}
details[open]{border-color:#bcd3e6;background:#f4f9fc}
summary{cursor:pointer;font-weight:700;color:#23405c;list-style:none;display:flex;justify-content:space-between;align-items:center}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";color:#d9a441;font-size:18px;font-weight:800}
details[open] summary::after{content:"−"}
details p{margin:10px 0 2px}
@media(prefers-color-scheme:dark){details{background:#1b2b3a;border-color:#2c4256}details[open]{background:#20344a}summary{color:#dbe7f1}}
.genitem{padding:8px 12px;border-radius:10px;cursor:pointer;font-family:monospace}
.genitem:hover{background:#eef4f8}
.genitem.sel{background:#dbeafe;outline:2px solid #4a7fa5;color:#23405c;font-weight:700}
.aff{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.aff a{padding:10px 12px!important;height:86px;box-sizing:border-box;overflow:hidden}
.aff a b{font-size:14px}
.aff a span{font-size:12px}
</style>
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"></head>
<body><div class="wrap">
<header><h1><img src="https://pbizk.com/assets/logo-mark-transparent.png" alt="Sky Glob" width="38" height="38" style="border-radius:50%;vertical-align:-9px;margin-right:8px">Sky Glob IP</h1>
<p class="sub">IP 查询 · 纯净度检测 · 泄露检查 &nbsp;|&nbsp; <a href="https://pbizk.com" target="_blank" rel="noopener">Sky Glob 导航台</a> &nbsp;|&nbsp; <a href="#" onclick="toggleLang();return false" id="langbtn">EN</a></p></header>
<nav class="topnav">
<button class="tab active" onclick="switchTop(this,'ip')">IP 检测</button>
<button class="tab" onclick="switchTop(this,'dns')">域名解析</button>
<button class="tab" onclick="switchTop(this,'port')">端口检测</button>
<button class="tab" onclick="switchTop(this,'speed')">下载测速</button>
<button class="tab" onclick="switchTop(this,'tools')">工具箱</button>
</nav>
<div class="layout"><main>

<div class="card" data-group="ip"><h2>查询任意 IP</h2>
<div class="search"><input id="q" placeholder="输入 IP，如 8.8.8.8；多个用空格或逗号分隔" onkeydown="if(event.key==='Enter')lookup()"><button onclick="lookup()">查询</button></div>
<div class="grid" id="qgrid"></div>
</div>

<div class="card" data-group="ip"><h2>你的 IP 地址</h2>
<div class="ip" id="ip">检测中…</div><div class="grid" id="grid"></div></div>

<div class="card" data-group="ip" id="mapcard" hidden><h2>IP 归属地图</h2>
<div style="position:relative"><div id="mapframe" style="width:100%;height:300px;border-radius:12px;z-index:0"></div>
<div id="mapinfo" style="position:absolute;left:12px;bottom:12px;z-index:500;background:rgba(255,255,255,.92);border-radius:10px;padding:10px 14px;font-size:13px;color:#23405c;box-shadow:0 4px 14px rgba(0,0,0,.15)"></div></div>
<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
<button class="sharebtn" onclick="mapDistance()">测算到我的距离</button>
<span class="v" id="mapdist" style="align-self:center"></span></div>
<div class="search" style="margin-top:10px"><input id="revgeo" placeholder="坐标反查：50.1049, 8.6295"><button onclick="revGeo()">反查地名</button></div>
<div class="v" id="revresult" style="margin-top:8px"></div>
<div style="margin-top:14px"><button class="sharebtn" onclick="nearbyAddr()">生成归属地附近 6 个住宅地址</button>
<div id="addrresult" style="margin-top:10px"></div></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script></div>
<div class="card" data-group="ip"><h2>纯净度评分（越高越干净）</h2>
<div class="score-wrap"><div class="score" id="score">--</div><div class="bar"><i id="bar" style="width:0"></i></div></div>
<p class="verdict" id="verdict"></p></div>

<div class="card" data-group="ip"><h2>泄露与连接检查</h2><div class="grid" id="leak">
<div><div class="k">WebRTC 本地 IP</div><div class="v" id="webrtc">检测中…</div></div>
<div><div class="k">IPv4 / IPv6 双栈</div><div class="v" id="dual">检测中…</div></div>
<div><div class="k">到本站延迟</div><div class="v" id="ping">检测中…</div></div>
<div><div class="k">浏览器 / 系统</div><div class="v" id="ua"></div></div>
<div class="span2"><div class="k">DNS 服务器（泄露检测）</div><div id="dnsleak" style="margin-top:4px">检测中…</div></div>
</div></div>

<div class="card" data-group="ip"><h2>流媒体 / AI 解锁检测（你的出口）</h2><div class="grid" id="unlock">
<div><div class="k">ChatGPT</div><div class="v" id="u-chatgpt">检测中…</div></div>
<div><div class="k">Netflix</div><div class="v" id="u-netflix">检测中…</div></div>
<div><div class="k">YouTube Premium</div><div class="v" id="u-youtube">检测中…</div></div>
<div><div class="k">Disney+</div><div class="v" id="u-disney">检测中…</div></div>
</div><p class="verdict">前端连通性估算，结果仅供参考。</p></div>

<div class="card" data-group="dns" hidden><h2>域名解析查询</h2>
<div class="search"><input id="dq" placeholder="输入域名，如 pbizk.com" onkeydown="if(event.key==='Enter')dnsLookup()"><button onclick="dnsLookup()">查询</button></div>
<div id="dnsresult"></div>
<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">
<button class="sharebtn" onclick="whoisLookup()">WHOIS 查询</button>
<button class="sharebtn" onclick="sslCheck()">SSL 证书检测</button></div>
<div id="whoisresult" style="margin-top:12px"></div></div>
<div class="card" data-group="port" hidden><h2>端口开放检测</h2>
<div class="search"><input id="phost" placeholder="IP 或域名，如 8.8.8.8"><input id="pport" placeholder="端口，如 443" style="flex:0 0 130px"><button onclick="portCheck()">检测</button></div>
<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
<button class="sharebtn" onclick="presetPort(22)">22 SSH</button>
<button class="sharebtn" onclick="presetPort(80)">80 HTTP</button>
<button class="sharebtn" onclick="presetPort(443)">443 HTTPS</button>
<button class="sharebtn" onclick="presetPort(3389)">3389 RDP</button>
<button class="sharebtn" onclick="presetPort(8080)">8080</button>
<button class="sharebtn" onclick="presetPort(53)">53 DNS</button></div>
<div class="v" id="portresult" style="margin-top:12px"></div><p class="verdict">注：Cloudflare 自身 IP 段的端口无法从边缘检测，会误报关闭。</p></div>
<div class="card" data-group="speed" hidden><h2>下载速度测试</h2>
<button onclick="speedTest()">开始测速</button>
<button class="sharebtn" onclick="multiPing()" style="margin-left:10px">多节点延迟</button>
<div id="multiping" style="margin-top:12px"></div> <span class="v" id="speed" style="margin-left:12px"></span></div>

<div class="card" data-group="dns" hidden><h2>域名比价</h2>
<div class="search"><input id="priceq" placeholder="输入域名，如 example.com"><button onclick="domainPrice()">查价格</button></div>
<div id="priceresult" style="margin-top:12px"></div></div>
<div class="card" data-group="tools" id="tool-ai" hidden><h2>AI 工具</h2>
<div class="search"><select id="aimode"><option value="summary">AI 摘要</option><option value="translate">中译英</option><option value="name">AI 起名</option><option value="polish">文本润色</option></select>
<button onclick="aiTool()">生成</button></div>
<textarea id="aiinput" rows="4" style="width:100%;margin-top:10px" placeholder="输入内容…"></textarea>
<div id="airesult" class="ai-result" hidden></div>
<p style="margin:14px 0 0;font-size:14px;color:#5c7186">想把 AI 内容改成真人口吻、带个人经验和场景数据？试试 <a href="https://human.pbizk.com" style="color:#4a7fa5;font-weight:700">真人润色 https://human.pbizk.com</a>，稳重/口语/犀利三版一次出。</p></div>
<div class="card" data-group="tools" id="tool-short" hidden><h2>短链接生成</h2>
<div class="search"><input id="shorturl" placeholder="输入长链接 https://…"><button onclick="shorten()">生成短链</button></div>
<div id="shortresult" style="margin-top:12px"></div></div>
<div class="card" data-group="tools" id="tool-subnet" hidden><h2>子网计算器</h2>
<div class="search"><input id="cidr" placeholder="如 192.168.1.0/24"><button onclick="cidrCalc()">计算</button></div>
<div id="cidrresult" style="margin-top:12px"></div></div>
<div class="card" data-group="tools" id="tool-codec" hidden><h2>编解码 / 时间戳</h2>
<textarea id="codec" rows="3" placeholder="输入文本" style="width:100%;padding:12px;border:1px solid #dbe7f1;border-radius:12px;font:inherit"></textarea>
<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
<button class="sharebtn" onclick="codecDo('b64e')">Base64 编码</button>
<button class="sharebtn" onclick="codecDo('b64d')">Base64 解码</button>
<button class="sharebtn" onclick="codecDo('urle')">URL 编码</button>
<button class="sharebtn" onclick="codecDo('urld')">URL 解码</button>
<button class="sharebtn" onclick="codecDo('ts')">时间戳→日期</button>
<button class="sharebtn" onclick="codecDo('now')">当前时间戳</button></div>
<div id="codecresult" class="v" style="margin-top:12px;word-break:break-all;cursor:pointer" title="点击复制" onclick="copyText(this)"></div></div>
<div class="card" data-group="tools" id="tool-gen" hidden><h2>密码 / UUID 生成</h2>
<div style="display:flex;gap:8px;flex-wrap:wrap">
<button class="sharebtn" onclick="genPass()">生成强密码（16位）</button>
<button class="sharebtn" onclick="genUuid()">生成 UUID ×5</button></div>
<div id="genresult" class="v" style="margin-top:12px;word-break:break-all;cursor:pointer" title="点击复制" onclick="copyGen()"></div></div>
<div class="card" data-group="tools" id="tool-json" hidden><h2>JSON 格式化</h2>
<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
<button onclick="jsonFmt()">格式化</button>
<button class="sharebtn" onclick="jsonMin()">压缩</button>
<button class="sharebtn" onclick="jsonEscape()">转义</button>
<button class="sharebtn" onclick="jsonUnescape()">反转义</button>
<button class="sharebtn" onclick="jsonSort()">排序</button>
<button class="sharebtn" onclick="jsonClear()">清空</button>
<button class="sharebtn" onclick="jsonCopy()" style="margin-left:auto">复制结果</button>
<button class="sharebtn" onclick="jsonDownload()">下载</button>
<button class="sharebtn" onclick="jsonExample()">示例</button></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
<div><div class="k" style="margin-bottom:6px">输入</div>
<textarea id="jsonin" rows="12" placeholder='{"a":1}' style="width:100%;padding:16px 20px;border:1px solid #2c4256;border-radius:12px;font-family:monospace;font-size:14px;line-height:1.6;background:#16222e;color:#dbe7f1;height:320px;resize:vertical"></textarea></div>
<div><div class="k" style="margin-bottom:6px">输出</div>
<pre id="jsonout" style="margin:0;padding:16px 20px;border-radius:12px;background:#1e1e1e;font-size:14px;line-height:1.6;color:#dbe7f1;font-family:monospace;height:320px;white-space:pre-wrap;word-break:break-all;overflow:auto"></pre></div>
</div></div>
<div class="card" data-group="tools" id="tool-qr" hidden><h2>二维码生成</h2>
<div class="search"><input id="qrtext" placeholder="输入文本或链接"><button onclick="genQr()">生成</button></div>
<div id="qrresult" style="margin-top:14px;text-align:center"></div></div>
</main><aside><div class="card" id="historyCard" hidden><h2>最近查询</h2><div id="history"></div><div id="trend" style="margin-top:10px"></div></div>

<div class="card">
<div style="text-align:center;padding:4px 0 2px">
<button onclick="shareCard()" style="width:100%;background:linear-gradient(100deg,#4a7fa5,#6aa3c4 60%,#d9a441 130%);box-shadow:0 6px 18px rgba(74,127,165,.35)">生成分享卡片</button>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
<button class="sharebtn" onclick="shareTo('x')" style="padding:11px">𝕏 &nbsp;X</button>
<button class="sharebtn" onclick="shareTo('tg')" style="padding:11px">✈ Telegram</button>
<button class="sharebtn" onclick="shareTo('wb')" style="padding:11px">微博</button>
<button class="sharebtn" onclick="shareTo('copy')" style="padding:11px">复制链接</button>
</div></div>
<div id="sharewrap" style="margin-top:14px"></div></div>

<div class="card"><h2>📖 知识库</h2>
<details><summary><b>IP 纯净度是什么？</b></summary><p class="verdict">纯净度衡量一个 IP 被风控系统信任的程度。家宽 IP 最干净，机房 IP 次之，被滥用过的 IP（发垃圾邮件、刷号）会被列入黑名单。本站评分综合 IP 类型（家宽/机房）与五大 DNS 黑名单（SpamCop、UCEProtect、Barracuda、SORBS、PSBL）命中情况：95 分起步，机房 IP 扣 45，每命中一个黑名单扣 15。</p></details>
<details><summary><b>ASN 是什么？</b></summary><p class="verdict">ASN（自治系统号）是运营商在互联网上的身份证，如 AS31898 是 Oracle、AS15169 是 Google、AS13335 是 Cloudflare。看 ASN 就能判断 IP 属于哪家运营商、是机房还是家宽。风控系统常用 ASN 段做批量封禁，所以同一 ASN 下的 IP 命运相连。</p></details>
<details><summary><b>DNS 泄露怎么修？</b></summary><p class="verdict">开代理后 DNS 还走本地运营商，就是 DNS 泄露，网站能看到你的真实所在地。修法：代理客户端开启「远程 DNS / Fake-IP」模式，或把系统 DNS 改成 1.1.1.1 / 8.8.8.8 并确保走代理。修完刷新本页，DNS 服务器应只剩代理那边的。</p></details>
<details><summary><b>WebRTC 泄露是什么？</b></summary><p class="verdict">浏览器 WebRTC 功能可能暴露你的真实本地 IP，绕过代理。Chrome 已用 mDNS 混淆本地 IP，一般显示「未泄露」。如显示真实内网 IP，可在浏览器设置或代理插件里禁用 WebRTC。注意 WebRTC 暴露的通常是局域网 IP，公网 IP 暴露风险更高。</p></details>
<details><summary><b>机房 IP 和家宽 IP 有什么区别？</b></summary><p class="verdict">家宽 IP 来自家庭宽带，风控信任度高；机房 IP 来自数据中心（VPS），容易被识别为代理，注册账号、看流媒体时更容易被限制。选 VPS 时可用本站先查 IP 类型和黑名单。介于两者之间的是商宽（商业宽带），信任度居中。</p></details>
<details><summary><b>DNS 黑名单（DNSBL）是什么？</b></summary><p class="verdict">DNSBL 是反垃圾邮件组织维护的 IP 黑名单数据库，通过 DNS 查询判断 IP 是否被列入。发过垃圾邮件、被用作开放代理或僵尸节点的 IP 会被收录。命中黑名单的 IP 发邮件容易进垃圾箱，注册账号也更容易触发验证。本站查五大主流名单。</p></details>
</div>

<div class="card"><h2>🤝 常用 VPS / 域名（推广链接）</h2><div class="aff">
<a href="https://www.oracle.com/cloud/free/" rel="noopener" target="_blank"><b><img src="https://www.google.com/s2/favicons?domain=oracle.com&sz=64" alt="" loading="lazy">Oracle Cloud</b><span>免费 ARM 2C12G</span></a>
<a href="https://aws.amazon.com/free/" rel="noopener" target="_blank"><b><img src="https://www.google.com/s2/favicons?domain=aws.amazon.com&sz=64" alt="" loading="lazy">AWS</b><span>$100+$100</span></a>
<a href="https://cloud.google.com/free" rel="noopener" target="_blank"><b><img src="https://www.google.com/s2/favicons?domain=cloud.google.com&sz=64" alt="" loading="lazy">Google Cloud</b><span>$300 · e2-micro</span></a>
<a href="https://www.vultr.com/?ref=9943034" rel="sponsored noopener" target="_blank"><b><img src="https://www.google.com/s2/favicons?domain=vultr.com&sz=64" alt="" loading="lazy">Vultr</b><span>东京/新加坡</span></a>
<a href="https://bandwagonhost.com/aff.php?aff=86714" rel="sponsored noopener" target="_blank"><b><img src="https://www.google.com/s2/favicons?domain=bandwagonhost.com&sz=64" alt="" loading="lazy">搬瓦工</b><span>CN2 GIA</span></a>
<a href="https://my.racknerd.com/aff.php?aff=23052" rel="sponsored noopener" target="_blank"><b><img src="https://www.google.com/s2/favicons?domain=racknerd.com&sz=64" alt="" loading="lazy">RackNerd</b><span>年付特价</span></a>
<a href="https://namecheap.pxf.io/X4V6Bo" rel="sponsored noopener" target="_blank"><b><img src="https://www.google.com/s2/favicons?domain=namecheap.com&sz=64" alt="" loading="lazy">Namecheap</b><span>域名 · 免费隐私</span></a>
</div></div>

</aside></div>
<footer><div class="foot-card">
<div class="foot-grid">
<div>
<div class="foot-brand"><img src="https://pbizk.com/assets/logo-mark-transparent.png" alt="Sky Glob">Sky Glob IP</div>
<div class="foot-tag">IP 查询 · 纯净度检测 · 泄露检查<br>轻、快、随处可达，跑在 Cloudflare 边缘。</div>
</div>
<nav class="foot-col"><h4>检测</h4><a href="/">IP 纯净度</a><a href="/dns">DNS 解析</a><a href="/port">端口检测</a><a href="/speed">下载测速</a></nav>
<nav class="foot-col"><h4>工具</h4><a href="/tools">工具箱</a><a href="/tools/ai">AI 工具</a><a href="https://human.pbizk.com">真人润色</a><a href="/tools/short">短链接</a><a href="/api-doc">免费 API</a></nav>
<nav class="foot-col"><h4>Sky Glob</h4><a href="https://pbizk.com">导航台</a><a href="https://pbizk.com/guides">建站指南</a><a href="https://pbizk.com/novel">连载小说</a><a href="https://t.me/sky_glob_off">Telegram 频道</a></nav>
</div>
<div class="foot-bottom"><span>数据来源：Cloudflare 边缘 · ip.sb · 五大 DNS 黑名单，仅供参考 · <span id="todaycount"></span></span><span>© 2026 Sky Glob · Logo 与品牌资产保留所有权利，未经许可不得使用</span></div>
</div></footer>
</div><script>
function rows(el,d){var en=(typeof langZh!=="undefined"&&!langZh);var items=[["国家 / 地区",en?(d.country_en||d.country):d.country],["城市",en?(d.city_en||d.city):d.city],["ASN",d.asn],["运营商 / 组织",en?(d.org_en||d.org):d.org],["IP 类型",d.type],["时区",en?(d.timezone_en||d.timezone):d.timezone],["经纬度",d.latlon],["Cloudflare 节点",en?(d.colo_en||d.colo):d.colo],["DNS 黑名单",d.blacklist],["反向 DNS",d.ptr]];
el.innerHTML=items.filter(function(x){return x[1]}).map(function(x){
var label=en&&typeof EN!=="undefined"&&EN[x[0]]?EN[x[0]]:x[0];
var val=x[1];if(en&&typeof EN!=="undefined"&&EN[val])val=EN[val];
if(en)val=String(val).replace("未命中","not listed");
return '<div><div class="k">'+label+'</div><div class="v">'+val+'</div></div>'}).join("")}
var myIp="";
var lastData=null;
function show(d){myIp=d.ip;lastData=d;
document.getElementById("ip").innerHTML=d.ip+(d.version?'<span class="tag">'+d.version+'</span>':"")+'<button class="copy" onclick="copyIp()">复制</button>';
rows(document.getElementById("grid"),d);
document.getElementById("score").textContent=d.score;document.getElementById("bar").style.width=d.score+"%";
document.getElementById("verdict").textContent=d.verdict;saveTrend(d.ip,d.score);
if(d.latlon){var parts=d.latlon.split(",");showMap(parseFloat(parts[0]),parseFloat(parts[1]),d)}}
function copyIp(){navigator.clipboard&&navigator.clipboard.writeText(myIp)}
fetch("/api/me").then(function(r){return r.json()}).then(show).catch(function(){document.getElementById("ip").textContent="检测失败，请刷新"});
function lookup(){var raw=document.getElementById("q").value.trim();if(!raw)return;
var ips=raw.split(/[\s,，;]+/).filter(Boolean).slice(0,10);
var el=document.getElementById("qgrid");el.innerHTML='<div class="v">查询中…</div>';
if(ips.length===1){el.style.display="";var ip=ips[0];
fetch("/api/lookup?ip="+encodeURIComponent(ip)).then(function(r){return r.json()}).then(function(d){
if(d.error){el.innerHTML='<div class="v warn">'+d.error+"</div>";return}
rows(el,d);saveHistory(ip);if(d.latlon){var p=d.latlon.split(",");showMap(parseFloat(p[0]),parseFloat(p[1]),d)}}).catch(function(){el.innerHTML='<div class="v warn">查询失败</div>'});return}
Promise.all(ips.map(function(ip){return fetch("/api/lookup?ip="+encodeURIComponent(ip)).then(function(r){return r.json()}).catch(function(){return{ip:ip,error:1}})}))
.then(function(list){el.style.display="block";el.innerHTML=list.map(function(d){
return '<div class="dns-row"><span class="dns-ip">'+d.ip+'</span><span class="dns-meta">'+
(d.error?"查询失败":("纯净度 "+d.score+" · "+d.country+" · "+d.city+" · "+d.type+" · "+d.blacklist))+'</span></div>'}).join("");
ips.forEach(saveHistory);showMapMulti(list)})}
// WebRTC
try{var pc=new RTCPeerConnection({iceServers:[{urls:"stun:stun.cloudflare.com:3478"}]});var found={};
pc.createDataChannel("x");pc.createOffer().then(function(o){pc.setLocalDescription(o)});
pc.onicecandidate=function(e){if(!e.candidate){var list=Object.keys(found);
document.getElementById("webrtc").innerHTML=list.length?('<span class="warn">'+list.join("、")+"（真实本地 IP 已暴露）"+"</span>"):'<span class="ok">未泄露</span>';pc.close();return}
var parts=e.candidate.candidate.split(" ");var addr=parts[4]||"";if(addr.indexOf(".")>-1&&addr.indexOf(".local")===-1&&/^[0-9.]+$/.test(addr))found[addr]=1};
setTimeout(function(){if(document.getElementById("webrtc").textContent==="检测中…")document.getElementById("webrtc").innerHTML='<span class="ok">未泄露</span>'},4000);
}catch(e){document.getElementById("webrtc").textContent="不支持"}
// dual stack
Promise.allSettled([fetch("https://api4.ipify.org?format=json").then(function(r){return r.json()}),
fetch("https://api6.ipify.org?format=json").then(function(r){return r.json()})]).then(function(res){
var v4=res[0].status==="fulfilled"?res[0].value.ip:"无",v6=res[1].status==="fulfilled"?res[1].value.ip:"无";
document.getElementById("dual").textContent="IPv4: "+v4+" · IPv6: "+v6});
// ping
(function(){var t0=performance.now();fetch("/api/me",{cache:"no-store"}).then(function(){
document.getElementById("ping").textContent=Math.round(performance.now()-t0)+" ms"})})();
(function(){var ua=navigator.userAgent,os="未知系统",br="未知浏览器";
if(/Windows NT 10/.test(ua))os="Windows 10/11";else if(/Windows/.test(ua))os="Windows";
else if(/Mac OS X/.test(ua))os="macOS";else if(/Android/.test(ua))os="Android";
else if(/iPhone|iPad/.test(ua))os="iOS";else if(/Linux/.test(ua))os="Linux";
if(/Edg/.test(ua))br="Edge";else if(/OPR|Opera/.test(ua))br="Opera";
else if(/Chrome/.test(ua))br="Chrome";else if(/Firefox/.test(ua))br="Firefox";
else if(/Safari/.test(ua))br="Safari";
document.getElementById("ua").textContent=br+" · "+os})();
// DNS leak via bash.ws
(function(){var id="";var chars="abcdefghijklmnopqrstuvwxyz0123456789";
for(var i=0;i<16;i++)id+=chars[Math.floor(Math.random()*chars.length)];
var ps=[];for(var j=1;j<=10;j++){ps.push(fetch("https://"+j+"."+id+".bash.ws/",{mode:"no-cors",cache:"no-store"}).catch(function(){}))}
Promise.allSettled(ps).then(function(){return new Promise(function(r){setTimeout(r,2500)})})
.then(function(){return fetch("/api/dnsleak?id="+id).then(function(r){return r.json()})})
.then(function(d){var el=document.getElementById("dnsleak");
if(!Array.isArray(d)){el.textContent="未检测到（可刷新重试）";return}
var servers=d.filter(function(x){return x.type==="dns"});
var concl=d.filter(function(x){return x.type==="conclusion"})[0];
var seen={};var uniq=servers.filter(function(x){var key=(x.asn||"")+"|"+(x.country_name||"");if(seen[key])return false;seen[key]=1;return true});
el.innerHTML=uniq.slice(0,6).map(function(x){return '<div class="dns-row"><span class="dns-ip">'+x.ip+'</span><span class="dns-meta">'+(x.country_name||"")+" · "+(x.asn||"")+"</span></div>"}).join("")
+(servers.length>uniq.length?'<div class="k" style="margin-top:8px">共 '+servers.length+' 个 DNS 服务器（已按运营商合并）</div>':"")
+(concl?'<div><span class="dns-concl '+(concl.ip.indexOf("not")>-1?"good":"bad")+'">'+(concl.ip.indexOf("not")>-1?"✓ DNS 未泄露":"⚠ DNS 可能泄露")+"</span></div>":"")})
.catch(function(){document.getElementById("dnsleak").textContent="检测失败"})})();
// history
function saveHistory(ip){try{var h=JSON.parse(localStorage.getItem("skyip_history")||"[]");
h=[ip].concat(h.filter(function(x){return x!==ip})).slice(0,8);
localStorage.setItem("skyip_history",JSON.stringify(h));renderHistory()}catch(e){}}
function renderHistory(){try{var h=JSON.parse(localStorage.getItem("skyip_history")||"[]");
if(!h.length)return;document.getElementById("historyCard").hidden=false;
var el=document.getElementById("history");el.innerHTML="";
h.forEach(function(x){var b=document.createElement("button");b.className="copy";
b.style.cssText="margin:0 8px 8px 0;padding:7px 14px";b.textContent=x;
b.onclick=function(){document.getElementById("q").value=x;lookup()};el.appendChild(b)})}catch(e){}}
renderHistory();
// unlock checks (connectivity estimate)
function unlock(id,url){var t0=performance.now();
fetch(url,{mode:"no-cors",cache:"no-store"}).then(function(){
document.getElementById(id).innerHTML='<span class="ok">可达</span> · '+Math.round(performance.now()-t0)+" ms"})
.catch(function(){document.getElementById(id).innerHTML='<span class="warn">不可达 / 被墙</span>'})}
unlock("u-chatgpt","https://chatgpt.com/favicon.ico");
unlock("u-netflix","https://www.netflix.com/favicon.ico");
unlock("u-youtube","https://www.youtube.com/favicon.ico");
unlock("u-disney","https://www.disneyplus.com/favicon.ico");
// dns lookup
function dnsLookup(){var name=document.getElementById("dq").value.trim();if(!name)return;
var el=document.getElementById("dnsresult");el.innerHTML='<p class="verdict">查询中…</p>';
fetch("/api/dns?name="+encodeURIComponent(name)).then(function(r){return r.json()}).then(function(d){
if(d.error){el.innerHTML='<p class="verdict warn">'+d.error+"</p>";return}
el.innerHTML=Object.keys(d.records).filter(function(t){return d.records[t].length}).map(function(t){
return '<div class=dns-row><span class=dns-ip><b>'+t+'</b></span><span class=dns-meta>'+d.records[t].join('<br>')+'</span></div>'}).join('')||'<p class=verdict>无记录</p>'})
.catch(function(){el.innerHTML='<p class="verdict warn">查询失败</p>'})}
// port check
function portCheck(){var host=document.getElementById("phost").value.trim(),port=document.getElementById("pport").value.trim();
var el=document.getElementById("portresult");if(!host||!port){el.textContent="填 IP/域名和端口";return}
el.textContent="检测中…";
fetch("/api/port?host="+encodeURIComponent(host)+"&port="+encodeURIComponent(port)).then(function(r){return r.json()}).then(function(d){
el.innerHTML=d.error?('<span class="warn">'+d.error+"</span>"):d.open?('<span class="ok">✓ '+d.host+":"+d.port+" 开放</span> · "+d.ms+" ms"):('<span class="warn">✕ '+d.host+":"+d.port+" 关闭/超时</span>")})
.catch(function(){el.textContent="检测失败"})}
// speed test
function speedTest(){var el=document.getElementById("speed");el.textContent="测速中…";
var t0=performance.now(),bytes=0;
fetch("https://speed.cloudflare.com/__down?bytes=10000000",{cache:"no-store"}).then(function(r){
var reader=r.body.getReader();
function pump(){return reader.read().then(function(res){if(res.done)return;bytes+=res.value.length;return pump()})}
return pump()}).then(function(){var sec=(performance.now()-t0)/1000;
el.textContent=(bytes*8/sec/1e6).toFixed(1)+" Mbps（"+(bytes/1e6).toFixed(1)+" MB / "+sec.toFixed(1)+"s）"})
.catch(function(){el.textContent="测速失败"})}
// share card
function shareCard(){if(!shareReady()){alert("还没检测完成，先完成本页签的检测再生成");return}
var w0=document.getElementById("sharewrap");
if(w0.innerHTML){w0.innerHTML="";return}
var d=lastData||{};var c=document.createElement("canvas");c.width=800;c.height=900;var x=c.getContext("2d");
var g=x.createLinearGradient(0,0,800,900);g.addColorStop(0,"#eef4fa");g.addColorStop(1,"#f3efe4");
x.fillStyle=g;x.fillRect(0,0,800,900);
x.fillStyle="#d9a441";x.font="bold 36px sans-serif";x.fillText("✦ Sky Glob IP",48,74);
x.fillStyle="#23405c";x.font="bold 42px monospace";x.fillText(d.ip||myIp||"—",48,148);
x.font="bold 30px sans-serif";x.fillText("纯净度 "+(d.score!=null?d.score:"--")+" / 100",48,212);
x.font="23px sans-serif";x.fillStyle="#5c7186";
var rows;
if(currentGroup==="dns"){rows=[["域名",document.getElementById("dq").value],["解析结果",document.getElementById("dnsresult").textContent.slice(0,120)]]}
else if(currentGroup==="port"){rows=[["目标",document.getElementById("phost").value+":"+document.getElementById("pport").value],["结果",document.getElementById("portresult").textContent]]}
else if(currentGroup==="speed"){rows=[["下载速度",document.getElementById("speed").textContent||"未测速"],["出口 IP",d.ip]]}
else{rows=[["结论",d.verdict],["国家 / 地区",d.country],["城市",d.city],["ASN",d.asn],["运营商",d.org],["IP 类型",d.type],["时区",d.timezone],["经纬度",d.latlon],["CF 节点",d.colo],["DNS 黑名单",d.blacklist],
["WebRTC",maskIp(document.getElementById("webrtc").textContent.replace(/（.*?）/g,"").trim())],["双栈",document.getElementById("dual").textContent],["延迟",document.getElementById("ping").textContent],
["ChatGPT",document.getElementById("u-chatgpt").textContent],["Netflix",document.getElementById("u-netflix").textContent]]}
var y=262;rows.forEach(function(r){if(!r[1])return;x.fillStyle="#93a5b8";x.fillText(r[0],48,y);
x.fillStyle="#2c3e50";var v=String(r[1]);if(v.length>38)v=v.slice(0,38)+"…";x.fillText(v,220,y);y+=38});
x.fillStyle="#93a5b8";x.font="22px sans-serif";x.fillText("ip.pbizk.com · IP 查询与纯净度检测",48,856);
window.__shareCanvas=c;var img=document.createElement("img");img.src=c.toDataURL("image/png");
img.style.cssText="max-width:100%;border-radius:14px;border:1px solid #e2eaf2";
var w=document.getElementById("sharewrap");w.innerHTML="";w.appendChild(img);
var a=document.createElement("a");a.href=img.src;a.download="sky-glob-ip.png";a.textContent="下载图片";
a.style.cssText="display:inline-block;margin-top:10px;color:#4a7fa5";w.appendChild(document.createElement("br"));w.appendChild(a)}
var currentGroup="ip";
function maskIp(t){return t.replace(/[0-9]+\.[0-9]+(?=\.[0-9]+\.[0-9]+)/g,function(m){
return m.split(".").map(function(p){return "*".repeat(p.length)}).join(".")})}
function shareReady(){
if(currentGroup==="tools")return true;
if(currentGroup==="dns")return !!document.getElementById("dnsresult").textContent.trim();
if(currentGroup==="port"){var t=document.getElementById("portresult").textContent;return !!t.trim()&&t.indexOf("检测中")<0}
if(currentGroup==="speed"){var s2=document.getElementById("speed").textContent;return !!s2.trim()&&s2.indexOf("测速中")<0}
var ids=["dual","dnsleak","u-chatgpt","u-netflix","u-youtube","u-disney","ping"];
return ids.every(function(id){var t=document.getElementById(id).textContent;return t&&t.indexOf("检测中")<0})}
function shareTo(kind){var d=lastData||{};
if(!shareReady()){alert("还没检测完成，先完成本页签的检测再分享");return}
var NL=String.fromCharCode(10);
var lines;
if(currentGroup==="dns"){lines=["✦ Sky Glob 域名解析报告","━━━━━━━━━━━━",
"🌐 域名："+document.getElementById("dq").value,
"📋 解析记录："+document.getElementById("dnsresult").textContent.replace(/\s+/g," ").slice(0,300),
"━━━━━━━━━━━━"]}
else if(currentGroup==="port"){lines=["✦ Sky Glob 端口检测报告","━━━━━━━━━━━━",
"🌐 目标："+document.getElementById("phost").value+":"+document.getElementById("pport").value,
"📌 结果："+document.getElementById("portresult").textContent,"━━━━━━━━━━━━"]}
else if(currentGroup==="speed"){lines=["✦ Sky Glob 下载测速报告","━━━━━━━━━━━━",
"🌐 出口 IP："+(d.ip||""),"⚡ 下载速度："+(document.getElementById("speed").textContent||"未测速"),
"📍 位置："+(d.country||"")+" · "+(d.city||""),"━━━━━━━━━━━━"]}
else{lines=["✦ Sky Glob IP 检测报告","━━━━━━━━━━━━","🌐 IP："+(d.ip||""),
"⭐ 纯净度："+(d.score!=null?d.score:"--")+" / 100","📌 结论："+(d.verdict||""),
"📍 位置："+(d.country||"")+" · "+(d.city||""),"🏢 运营商："+(d.org||"")+"（"+(d.asn||"")+"）",
"🔍 类型："+(d.type||""),"🕐 时区："+(d.timezone||""),"📐 经纬度："+(d.latlon||""),
"☁️ CF 节点："+(d.colo||""),"🛡 黑名单："+(d.blacklist||""),
"🕸 WebRTC："+maskIp(document.getElementById("webrtc").textContent.replace(/（.*?）/g,"").trim()),
"🔀 双栈："+document.getElementById("dual").textContent,
"⚡ 延迟："+document.getElementById("ping").textContent,
"🧭 DNS："+document.getElementById("dnsleak").textContent.replace(/\s+/g," ").slice(0,160),
"🎬 ChatGPT："+document.getElementById("u-chatgpt").textContent+" · Netflix："+document.getElementById("u-netflix").textContent,
"🎬 YouTube："+document.getElementById("u-youtube").textContent+" · Disney+："+document.getElementById("u-disney").textContent,
"━━━━━━━━━━━━"]}
var text=lines.join(NL);
var url="https://ip.pbizk.com";
var links={x:"https://twitter.com/intent/tweet?text="+encodeURIComponent(text)+"&url="+encodeURIComponent(url),
tg:"https://t.me/share/url?url="+encodeURIComponent(url)+"&text="+encodeURIComponent(text+NL+"🔗 Sky Glob IP"),
wb:"https://service.weibo.com/share/share.php?url="+encodeURIComponent(url)+"&title="+encodeURIComponent(text)};
if(kind==="copy"){navigator.clipboard&&navigator.clipboard.writeText(text+NL+"🔗 Sky Glob IP"+NL+url);alert("已复制");return}
var c=window.__shareCanvas;
var isMobile=/Android|iPhone|iPad/i.test(navigator.userAgent);
if(c&&isMobile&&navigator.canShare){c.toBlob(function(blob){
var file=new File([blob],"sky-glob-ip.png",{type:"image/png"});
if(navigator.canShare({files:[file]})){navigator.share({files:[file],text:text,url:url}).catch(function(){})}
else{downloadCard();window.open(links[kind],"_blank","noopener,width=640,height=560")}
},"image/png");return}
if(c)downloadCard();
window.open(links[kind],"_blank","noopener,width=640,height=560")}
function downloadCard(){var c=window.__shareCanvas;if(!c)return;
var a=document.createElement("a");a.href=c.toDataURL("image/png");a.download="sky-glob-ip.png";a.click()}
function switchTop(btn,group){currentGroup=group;document.getElementById("sharewrap").innerHTML="";document.querySelectorAll(".topnav .tab").forEach(function(t){t.classList.remove("active")});
btn.classList.add("active");
document.querySelectorAll("[data-group]").forEach(function(el){el.hidden=el.dataset.group!==group});
window.scrollTo({top:0,behavior:"smooth"})}
var EN={"查询任意 IP":"Look up any IP","你的 IP 地址":"Your IP address","纯净度评分（越高越干净）":"Purity score (higher is cleaner)",
"泄露与连接检查":"Leak & connection checks","流媒体 / AI 解锁检测（你的出口）":"Streaming / AI reachability (your exit)",
"域名解析查询":"DNS record lookup","端口开放检测":"Port check","下载速度测试":"Download speed test","最近查询":"Recent lookups",
"生成分享卡片":"Generate share card","分享检测报告":"SHARE REPORT","📖 知识库":"📖 Knowledge base","查询":"Look up","检测":"Check","开始测速":"Start test",
"🤝 常用 VPS / 域名（推广链接）":"🤝 VPS / domains (affiliate links)","IP 检测":"IP Check","域名解析":"DNS Lookup",
"端口检测":"Port Check","下载测速":"Speed Test","工具箱":"Toolbox","短链接生成":"URL shortener","域名比价":"Domain prices","AI 工具":"AI tools","真人润色":"Human Polish","想把 AI 内容改成真人口吻、带个人经验和场景数据？试试":"Want AI text rewritten in a human voice with your own experience and data? Try","，稳重/口语/犀利三版一次出。":", three versions at once: steady, casual and sharp.","AI 摘要":"AI summary","中译英":"Translate to English","AI 起名":"AI name generator","文本润色":"Polish text","查价格":"Check price","生成短链":"Shorten","子网计算器":"Subnet calculator","编解码 / 时间戳":"Encode / Timestamp","密码 / UUID 生成":"Password / UUID","JSON 格式化":"JSON formatter","二维码生成":"QR code","反向 DNS":"Reverse DNS","纯净度衡量一个 IP 被风控系统信任的程度。家宽 IP 最干净，机房 IP 次之，被滥用过的 IP（发垃圾邮件、刷号）会被列入黑名单。本站评分综合 IP 类型（家宽/机房）与五大 DNS 黑名单（SpamCop、UCEProtect、Barracuda、SORBS、PSBL）命中情况：95 分起步，机房 IP 扣 45，每命中一个黑名单扣 15。":"Purity measures how much risk systems trust an IP. Residential IPs are cleanest, datacenter IPs next; abused IPs (spam, fake signups) get blacklisted. Our score combines IP type and five DNS blacklists (SpamCop, UCEProtect, Barracuda, SORBS, PSBL): start at 95, datacenter -45, each blacklist hit -15.","ASN（自治系统号）是运营商在互联网上的身份证，如 AS31898 是 Oracle、AS15169 是 Google、AS13335 是 Cloudflare。看 ASN 就能判断 IP 属于哪家运营商、是机房还是家宽。风控系统常用 ASN 段做批量封禁，所以同一 ASN 下的 IP 命运相连。":"An ASN (Autonomous System Number) is an operator's ID on the internet: AS31898 is Oracle, AS15169 Google, AS13335 Cloudflare. The ASN tells you the operator and whether an IP is datacenter or residential. Risk systems often block whole ASN ranges, so IPs under one ASN share the same fate.","开代理后 DNS 还走本地运营商，就是 DNS 泄露，网站能看到你的真实所在地。修法：代理客户端开启「远程 DNS / Fake-IP」模式，或把系统 DNS 改成 1.1.1.1 / 8.8.8.8 并确保走代理。修完刷新本页，DNS 服务器应只剩代理那边的。":"If DNS still goes through your local ISP while a proxy is on, that is a DNS leak and sites can see your real location. Fix: enable remote DNS / Fake-IP in your proxy client, or set system DNS to 1.1.1.1 / 8.8.8.8 routed through the proxy. Refresh this page afterwards; only the proxy-side DNS servers should remain.","浏览器 WebRTC 功能可能暴露你的真实本地 IP，绕过代理。Chrome 已用 mDNS 混淆本地 IP，一般显示「未泄露」。如显示真实内网 IP，可在浏览器设置或代理插件里禁用 WebRTC。注意 WebRTC 暴露的通常是局域网 IP，公网 IP 暴露风险更高。":"Browser WebRTC can expose your real local IP, bypassing proxies. Chrome now obfuscates local IPs with mDNS, usually showing not leaked. If a real LAN IP shows, disable WebRTC in browser settings or your proxy extension. WebRTC usually exposes LAN IPs; public IP exposure is riskier.","家宽 IP 来自家庭宽带，风控信任度高；机房 IP 来自数据中心（VPS），容易被识别为代理，注册账号、看流媒体时更容易被限制。选 VPS 时可用本站先查 IP 类型和黑名单。介于两者之间的是商宽（商业宽带），信任度居中。":"Residential IPs come from home broadband and are trusted more. Datacenter IPs come from VPS hosts, are easily flagged as proxies, and face more limits on signups and streaming. Check IP type and blacklists here before buying a VPS. Business broadband sits in between.","DNSBL 是反垃圾邮件组织维护的 IP 黑名单数据库，通过 DNS 查询判断 IP 是否被列入。发过垃圾邮件、被用作开放代理或僵尸节点的 IP 会被收录。命中黑名单的 IP 发邮件容易进垃圾箱，注册账号也更容易触发验证。本站查五大主流名单。":"A DNSBL is a blacklist database run by anti-spam organizations, queried via DNS. IPs that sent spam or acted as open proxies or bots get listed. Listed IPs land in spam folders and trigger more verification. We check five major lists.","ASN 是什么？":"What is an ASN?",
"DNS 黑名单（DNSBL）是什么？":"What are DNS blacklists (DNSBL)?","IP 归属地图":"IP Location Map","测算到我的距离":"Distance to me",
"生成归属地附近 6 个住宅地址":"Generate 6 nearby residential addresses","全屏":"Fullscreen",
"街道":"Streets","卫星":"Satellite","反查地名":"Reverse geocode",
"基于 IP 归属地坐标附近的真实街道地址（OpenStreetMap），仅供参考，点击复制。":"Real street addresses near the IP location (OpenStreetMap), for reference. Click to copy.","复制链接":"Copy link","微博":"Weibo","𝕏 分享":"𝕏 Share",
"WebRTC 本地 IP":"WebRTC local IP","IPv4 / IPv6 双栈":"IPv4 / IPv6 dual stack","到本站延迟":"Latency to this site",
"浏览器 / 系统":"Browser / OS","DNS 服务器（泄露检测）":"DNS servers (leak test)",
"前端连通性估算，结果仅供参考。":"Front-end reachability estimate, for reference only.",
"注：Cloudflare 自身 IP 段的端口无法从边缘检测，会误报关闭。":"Note: ports on Cloudflare IP ranges cannot be probed from the edge and may show as closed.",
"IP 纯净度是什么？":"What is IP purity?","DNS 泄露怎么修？":"How to fix DNS leaks?",
"WebRTC 泄露是什么？":"What is a WebRTC leak?","机房 IP 和家宽 IP 有什么区别？":"Datacenter vs residential IP?",
"纯净度衡量一个 IP 被风控系统信任的程度。家宽 IP 最干净，机房 IP 次之，被滥用过的 IP（发垃圾邮件、刷号）会被列入黑名单。评分综合了 IP 类型（家宽/机房）和五大 DNS 黑名单命中情况。":"Purity measures how much risk systems trust an IP. Residential IPs are cleanest, datacenter IPs next; abused IPs end up on blacklists. The score combines IP type and five DNS blacklist checks.",
"开代理后 DNS 还走本地运营商，就是 DNS 泄露。修法：代理客户端开启「远程 DNS / Fake-IP」模式，或把系统 DNS 改成 1.1.1.1 / 8.8.8.8 并确保走代理。修完刷新本页，DNS 服务器应只剩代理那边的。":"If DNS still goes through your local ISP while proxied, that is a DNS leak. Enable remote DNS / Fake-IP in your proxy client, or set system DNS to 1.1.1.1 / 8.8.8.8 routed via the proxy. Refresh: only the proxy-side DNS should remain.",
"浏览器 WebRTC 功能可能暴露你的真实本地 IP，绕过代理。Chrome 已用 mDNS 混淆本地 IP，一般显示「未泄露」。如显示真实内网 IP，可在浏览器设置或代理插件里禁用 WebRTC。":"WebRTC can expose your real local IP, bypassing the proxy. Chrome masks it with mDNS, usually showing no leak. If a real LAN IP appears, disable WebRTC in browser settings or your proxy extension.",
"家宽 IP 来自家庭宽带，风控信任度高；机房 IP 来自数据中心（VPS），容易被识别为代理，注册账号、看流媒体时更容易被限制。选 VPS 时可用本站先查 IP 类型和黑名单。":"Residential IPs come from home broadband and are trusted; datacenter IPs (VPS) look like proxies and get restricted more often. Check IP type and blacklists here before choosing a VPS.",
"免费 ARM 2C12G":"Always-free ARM 2-core 12GB","$100+$100":"$100 + $100 new-user credits",
"$300 · e2-micro":"$300 trial · e2-micro always free","东京/新加坡":"Hourly billing · Tokyo/Singapore",
"CN2 GIA":"CN2 GIA optimized routes","年付特价":"Yearly deals","域名 · 免费隐私":"Domains · free WHOIS privacy",
"搬瓦工":"BandwagonHost","Sky Glob 导航台":"Sky Glob Portal","Telegram 频道":"Telegram channel",
"检测中…":"Checking…","国家 / 地区":"Country / Region","城市":"City","运营商 / 组织":"ISP / Organization",
"IP 类型":"IP type","时区":"Timezone","经纬度":"Coordinates","Cloudflare 节点":"Cloudflare node","DNS 黑名单":"DNS blacklists","复制":"Copy","机房 / 数据中心":"Datacenter","家宽 / 住宅":"Residential",
"风险较高 · 机房/代理特征明显":"Higher risk · datacenter/proxy traits","纯净 · 大概率家宽/正常出口":"Pure · likely residential","一般 · 机房或商用网络":"Average · datacenter/commercial",
"高风险 · 代理/Tor 特征":"High risk · proxy/Tor traits",
"未泄露":"No leak","无":"none","可达":"Reachable","不可达":"Unreachable","开放":"open","关闭/超时":"closed/timeout",
"IP 纯净度":"IP Purity","DNS 解析":"DNS Lookup","工具":"Tools","短链接":"Short Links","免费 API":"Free API",
"导航台":"Portal","建站指南":"Guides","连载小说":"Novel",
"轻、快、随处可达，跑在 Cloudflare 边缘。":"Light, fast, reachable anywhere — running on the Cloudflare edge.",
"数据来源：Cloudflare 边缘 · ip.sb · 五大 DNS 黑名单，仅供参考 ·":"Data: Cloudflare edge · ip.sb · five DNS blacklists, for reference ·",
"© 2026 Sky Glob · Logo 与品牌资产保留所有权利，未经许可不得使用":"© 2026 Sky Glob · Logo and brand assets, all rights reserved, no use without permission"};
var langZh=true;
function toggleLang(){langZh=!langZh;
setTimeout(function(){if(window.__mapData&&window.__mapPoint)
showMap(window.__mapPoint[0],window.__mapPoint[1],window.__mapData);
if(document.getElementById("addrresult").innerHTML)nearbyAddr()},50);document.getElementById("langbtn").textContent=langZh?"EN":"中文";
var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
nodes.forEach(function(n){var t=n.textContent.trim();if(!t)return;
if(t.indexOf("IP 查询")===0){if(!langZh){n.__zh=n.textContent;n.textContent=(n.parentElement&&n.parentElement.className==="foot-tag")?"IP lookup · Purity · Leak checks":"IP lookup · Purity · Leak checks \u00a0|\u00a0 "}else if(n.__zh)n.textContent=n.__zh;return}
if(!langZh&&EN[t]){n.__zh=n.textContent;n.textContent=n.textContent.replace(t,EN[t])}
else if(!langZh){var orig=n.textContent,out=orig;
Object.keys(EN).forEach(function(k){if(k.length>2&&out.indexOf(k)>=0)out=out.split(k).join(EN[k])});
out=out.replace("未命中","not listed").replace(/共 ([0-9]+) 个 DNS 服务器（已按运营商合并）/g,"$1 DNS servers (merged by ISP)")
.replace("DNS 可能泄露","Possible DNS leak").replace("DNS 未泄露","No DNS leak")
.replace("真实本地 IP 已暴露","real local IP exposed").replace("地址 ","Address ")
.replace("基于 IP 归属地坐标附近的真实街道地址（OpenStreetMap），仅供参考，点击复制。","Real street addresses near the IP location (OpenStreetMap), for reference. Click to copy.")
.replace("IPv6: 无","IPv6: none").replace("IPv4: 无","IPv4: none");
if(out!==orig){n.__zh=orig;n.textContent=out}}
else if(langZh&&n.__zh){n.textContent=n.__zh}});
var PH={"q":["输入 IP，如 8.8.8.8；多个用空格或逗号分隔","Enter IP(s), separated by space or comma"],"dq":["输入域名，如 pbizk.com","Enter a domain, e.g. pbizk.com"],
"phost":["IP 或域名，如 8.8.8.8","IP or domain, e.g. 8.8.8.8"],"pport":["端口，如 443","Port, e.g. 443"],"revgeo":["坐标反查：50.1049, 8.6295","Reverse geocode: 50.1049, 8.6295"]};
Object.keys(PH).forEach(function(id){var el=document.getElementById(id);if(el)el.placeholder=langZh?PH[id][0]:PH[id][1]});
if(lastData)rows(document.getElementById("grid"),lastData);
var tc=document.getElementById("todaycount");if(tc&&window.__todayCount!=null)tc.textContent=langZh?("今日检测 "+window.__todayCount+" 次"):("Checked "+window.__todayCount+" times today");
document.title=langZh?"Sky Glob IP · IP 地址查询 / 纯净度检测":"Sky Glob IP · IP Lookup / Purity Check"}
function batchLookup(){var ips=document.getElementById("batch").value.split(/[\s,]+/).filter(Boolean).slice(0,10);
var el=document.getElementById("batchresult");if(!ips.length){el.textContent="先输入 IP";return}
el.innerHTML="查询中…";
Promise.all(ips.map(function(ip){return fetch("/api/lookup?ip="+encodeURIComponent(ip)).then(function(r){return r.json()}).catch(function(){return{ip:ip,error:1}})}))
.then(function(list){el.innerHTML=list.map(function(d){
return '<div class="dns-row"><span class="dns-ip">'+d.ip+'</span><span class="dns-meta">'+
(d.error?"查询失败":("纯净度 "+d.score+" · "+d.country+" · "+d.type))+'</span></div>'}).join("")})}
function saveTrend(ip,score){try{var k="skyip_trend",t=JSON.parse(localStorage.getItem(k)||"{}");
t[ip]=t[ip]||[];t[ip].push({d:Date.now(),s:score});t[ip]=t[ip].slice(-20);
localStorage.setItem(k,JSON.stringify(t));renderTrend(ip)}catch(e){}}
function renderTrend(ip){try{var t=JSON.parse(localStorage.getItem("skyip_trend")||"{}")[ip]||[];
var el=document.getElementById("trend");if(!el||t.length<2){if(el)el.innerHTML="";return}
el.innerHTML='<div class="k">'+ip+' 纯净度趋势</div><div class="v">'+t.map(function(x){return x.s}).join(" → ")+'</div>'}catch(e){}}
document.querySelectorAll("details").forEach(function(d){
d.addEventListener("toggle",function(){if(d.open)document.querySelectorAll("details").forEach(function(o){if(o!==d)o.open=false})})});
function whoisLookup(){var name=document.getElementById("dq").value.trim();var el=document.getElementById("whoisresult");
if(!name){el.textContent="先输入域名";return}el.textContent="查询中…";
fetch("/api/whois?name="+encodeURIComponent(name)).then(function(r){return r.json()}).then(function(d){
el.innerHTML=d.error?d.error:('<div class="dns-row"><span class="dns-ip">注册商</span><span class="dns-meta">'+(d.registrar||"—")+'</span></div>'+
'<div class="dns-row"><span class="dns-ip">注册时间</span><span class="dns-meta">'+(d.created||"").slice(0,10)+'</span></div>'+
'<div class="dns-row"><span class="dns-ip">到期时间</span><span class="dns-meta">'+(d.expires||"").slice(0,10)+'</span></div>'+
'<div class="dns-row"><span class="dns-ip">状态</span><span class="dns-meta">'+(d.status||[]).join(", ")+'</span></div>'+
'<div class="dns-row"><span class="dns-ip">NS</span><span class="dns-meta">'+(d.ns||[]).join(", ")+'</span></div>')})
.catch(function(){el.textContent="查询失败"})}
function sslCheck(){var name=document.getElementById("dq").value.trim();var el=document.getElementById("whoisresult");
if(!name){el.textContent="先输入域名";return}el.textContent="检测中…";
fetch("/api/ssl?name="+encodeURIComponent(name)).then(function(r){return r.json()}).then(function(d){
el.innerHTML=d.error?d.error:(!d.found?"未找到有效证书":('<div class="dns-row"><span class="dns-ip">颁发者</span><span class="dns-meta">'+d.issuer+'</span></div>'+
'<div class="dns-row"><span class="dns-ip">生效</span><span class="dns-meta">'+d.not_before.slice(0,10)+'</span></div>'+
'<div class="dns-row"><span class="dns-ip">到期</span><span class="dns-meta">'+d.not_after.slice(0,10)+'（剩余 '+d.days_left+' 天）</span></div>'))})
.catch(function(){el.textContent="检测失败"})}
function presetPort(p){document.getElementById("pport").value=p;portCheck()}
fetch("/api/stats").then(function(r){return r.json()}).then(function(d){
window.__todayCount=d.count;document.getElementById("todaycount").textContent=langZh?("今日检测 "+d.count+" 次"):("Checked "+d.count+" times today")}).catch(function(){});
function multiPing(){var el=document.getElementById("multiping");el.textContent="检测中…";
var nodes=[["Cloudflare 边缘","https://speed.cloudflare.com/__down?bytes=0"],
["Google","https://www.google.com/generate_204"],["GitHub","https://github.com/favicon.ico"],
["jsDelivr CDN","https://cdn.jsdelivr.net/favicon.ico"]];
Promise.all(nodes.map(function(n){var t0=performance.now();
return fetch(n[1],{mode:"no-cors",cache:"no-store"}).then(function(){return[n[0],Math.round(performance.now()-t0)]})
.catch(function(){return[n[0],-1]})})).then(function(list){
el.innerHTML=list.map(function(x){return '<div class="dns-row"><span class="dns-ip">'+x[0]+'</span><span class="dns-meta">'+(x[1]<0?"不可达":x[1]+" ms")+'</span></div>'}).join("")})}
function cidrCalc(){var v=document.getElementById("cidr").value.trim();var el=document.getElementById("cidrresult");
var parts=v.split("/");var m=parts.length===2?[v,parts[0],parts[1]]:null;if(!m){el.textContent="格式如 192.168.1.0/24";return}
var ip=m[1].split(".").map(Number),bits=parseInt(m[2],10);
if(ip.length!==4||bits<0||bits>32){el.textContent="格式不对";return}
var n=((ip[0]<<24)|(ip[1]<<16)|(ip[2]<<8)|ip[3])>>>0;
var mask=bits===0?0:(0xFFFFFFFF<<(32-bits))>>>0;
var net=(n&mask)>>>0,bcast=(net|(~mask>>>0))>>>0;
function fmt(x){return[(x>>>24)&255,(x>>>16)&255,(x>>>8)&255,x&255].join(".")}
var total=Math.pow(2,32-bits);
el.innerHTML='<div class="dns-row genitem" onclick="copyItem(this,event)"><span class="dns-ip">网络地址</span><span class="dns-meta">'+fmt(net)+'</span></div>'+
'<div class="dns-row genitem" onclick="copyItem(this,event)"><span class="dns-ip">广播地址</span><span class="dns-meta">'+fmt(bcast)+'</span></div>'+
'<div class="dns-row genitem" onclick="copyItem(this,event)"><span class="dns-ip">子网掩码</span><span class="dns-meta">'+fmt(mask)+'</span></div>'+
'<div class="dns-row genitem" onclick="copyItem(this,event)"><span class="dns-ip">可用 IP 数</span><span class="dns-meta">'+(total>2?total-2:total)+'</span></div>'}
function codecDo(kind){var v=document.getElementById("codec").value;var el=document.getElementById("codecresult");
var setOut=function(t){el.innerHTML='<div class="genitem" onclick="copyItem(this,event)">'+t.replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</div>"};
try{
if(kind==="b64e")setOut(btoa(unescape(encodeURIComponent(v))));
else if(kind==="b64d")setOut(decodeURIComponent(escape(atob(v.trim()))));
else if(kind==="urle")setOut(encodeURIComponent(v));
else if(kind==="urld")setOut(decodeURIComponent(v));
else if(kind==="ts"){var t=parseInt(v.trim(),10);if(t<1e12)t*=1000;setOut(new Date(t).toLocaleString())}
else if(kind==="now")setOut(Math.floor(Date.now()/1000)+"（秒） / "+Date.now()+"（毫秒）");
}catch(e){el.textContent="处理失败，检查输入"}}
function copyText(el){var t=el.innerText.trim();if(!t)return;
navigator.clipboard&&navigator.clipboard.writeText(t);alert("已复制")}
function copyItem(el,ev){ev.stopPropagation();
document.querySelectorAll(".genitem").forEach(function(x){x.classList.remove("sel")});
el.classList.add("sel");
var meta=el.querySelector(".dns-meta");
navigator.clipboard&&navigator.clipboard.writeText(meta?meta.innerText.trim():el.innerText.trim())}
function copyGen(){var t=document.getElementById("genresult").innerText.trim();if(!t)return;
navigator.clipboard&&navigator.clipboard.writeText(t);alert("已复制")}
function genPass(){var chars="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$%^&*";
var out="";var arr=new Uint32Array(16);crypto.getRandomValues(arr);
for(var i=0;i<16;i++)out+=chars[arr[i]%chars.length];
document.getElementById("genresult").innerHTML='<div class="genitem" onclick="copyItem(this,event)">'+out+"</div>"}
function genUuid(){var list=[];for(var i=0;i<5;i++)list.push(crypto.randomUUID());
document.getElementById("genresult").innerHTML=list.map(function(u){
return '<div class="genitem" onclick="copyItem(this,event)">'+u+'</div>'}).join("")}
var jsonText="";
function jsonHighlight(t){var lines=t.split(String.fromCharCode(10));
return lines.map(function(line){
var esc=line.replace(/&/g,"&amp;").replace(/</g,"&lt;");
var idx=esc.indexOf(":");
if(idx>0&&esc.trim().charAt(0)==='"'){
var key=esc.slice(0,idx),rest=esc.slice(idx+1);
return '<span style="color:#9ecbff">'+key+'</span>:'+colorVal(rest)}
return colorVal(esc)}).join(String.fromCharCode(10))}
function colorVal(v){var t=v.trim();
if(t.charAt(0)==='"')return v.replace(t,'<span style="color:#e8a87c">'+t+'</span>');
if(t==="true"||t==="false"||t==="null"||t==="true,"||t==="false,"||t==="null,")
return v.replace(t,'<span style="color:#b5651d;font-weight:700">'+t+'</span>');
if(t&&!isNaN(parseFloat(t)))return v.replace(t,'<span style="color:#b5cea8">'+t+'</span>');
return v}
function jsonFmt(){var el=document.getElementById("jsonout");
try{jsonText=JSON.stringify(JSON.parse(document.getElementById("jsonin").value),null,2);
el.innerHTML=jsonHighlight(jsonText)}
catch(e){el.textContent="JSON 格式错误："+e.message}}
function jsonMin(){var el=document.getElementById("jsonout");
try{jsonText=JSON.stringify(JSON.parse(document.getElementById("jsonin").value));
el.innerHTML=jsonHighlight(jsonText)}
catch(e){el.textContent="JSON 格式错误："+e.message}}
function jsonEscape(){var el=document.getElementById("jsonout");
jsonText=JSON.stringify(document.getElementById("jsonin").value);el.textContent=jsonText}
function jsonUnescape(){var el=document.getElementById("jsonout");
try{jsonText=JSON.parse(document.getElementById("jsonin").value);el.textContent=jsonText}
catch(e){el.textContent="反转义失败"}}
function jsonSort(){var el=document.getElementById("jsonout");
try{var obj=JSON.parse(document.getElementById("jsonin").value);
function sortObj(o){if(Array.isArray(o))return o.map(sortObj);
if(o&&typeof o==="object"){var r={};Object.keys(o).sort().forEach(function(k){r[k]=sortObj(o[k])});return r}return o}
jsonText=JSON.stringify(sortObj(obj),null,2);el.innerHTML=jsonHighlight(jsonText)}
catch(e){el.textContent="JSON 格式错误："+e.message}}
function jsonClear(){document.getElementById("jsonin").value="";document.getElementById("jsonout").textContent="";jsonText=""}
function jsonDownload(){if(!jsonText)jsonFmt();var a=document.createElement("a");
a.href=URL.createObjectURL(new Blob([jsonText],{type:"application/json"}));a.download="data.json";a.click()}
function jsonExample(){document.getElementById("jsonin").value=JSON.stringify({name:"Sky Glob",tools:["IP","DNS","JSON"],free:true,version:1});
jsonFmt()}
function jsonCopy(){if(!jsonText)jsonFmt();
navigator.clipboard&&navigator.clipboard.writeText(jsonText);alert("已复制")}
function genQr(){var v=document.getElementById("qrtext").value.trim();if(!v)return;
document.getElementById("qrresult").innerHTML='<img alt="二维码" width="220" height="220" src="https://api.qrserver.com/v1/create-qr-code/?size=440x440&data='+encodeURIComponent(v)+'">'}
var leafMap=null,leafMarkers=[];
function showMap(lat,lon,d){document.getElementById("mapcard").hidden=currentGroup!=="ip";
if(typeof L==="undefined")return;
var dark=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;
if(!leafMap){leafMap=L.map("mapframe").setView([lat,lon],10);
var street=L.tileLayer(dark?"https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png"
:"https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"© OpenStreetMap"});
var sat=L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
{attribution:"Esri"});
street.addTo(leafMap);
L.control.layers({"街道":street,"卫星":sat}).addTo(leafMap);
var fs=L.control({position:"topright"});
fs.onAdd=function(){var b=L.DomUtil.create("button","sharebtn");b.textContent="全屏";
b.onclick=function(){var el=document.getElementById("mapframe");
if(el.requestFullscreen)el.requestFullscreen()};return b};
fs.addTo(leafMap);
leafMap.on("click",function(e){var t=e.latlng.lat.toFixed(5)+", "+e.latlng.lng.toFixed(5);
L.popup().setLatLng(e.latlng).setContent(t+"<br>点击复制").openOn(leafMap);
navigator.clipboard&&navigator.clipboard.writeText(t)})}
leafMarkers.forEach(function(m){leafMap.removeLayer(m)});leafMarkers=[];
var starIcon=L.divIcon({className:"",html:'<div style="font-size:30px;color:#d9a441;text-shadow:0 2px 6px rgba(0,0,0,.4);line-height:1">✦</div>',iconSize:[30,30],iconAnchor:[15,15]});
var mk=L.marker([lat,lon],{icon:starIcon}).addTo(leafMap);leafMarkers.push(mk);
leafMap.setView([lat,lon],10);
setTimeout(function(){leafMap.invalidateSize()},200);
if(d){var col=d.score>=85?"#2e8b6e":d.score>=60?"#d9a441":"#c0392b";
document.getElementById("mapinfo").innerHTML="<b>"+d.ip+"</b><br>"+
(langZh?d.country+" · "+d.city:(d.country_en||d.country)+" · "+(d.city_en||d.city))+"<br>"+
(langZh?d.org:(d.org_en||d.org))+
'<div style="margin-top:6px;height:6px;border-radius:3px;background:#e2eaf2"><div style="height:6px;border-radius:3px;width:'+d.score+'%;background:'+col+'"></div></div>'+(langZh?'纯净度 ':'Purity ')+d.score}
window.__mapPoint=[lat,lon];if(d)window.__mapData=d;
try{var hist=JSON.parse(localStorage.getItem("skyip_history")||"[]").slice(0,5);
hist.forEach(function(ip){fetch("/api/lookup?ip="+encodeURIComponent(ip)).then(function(r){return r.json()})
.then(function(h){if(h.latlon&&leafMap){var p=h.latlon.split(",");
L.circleMarker([parseFloat(p[0]),parseFloat(p[1])],{radius:5,color:"#93a5b8",fillOpacity:.6})
.addTo(leafMap).bindPopup(ip)}}).catch(function(){})})}catch(e){}}
function showMapMulti(list){var pts=list.filter(function(d){return d.latlon});
if(!pts.length||typeof L==="undefined")return;
var first=pts[0].latlon.split(",");
showMap(parseFloat(first[0]),parseFloat(first[1]),pts[0]);
pts.slice(1).forEach(function(d){var p=d.latlon.split(",");
leafMarkers.push(L.marker([parseFloat(p[0]),parseFloat(p[1])],{icon:L.divIcon({className:"",html:'<div style="font-size:26px;color:#d9a441;text-shadow:0 2px 6px rgba(0,0,0,.4)">✦</div>',iconSize:[26,26],iconAnchor:[13,13]})}).addTo(leafMap)
.bindPopup(d.ip+" · 纯净度 "+d.score))});
var bounds=L.latLngBounds(pts.map(function(d){var p=d.latlon.split(",");return[parseFloat(p[0]),parseFloat(p[1])]}));
leafMap.fitBounds(bounds.pad(0.2));
document.getElementById("mapinfo").innerHTML="批量 "+pts.length+" 个 IP"}
function mapDistance(){var el=document.getElementById("mapdist");
if(!navigator.geolocation){el.textContent="浏览器不支持定位";return}
el.textContent="定位中…";
navigator.geolocation.getCurrentPosition(function(pos){
var a=[pos.coords.latitude,pos.coords.longitude],b=window.__mapPoint;
if(!b){el.textContent="先等地图加载";return}
var R=6371,dLat=(b[0]-a[0])*Math.PI/180,dLon=(b[1]-a[1])*Math.PI/180;
var h=Math.sin(dLat/2)*Math.sin(dLat/2)+Math.cos(a[0]*Math.PI/180)*Math.cos(b[0]*Math.PI/180)*Math.sin(dLon/2)*Math.sin(dLon/2);
var km=Math.round(2*R*Math.asin(Math.sqrt(h)));
el.textContent="直线距离约 "+km+" km";
L.marker(a).addTo(leafMap).bindPopup("我的位置").openPopup();
L.polyline([a,b],{color:"#d9a441",dashArray:"6 6"}).addTo(leafMap);
leafMap.fitBounds(L.latLngBounds([a,b]).pad(0.2))},
function(){el.textContent="定位被拒绝"})}
function revGeo(){var v=document.getElementById("revgeo").value.split(",");
var el=document.getElementById("revresult");if(v.length!==2){el.textContent="格式：纬度, 经度";return}
el.textContent="查询中…";
fetch("https://nominatim.openstreetmap.org/reverse?format=json&accept-language="+(langZh?"zh-CN":"en")+"&lat="+v[0].trim()+"&lon="+v[1].trim())
.then(function(r){return r.json()}).then(function(d){
el.textContent=d.display_name||"未找到";
showMap(parseFloat(v[0]),parseFloat(v[1]),null)}).catch(function(){el.textContent="查询失败"})}
function nearbyAddr(){var el=document.getElementById("addrresult");var b=window.__mapPoint;
if(!b){el.textContent="先等地图加载";return}
el.textContent="生成中…";
var offsets=[[0,0],[0.004,0.003],[-0.004,0.004],[0.003,-0.005],[-0.005,-0.003],[0.007,0.007],[-0.007,0.001],[0.001,-0.008]];
Promise.all(offsets.map(function(o){
return fetch("https://nominatim.openstreetmap.org/reverse?format=json&zoom=18&addressdetails=1&accept-language=en&lat="+(b[0]+o[0])+"&lon="+(b[1]+o[1]))
.then(function(r){return r.json()}).catch(function(){return{}})}))
.then(function(list){var seen={},out=[];
list.forEach(function(d){var a=d.address||{};
var road=a.road||a.pedestrian||"";if(!road)return;
var line=[(a.house_number||"")+" "+road,a.suburb||a.neighbourhood||"",a.city||a.town||a.village||"",
a.state||"",a.postcode||"",a.country||""].filter(function(x){return x.trim()}).join(", ");
if(!seen[line]){seen[line]=1;out.push(line)}});
out=out.slice(0,6);
el.innerHTML=out.length?out.map(function(x,i){
return '<div class="dns-row genitem" onclick="copyItem(this,event)"><span class="dns-ip">'+(langZh?'地址 ':'Address ')+(i+1)+'</span><span class="dns-meta">'+x+'</span></div>'}).join("")+
'<p class="verdict">'+(langZh?'基于 IP 归属地坐标附近的真实街道地址（OpenStreetMap），仅供参考，点击复制。':'Real street addresses near the IP location (OpenStreetMap), for reference. Click to copy.')+'</p>'
:"该地区地址数据不足"})}
function shorten(){var v=document.getElementById("shorturl").value.trim();
var el=document.getElementById("shortresult");if(!v){el.textContent="先输入链接";return}
el.textContent="生成中…";
fetch("/api/shorten",{method:"POST",headers:{"Content-Type":"application/json"},
body:JSON.stringify({url:v})}).then(function(r){return r.json()}).then(function(d){
el.innerHTML=d.ok?'<div class="genitem" onclick="copyItem(this,event)">'+d.short+"</div>":d.error
}).catch(function(){el.textContent="生成失败"})}
function domainPrice(){var name=document.getElementById("priceq").value.trim().toLowerCase();
var el=document.getElementById("priceresult");if(!name){el.textContent="先输入域名";return}
el.textContent="查询中…";
fetch("/api/whois?name="+encodeURIComponent(name)).then(function(r){return r.json()}).then(function(d){
var taken=!d.error;
var tld=name.split(".").pop();
var prices={com:["$10.98","$9.99","$8.88"],net:["$12.98","$11.99","$10.88"],
org:["$12.98","$10.99","$9.88"],io:["$34.98","$32.99","$29.88"],cc:["$8.98","$7.99","$6.88"],ai:["$79.98/2年","—","$72.99/2年"],dev:["$12.98","$10.99","$9.88"],
app:["$14.98","$12.99","$11.88"],me:["$9.98","$8.99","$7.88"],xyz:["$2.98","$1.99","$1.88"],
top:["$3.98","$2.99","$1.98"],cn:["$8.98","—","$7.88"],vip:["$6.98","$5.99","$4.88"]};
var p=prices[tld]||["—","—","—"];
el.innerHTML='<p class="verdict">'+name+(taken?" 已注册（"+(d.registrar||"")+"，到期 "+(d.expires||"").slice(0,10)+"）":" 可能可注册")+"</p>"+
[["Namecheap",p[0],"https://namecheap.pxf.io/X4V6Bo"],["Cloudflare Registrar",p[1],"https://www.cloudflare.com/products/registrar/"],
["Porkbun",p[2],"https://porkbun.com"]].map(function(x){
return '<div class="dns-row"><span class="dns-ip">'+x[0]+'</span><span class="dns-meta">首年约 '+x[1]+
' <a href="'+x[2]+'" target="_blank" rel="sponsored noopener">去注册 →</a></span></div>'}).join("")+
'<p class="verdict">价格为常见后缀首年参考价，实际以注册商页面为准。</p>'}).catch(function(){el.textContent="查询失败"})}
function aiTool(){var el=document.getElementById("airesult");el.hidden=false;
var text=document.getElementById("aiinput").value.trim();
if(!text){el.textContent="先输入内容";return}el.textContent="生成中…";
fetch("/api/ai",{method:"POST",headers:{"Content-Type":"application/json"},
body:JSON.stringify({mode:document.getElementById("aimode").value,text:text})})
.then(function(r){return r.json()}).then(function(d){el.textContent=d.result||d.error})
.catch(function(){el.textContent="生成失败"})}
function initTab(tab){var btn=document.querySelectorAll(".topnav .tab")[["ip","dns","port","speed","tools"].indexOf(tab)];
if(btn)switchTop(btn,tab)}
function initIp(ip){document.getElementById("q").value=ip;lookup()}
</script></body></html>`;

const DC_ASN = /cloudflare|google|amazon|microsoft|azure|digitalocean|vultr|linode|hetzner|ovh|alibaba|tencent|oracle|choopa|m247|datacamp|hosting|server|cloud|vps|data ?center/i;
const DNSBL = ["bl.spamcop.net","dnsbl-1.uceprotect.net","b.barracudacentral.org","dnsbl.sorbs.net","psbl.surriel.com"];
async function dnsblHits(ip) {
  if (ip.includes(":")) return null;
  const rev = ip.split(".").reverse().join(".");
  const results = await Promise.all(DNSBL.map(async (bl) => {
    try {
      const r = await fetch("https://cloudflare-dns.com/dns-query?name=" + rev + "." + bl + "&type=A",
        { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(4000) });
      const d = await r.json();
      return (d.Answer && d.Answer.length) ? bl : null;
    } catch (e) { return null; }
  }));
  return results.filter(Boolean);
}
const ORG_ZH = [[/Oracle/i,"甲骨文 Oracle"],[/Google/i,"谷歌 Google"],[/Amazon/i,"亚马逊 Amazon"],
[/Microsoft/i,"微软 Microsoft"],[/Cloudflare/i,"Cloudflare"],[/Alibaba/i,"阿里云"],[/Tencent/i,"腾讯云"],
[/China Unicom/i,"中国联通"],[/China Telecom/i,"中国电信"],[/China Mobile/i,"中国移动"],
[/DigitalOcean/i,"DigitalOcean"],[/Vultr|Choopa/i,"Vultr"],[/Hetzner/i,"Hetzner"],[/OVH/i,"OVH"],
[/Linode|Akamai/i,"Akamai Linode"],[/Bandwagon|IT7/i,"搬瓦工"],[/RackNerd/i,"RackNerd"]];
function zhOrg(org){for(const [re,zh] of ORG_ZH) if(re.test(org)) return zh; return org;}
const TZ_ZH = {"Europe/Berlin":"欧洲/柏林","Europe/London":"欧洲/伦敦","Europe/Paris":"欧洲/巴黎",
"America/New_York":"美洲/纽约","America/Chicago":"美洲/芝加哥","America/Los_Angeles":"美洲/洛杉矶",
"America/Denver":"美洲/丹佛","Asia/Shanghai":"亚洲/上海","Asia/Tokyo":"亚洲/东京","Asia/Singapore":"亚洲/新加坡",
"Asia/Hong_Kong":"亚洲/香港","Asia/Taipei":"亚洲/台北","Australia/Sydney":"澳洲/悉尼","UTC":"协调世界时"};
function zhTz(tz){return TZ_ZH[tz] || tz;}
const COLO = {FRA:"法兰克福",LHR:"伦敦",CDG:"巴黎",AMS:"阿姆斯特丹",SIN:"新加坡",HKG:"香港",NRT:"东京",
LAX:"洛杉矶",SJC:"圣何塞",ORD:"芝加哥",IAD:"华盛顿",EWR:"纽约",SYD:"悉尼",TPE:"台北",ICN:"首尔",BKK:"曼谷"};
async function enrich(ip, cf) {
  let info = {};
  try {
    const r = await fetch("https://api.ip.sb/geoip/" + encodeURIComponent(ip), { headers: { "user-agent": "Mozilla/5.0 SkyGlobIP/1.0" }, signal: AbortSignal.timeout(6000) });
    const d = await r.json();
    info = { country: d.country, region: d.region, city: d.city, latitude: d.latitude, longitude: d.longitude,
      timezone: { id: d.timezone }, connection: { asn: d.asn, org: d.asn_organization || d.organization, isp: d.isp } };
  } catch (e) {}
  if (!info.city) {
    try {
      const r2 = await fetch("https://ipwho.is/" + encodeURIComponent(ip), { headers: { "user-agent": "Mozilla/5.0 SkyGlobIP/1.0" }, signal: AbortSignal.timeout(6000) });
      const d2 = await r2.json();
      if (d2.success) info = d2;
    } catch (e) {}
  }
  let zh = {};
  try {
    const rz = await fetch("http://ip-api.com/json/" + encodeURIComponent(ip) + "?lang=zh-CN", { signal: AbortSignal.timeout(5000) });
    const dz = await rz.json();
    if (dz.status === "success") zh = { country: dz.country, region: dz.regionName, city: dz.city };
  } catch (e) {}
  const org = (info.connection && (info.connection.org || info.connection.isp)) || (cf && cf.asOrganization) || "";
  const asn = (info.connection && info.connection.asn) ? "AS" + info.connection.asn : (cf && cf.asn ? "AS" + cf.asn : "");
  const isDC = DC_ASN.test(org);
  let score = 95;
  if (isDC) score -= 45;
  if (info.security && info.security.proxy) score -= 25;
  if (info.security && info.security.vpn) score -= 20;
  if (info.security && info.security.tor) score -= 40;
  const hits = await dnsblHits(ip);
  let ptr = "";
  if (!ip.includes(":")) { try {
    const rp = await fetch("https://cloudflare-dns.com/dns-query?name=" + ip.split(".").reverse().join(".") + ".in-addr.arpa&type=PTR",
      { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(4000) });
    const dp = await rp.json(); ptr = (dp.Answer && dp.Answer[0] && dp.Answer[0].data) || "";
  } catch (e) {} }
  if (hits) score -= hits.length * 15;
  score = Math.max(1, Math.min(99, score));
  const verdict = score >= 85 ? "纯净 · 大概率家宽/正常出口" : score >= 60 ? "一般 · 机房或商用网络" : score >= 35 ? "风险较高 · 机房/代理特征明显" : "高风险 · 代理/Tor 特征";
  return {
    ip, version: ip.includes(":") ? "IPv6" : "IPv4",
    country: [zh.country || info.country, zh.region || info.region].filter(Boolean).join(" · ") || (cf && cf.country) || "",
    city: zh.city || info.city || (cf && cf.city) || "",
    country_en: [info.country, info.region].filter(Boolean).join(" · "),
    city_en: info.city || "",
    asn, org: zhOrg(org), org_en: org,
    type: isDC ? "机房 / 数据中心" : "家宽 / 商用宽带",
    timezone: zhTz((info.timezone && info.timezone.id) || (cf && cf.timezone) || ""),
    timezone_en: (info.timezone && info.timezone.id) || (cf && cf.timezone) || "",
    latlon: info.latitude ? info.latitude + ", " + info.longitude : "",
    colo: (cf && cf.colo) ? cf.colo + (COLO[cf.colo] ? " · " + COLO[cf.colo] : "") : "",
    colo_en: (cf && cf.colo) || "",
    score, verdict,
    ptr,
    blacklist: hits ? (hits.length ? hits.length + "/5 命中：" + hits.join(", ") : "0/5 未命中") : "IPv6 不查",
  };
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const cf = req.cf || {};
    if (url.pathname === "/api/me") {
      const ip = req.headers.get("cf-connecting-ip") || "";
      try { const day = new Date().toISOString().slice(0, 10);
        const cur = parseInt(await env.SKY_IP_KV.get("skyip_count_" + day) || "0", 10);
        await env.SKY_IP_KV.put("skyip_count_" + day, String(cur + 1), { expirationTtl: 172800 });
      } catch (e) {}
      return Response.json(await enrich(ip, cf), { headers: { "cache-control": "no-store" } });
    }
    if (url.pathname === "/api/lookup") {
      const ip = (url.searchParams.get("ip") || "").trim();
      if (!/^[0-9a-fA-F:.]+$/.test(ip)) return Response.json({ error: "IP 格式不对" }, { status: 400 });
      return Response.json(await enrich(ip, null), { headers: { "cache-control": "no-store" } });
    }
    if (url.pathname === "/api/dnsleak") {
      const id = (url.searchParams.get("id") || "").replace(/[^a-z0-9]/gi, "").slice(0, 32);
      if (!id) return Response.json({ error: "bad id" }, { status: 400 });
      try {
        const r = await fetch("https://bash.ws/dnsleak/test/" + id + "?json", { signal: AbortSignal.timeout(8000) });
        return new Response(await r.text(), { headers: { "content-type": "application/json", "cache-control": "no-store" } });
      } catch (e) { return Response.json({ error: "upstream" }, { status: 502 }); }
    }
    if (url.pathname === "/api/dns") {
      const name = (url.searchParams.get("name") || "").trim().toLowerCase();
      if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(name)) return Response.json({ error: "域名格式不对" }, { status: 400 });
      const types = ["A","AAAA","MX","TXT","NS","CNAME"];
      const out = {};
      await Promise.all(types.map(async (t) => {
        try {
          const r = await fetch("https://cloudflare-dns.com/dns-query?name=" + encodeURIComponent(name) + "&type=" + t,
            { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(5000) });
          const d = await r.json();
          out[t] = (d.Answer || []).map((a) => a.data);
        } catch (e) { out[t] = []; }
      }));
      return Response.json({ name, records: out }, { headers: { "cache-control": "public, max-age=300" } });
    }
    if (url.pathname === "/api/port") {
      const host = (url.searchParams.get("host") || "").trim();
      const port = parseInt(url.searchParams.get("port") || "0", 10);
      if (!/^[a-zA-Z0-9.-]+$/.test(host) || !(port >= 1 && port <= 65535)) return Response.json({ error: "参数不对" }, { status: 400 });
      const { connect } = await import("cloudflare:sockets");
      const t0 = Date.now();
      try {
        const sock = connect({ hostname: host, port });
        await Promise.race([sock.opened, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), 5000))]);
        await sock.close();
        return Response.json({ host, port, open: true, ms: Date.now() - t0 });
      } catch (e) {
        return Response.json({ host, port, open: false, ms: Date.now() - t0 });
      }
    }
    if (url.pathname === "/api/whois") {
      let name = (url.searchParams.get("name") || "").trim().toLowerCase().replace(/^www\./, "");
      if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(name)) return Response.json({ error: "域名格式不对" }, { status: 400 });
      try {
        const tld = name.split(".").pop();
        const base = (tld === "com" || tld === "net") ? "https://rdap.verisign.com/" + tld + "/v1/domain/" : "https://rdap.org/domain/";
        const r = await fetch(base + name, { signal: AbortSignal.timeout(8000) });
        const d = await r.json();
        const ev = {}; (d.events || []).forEach((e) => ev[e.eventAction] = e.eventDate);
        let registrar = "";
        (d.entities || []).forEach((e) => { if ((e.roles || []).includes("registrar")) {
          const v = e.vcardArray && e.vcardArray[1]; const fn = v && v.find((x) => x[0] === "fn"); registrar = fn ? fn[3] : ""; } });
        return Response.json({ name, registrar, created: ev.registration || "", expires: ev.expiration || "",
          updated: ev["last changed"] || "", status: d.status || [],
          ns: (d.nameservers || []).map((n) => n.ldhName) });
      } catch (e) { return Response.json({ error: "查询失败" }, { status: 502 }); }
    }
    if (url.pathname === "/api/ssl") {
      const name = (url.searchParams.get("name") || "").trim().toLowerCase();
      if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(name)) return Response.json({ error: "域名格式不对" }, { status: 400 });
      try {
        const r = await fetch("https://api.certspotter.com/v1/issuances?domain=" + name + "&include_subdomains=false",
          { signal: AbortSignal.timeout(8000) });
        const list = await r.json();
        const now = Date.now();
        const cur = (Array.isArray(list) ? list : []).filter((c) => new Date(c.not_after) > now)
          .sort((a, b) => new Date(b.not_before) - new Date(a.not_before))[0];
        if (!cur) return Response.json({ name, found: false });
        return Response.json({ name, found: true, issuer: (cur.issuer && (cur.issuer.name || cur.issuer.friendly_name)) || "—",
          not_before: cur.not_before, not_after: cur.not_after,
          days_left: Math.floor((new Date(cur.not_after) - now) / 86400000) });
      } catch (e) { return Response.json({ error: "查询失败" }, { status: 502 }); }
    }
    if (url.pathname === "/api/shorten" && req.method === "POST") {
      const body = await req.text();
      const r = await fetch("https://pbizk.com/api/shorten", { method: "POST",
        headers: { "content-type": "application/json" }, body });
      return new Response(await r.text(), { status: r.status,
        headers: { "content-type": "application/json" } });
    }
    if (url.pathname === "/api/ai" && req.method === "POST") {
      const body = await req.json().catch(() => ({}));
      const mode = body.mode || "summary";
      const text = String(body.text || "").slice(0, 2000);
      const ip = req.headers.get("cf-connecting-ip") || "";
      const day = new Date().toISOString().slice(0, 10);
      const rlKey = "ai_rl_" + day + "_" + ip;
      const used = parseInt(await env.SKY_IP_KV.get(rlKey) || "0", 10);
      if (used >= 20) return Response.json({ error: "今日次数已用完，明天再来" }, { status: 429 });
      await env.SKY_IP_KV.put(rlKey, String(used + 1), { expirationTtl: 172800 });
      if (!text) return Response.json({ error: "先输入内容" }, { status: 400 });
      const prompts = {
        summary: "用中文简洁总结以下内容，列出要点：\n" + text,
        translate: "把以下内容翻译成英文，只输出译文：\n" + text,
        name: "根据以下描述生成 10 个有创意的名字，逐行列出：\n" + text,
        polish: "润色以下中文，使其更流畅专业，只输出润色后文本：\n" + text,
      };
      try {
        const r = await env.AI.run("@cf/meta/llama-3.2-3b-instruct",
          { messages: [{ role: "user", content: prompts[mode] || prompts.summary }] });
        return Response.json({ result: r.response || "" });
      } catch (e) { return Response.json({ error: "AI 暂时不可用" }, { status: 502 }); }
    }
    if (url.pathname === "/api/stats") {
      const day = new Date().toISOString().slice(0, 10);
      let n = 0;
      try { n = parseInt(await env.SKY_IP_KV.get("skyip_count_" + day) || "0", 10); } catch (e) {}
      return Response.json({ day, count: n });
    }
    if (url.pathname === "/api/version") return new Response(VERSION, { headers: { "cache-control": "no-store" } });
    if (url.pathname === "/sitemap.xml") {
      const pages = ["/", "/dns", "/port", "/speed", "/tools", "/tools/ai", "/tools/short",
        "/tools/json", "/tools/qr", "/tools/subnet", "/tools/codec", "/tools/password", "/api-doc"];
      const base = "https://ip.pbizk.com";
      const entry = (loc, zh, en, priority) =>
        "  <url>\n    <loc>" + loc + "</loc>\n" +
        '    <xhtml:link rel="alternate" hreflang="zh-CN" href="' + zh + '"/>\n' +
        '    <xhtml:link rel="alternate" hreflang="en" href="' + en + '"/>\n' +
        '    <xhtml:link rel="alternate" hreflang="x-default" href="' + zh + '"/>\n' +
        "    <lastmod>2026-12-21</lastmod>\n    <changefreq>weekly</changefreq>\n" +
        "    <priority>" + priority + "</priority>\n  </url>";
      const urls = [];
      for (const p of pages) {
        const zh = base + p;
        const en = base + (p === "/" ? "/en" : "/en" + p);
        const priority = p === "/" ? "1.0" : (p === "/tools" || p === "/dns" ? "0.9" : "0.8");
        urls.push(entry(zh, zh, en, priority), entry(en, zh, en, priority));
      }
      const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
        urls.join("\n") + "\n</urlset>\n";
      return new Response(req.method === "HEAD" ? null : xml,
        { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
    }
    if (url.pathname === "/robots.txt") return new Response("User-agent: *\nAllow: /\nSitemap: https://ip.pbizk.com/sitemap.xml\n", { headers: { "content-type": "text/plain" } });
    if (url.pathname === "/api-doc" || url.pathname === "/en/api-doc") return new Response(API_DOC, { headers: { "content-type": "text/html; charset=utf-8" } });
    if (url.pathname === "/manifest.webmanifest") return Response.json({
      name: "Sky Glob IP", short_name: "Sky IP", start_url: "/", display: "standalone",
      background_color: "#f2f7fb", theme_color: "#4a7fa5",
      icons: [{ src: "https://pbizk.com/favicon.svg", sizes: "any", type: "image/svg+xml" }] },
      { headers: { "content-type": "application/manifest+json" } });
    const isEn = url.pathname === "/en" || url.pathname.startsWith("/en/");
    const enPath = isEn ? (url.pathname.slice(3) || "/") : url.pathname;
    const toolPages = { "/dns": ["dns", "域名解析查询", "免费域名解析查询：A / AAAA / MX / TXT / NS / CNAME 记录一键查询。"],
      "/port": ["port", "端口开放检测", "免费端口检测：输入 IP 或域名和端口，立即检测端口是否开放。"],
      "/speed": ["speed", "下载速度测试", "免费下载测速：基于 Cloudflare 边缘节点测试你的下载带宽。"],
      "/tools/ai": ["tools", "AI 工具", "免费 AI 摘要、翻译、起名、润色工具，无需注册。", "tool-ai"],
      "/tools/short": ["tools", "短链接生成", "免费短链接生成器：长链接变 pbizk.com 短链，点击复制。", "tool-short"],
      "/tools": ["tools", "在线工具箱", "免费在线工具箱：JSON 格式化、二维码生成、子网计算、Base64 编解码、密码与 UUID 生成。"],
      "/tools/json": ["tools", "JSON 格式化", "免费在线 JSON 格式化工具：格式化、压缩、转义、排序、语法高亮，一键复制下载。", "tool-json"],
      "/tools/qr": ["tools", "二维码生成", "免费在线二维码生成器：输入文本或链接立即生成二维码。", "tool-qr"],
      "/tools/subnet": ["tools", "子网计算器", "免费子网计算器：输入 CIDR 计算网络地址、广播地址、子网掩码与可用 IP 数。", "tool-subnet"],
      "/tools/codec": ["tools", "Base64 编解码", "免费 Base64 / URL 编解码与时间戳转换工具。", "tool-codec"],
      "/tools/password": ["tools", "强密码生成器", "免费强密码与 UUID 生成器，浏览器本地生成不上传。", "tool-gen"] };
    const isIpPath = /^\/[0-9]{1,3}(\.[0-9]{1,3}){3}$/.test(enPath);
    if (enPath !== "/" && !toolPages[enPath] && !isIpPath) {
      const nf = isEn
        ? '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 · Sky Glob IP</title></head><body style="font-family:system-ui,sans-serif;background:#f2f7fb;color:#243044;text-align:center;padding:80px 20px"><h1 style="font-size:64px;margin:0">404</h1><p>Page not found.</p><p><a href="/en" style="color:#4a7fa5">Back to Sky Glob IP</a></p></body></html>'
        : '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 · Sky Glob IP</title></head><body style="font-family:system-ui,sans-serif;background:#f2f7fb;color:#243044;text-align:center;padding:80px 20px"><h1 style="font-size:64px;margin:0">404</h1><p>页面不存在。</p><p><a href="/" style="color:#4a7fa5">返回 Sky Glob IP 首页</a></p></body></html>';
      return new Response(nf, { status: 404, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    let html = HTML;
    if (toolPages[enPath]) {
      const [tab, title, desc, anchor] = toolPages[enPath];
      html = html.replace("<title>Sky Glob IP · IP 地址查询 / 纯净度检测</title>",
        "<title>" + title + " · Sky Glob IP</title>")
        .replace('content="清新淡雅的 IP 检测：IP 地址、地理位置、ASN、机房/家宽、纯净度评分、DNS 黑名单、WebRTC 泄露、延迟测试。"',
          'content="' + desc + '"')
        .replace("</script></body></html>", "initTab(\"" + tab + "\");" +
          (anchor ? "setTimeout(function(){var el=document.getElementById(\"" + anchor + "\");if(el){el.scrollIntoView({behavior:\"smooth\"});el.style.outline=\"2px solid #d9a441\"}},300);" : "") +
          "</script></body></html>");
    } else if (/^\/[0-9]{1,3}(\.[0-9]{1,3}){3}$/.test(enPath)) {
      const ip = enPath.slice(1);
      html = html.replace("<title>Sky Glob IP · IP 地址查询 / 纯净度检测</title>",
        "<title>" + ip + " IP 查询 · Sky Glob IP</title>")
        .replace("</script></body></html>", "initIp(\"" + ip + "\");</script></body></html>");
    }
    if (isEn) {
      html = html.replace('<html lang="zh-CN">', '<html lang="en">')
        .replace("<title>Sky Glob IP · IP 地址查询 / 纯净度检测</title>", "<title>Sky Glob IP · IP Lookup / Purity Check</title>")
        .replace('content="清新淡雅的 IP 检测：IP 地址、地理位置、ASN、机房/家宽、纯净度评分、DNS 黑名单、WebRTC 泄露、延迟测试。"',
          'content="IP lookup and purity check: location, ASN, datacenter/residential, purity score, DNS blacklist, WebRTC leak and latency tests."')
        .replace("</script></body></html>", "toggleLang();</script></body></html>");
    }
    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
  },
};
