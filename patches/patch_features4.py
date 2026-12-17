import json

p = 'workspace/your_files/code.js'
s = open(p, encoding='utf-8').read()

def rep(old, new, label):
    global s
    assert old in s, label
    assert s.count(old) == 1, label + ' not unique: ' + str(s.count(old))
    s = s.replace(old, new, 1)

# ---------- 3. 健康巡检记录 ms ----------
rep('''    config.links.map(async (link) => {
      try {
        const res = await fetch(link.url, {''',
'''    config.links.map(async (link) => {
      const startedAt = Date.now();
      try {
        const res = await fetch(link.url, {''', 'health-start')
rep('results[link.url] = { ok, status: res.status };',
    'results[link.url] = { ok, status: res.status, ms: Date.now() - startedAt };', 'health-ms')
rep('results[link.url] = { ok: false, status: 0 };',
    'results[link.url] = { ok: false, status: 0, ms: Date.now() - startedAt };', 'health-ms-err')

# ---------- 2. 天气三天预报 ----------
rep('"https://api.open-meteo.com/v1/forecast?current=temperature_2m,weather_code&timezone=auto&latitude=" +',
    '"https://api.open-meteo.com/v1/forecast?current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=3&timezone=auto&latitude=" +',
    'weather-daily-url')
rep('''        return jsonRes({
          ok: true, city: place.name,
          temp: fc.current ? Math.round(fc.current.temperature_2m) : null,
          code: fc.current ? fc.current.weather_code : null,
        });''',
'''        const daily = fc.daily && fc.daily.time ? fc.daily.time.map((date, i) => ({
          date,
          code: fc.daily.weather_code ? fc.daily.weather_code[i] : null,
          max: fc.daily.temperature_2m_max ? Math.round(fc.daily.temperature_2m_max[i]) : null,
          min: fc.daily.temperature_2m_min ? Math.round(fc.daily.temperature_2m_min[i]) : null,
        })) : [];
        return jsonRes({
          ok: true, city: place.name,
          temp: fc.current ? Math.round(fc.current.temperature_2m) : null,
          code: fc.current ? fc.current.weather_code : null,
          daily,
        });''', 'weather-daily-res')

# ---------- 4. 汇率接口（frankfurter USD 基准，实测可用） ----------
fx_route = '''
    if (url.pathname === "/api/fx" && method === "GET") {
      try {
        const d = await (await fetch(
          "https://api.frankfurter.dev/v1/latest?base=USD&symbols=CNY,EUR,JPY",
          { signal: AbortSignal.timeout(6000) }
        )).json();
        const r = d.rates || {};
        if (!r.CNY || !r.EUR || !r.JPY) return jsonRes({ ok: false }, 502);
        const round2 = (n) => Math.round(n * 100) / 100;
        return jsonRes({
          ok: true,
          usdCny: round2(r.CNY),
          eurCny: round2(r.CNY / r.EUR),
          jpyCny: round2((r.CNY / r.JPY) * 100),
          date: d.date || null,
        });
      } catch (e) {
        return jsonRes({ ok: false }, 502);
      }
    }
'''
rep('    if (url.pathname === "/api/admin/settings" && method === "GET") {',
    fx_route.strip('\n') + '\n\n    if (url.pathname === "/api/admin/settings" && method === "GET") {', 'fx-route')

# ---------- CSS：抽屉 / 预报弹层 / 卡片 ms / 汇率行 ----------
css = '''
    /* 小工具抽屉 / 三天预报 / 卡片延迟 / 汇率小条 */
    .fx-line { font-size: 12px; color: var(--text-sub); padding: 8px 12px 2px; line-height: 1.7; }
    .fx-line[hidden] { display: none; }
    .card-ms { flex: none; font-size: 11px; color: var(--text-muted); font-family: ui-monospace, SFMono-Regular, Menlo, monospace; white-space: nowrap; }
    .card-ms.bad { color: #ef4444; font-family: inherit; font-weight: 650; }
    .weather-chip { cursor: pointer; position: relative; }
    .weather-pop {
      position: absolute; top: calc(100% + 8px); left: 0; z-index: 65; min-width: 230px;
      background: var(--glass-strong); border: 1px solid var(--card-border); border-radius: 16px;
      padding: 12px 16px; box-shadow: var(--shadow-main); cursor: default; white-space: normal;
    }
    .weather-pop[hidden] { display: none; }
    .weather-pop-title { font-size: 12px; font-weight: 700; color: var(--text-main); margin-bottom: 8px; }
    .weather-row { display: flex; justify-content: space-between; gap: 18px; font-size: 13px; color: var(--text-sub); padding: 5px 0; border-top: 1px solid var(--line-soft); }
    .weather-row:first-of-type { border-top: none; }
    .weather-row strong { color: var(--text-main); font-weight: 650; }
    .tools-mask {
      position: fixed; inset: 0; z-index: 96; background: var(--modal-backdrop);
      opacity: 0; pointer-events: none; transition: opacity 0.25s ease;
    }
    .tools-mask.open { opacity: 1; pointer-events: auto; }
    .tools-drawer {
      position: fixed; top: 0; right: 0; z-index: 97; width: 380px; max-width: 100vw; height: 100dvh;
      background: var(--glass-strong); border-left: 1px solid var(--card-border);
      box-shadow: -24px 0 60px rgba(0,0,0,0.22); padding: 20px; overflow-y: auto;
      transform: translateX(105%); transition: transform 0.3s ease; color: var(--text-main);
    }
    .tools-drawer.open { transform: translateX(0); }
    .tools-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
    .tools-title { font-size: 17px; font-weight: 750; }
    .tool-block { background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 16px; padding: 14px; margin-bottom: 14px; }
    .tool-name { font-size: 14px; font-weight: 700; margin-bottom: 10px; }
    .tool-block input[type="text"], .tool-block textarea {
      width: 100%; box-sizing: border-box; padding: 9px 12px; border-radius: 10px;
      border: 1px solid var(--line-soft); background: var(--glass-strong); color: var(--text-main);
      font: inherit; font-size: 13.5px; outline: none;
    }
    .tool-block textarea { min-height: 76px; resize: vertical; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12.5px; }
    .tool-block input:focus, .tool-block textarea:focus { border-color: var(--star-active); }
    .tool-row { display: flex; align-items: center; gap: 8px; margin-top: 10px; flex-wrap: wrap; }
    .tool-out { margin-top: 10px; font-size: 13px; color: var(--text-sub); word-break: break-all; line-height: 1.7; }
    .tool-out:empty { display: none; }
    .tool-out .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--text-main); }
    .tool-qr { display: block; margin: 12px auto 2px; width: 200px; height: 200px; border-radius: 12px; background: #fff; padding: 8px; box-sizing: border-box; }
    .tool-qr[hidden] { display: none; }
    .tool-block input[type="range"] { flex: 1; accent-color: var(--star-active); }
    .tool-block input[type="color"] { width: 52px; height: 36px; border: 1px solid var(--line-soft); border-radius: 10px; background: var(--glass-strong); padding: 3px; cursor: pointer; }
    .tool-block input[type="datetime-local"] {
      flex: 1; min-width: 0; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--line-soft);
      background: var(--glass-strong); color: var(--text-main); font: inherit; font-size: 13px; outline: none;
    }
    .tool-swatch { width: 36px; height: 36px; border-radius: 10px; border: 1px solid var(--line-soft); flex: none; }
    @media (max-width: 520px) { .tools-drawer { width: 100vw; } }
    @media (prefers-reduced-motion: reduce) { .tools-drawer, .tools-mask { transition: none; } }
'''
anchor = '    @media (prefers-reduced-motion: reduce) { .intro-overlay { display: none; } }'
rep(anchor, css + '\n' + anchor, 'css')

# ---------- HTML：小工具按钮 + 汇率行 ----------
rep('<button class="mini-btn" type="button" id="resetStatsBtn">清热度</button>',
    '<button class="mini-btn" type="button" id="resetStatsBtn">清热度</button>\n        <button class="mini-btn" type="button" id="toolsBtn">🧰 小工具</button>',
    'tools-btn')
rep('''        <button class="mini-btn" type="button" id="toolsBtn">🧰 小工具</button>
      </div>
    </div>''',
'''        <button class="mini-btn" type="button" id="toolsBtn">🧰 小工具</button>
      </div>
      <div class="fx-line" id="fxLine" hidden></div>
    </div>''', 'fx-line')

# ---------- HTML：抽屉 ----------
drawer = '''
  <div class="tools-mask" id="toolsMask"></div>
  <aside class="tools-drawer" id="toolsDrawer" aria-label="小工具">
    <div class="tools-head">
      <div class="tools-title">🧰 小工具</div>
      <button class="mini-btn" type="button" id="toolsCloseBtn">关闭 ✕</button>
    </div>
    <div class="tool-block">
      <div class="tool-name">二维码生成</div>
      <input type="text" id="toolQrInput" placeholder="输入文本或网址" />
      <div class="tool-row"><button class="search-btn" type="button" id="toolQrBtn">生成二维码</button></div>
      <img class="tool-qr" id="toolQrImg" alt="二维码" hidden />
    </div>
    <div class="tool-block">
      <div class="tool-name">密码生成</div>
      <div class="tool-row">
        <span>长度 <strong id="toolPwdLenVal">16</strong></span>
        <input type="range" id="toolPwdLen" min="8" max="32" value="16" />
      </div>
      <div class="tool-row">
        <button class="search-btn" type="button" id="toolPwdBtn">生成密码</button>
        <button class="mini-btn" type="button" id="toolPwdCopy">复制</button>
      </div>
      <div class="tool-out"><span class="mono" id="toolPwdOut"></span></div>
    </div>
    <div class="tool-block">
      <div class="tool-name">时间戳转换</div>
      <input type="text" id="toolTsInput" placeholder="输入秒或毫秒时间戳" inputmode="numeric" />
      <div class="tool-row">
        <button class="search-btn" type="button" id="toolTsBtn">转日期</button>
        <button class="mini-btn" type="button" id="toolTsNow">当前时间戳</button>
      </div>
      <div class="tool-out" id="toolTsOut"></div>
      <div class="tool-row">
        <input type="datetime-local" id="toolDtInput" />
        <button class="mini-btn" type="button" id="toolDtBtn">转时间戳</button>
      </div>
      <div class="tool-out" id="toolDtOut"></div>
    </div>
    <div class="tool-block">
      <div class="tool-name">JSON 格式化</div>
      <textarea id="toolJsonInput" placeholder="粘贴 JSON 到这里"></textarea>
      <div class="tool-row">
        <button class="search-btn" type="button" id="toolJsonFmt">格式化</button>
        <button class="mini-btn" type="button" id="toolJsonMin">压缩</button>
        <button class="mini-btn" type="button" id="toolJsonCopy">复制结果</button>
      </div>
      <div class="tool-out" id="toolJsonOut"></div>
    </div>
    <div class="tool-block">
      <div class="tool-name">Base64 编解码</div>
      <textarea id="toolB64Input" placeholder="输入文本或 Base64"></textarea>
      <div class="tool-row">
        <button class="search-btn" type="button" id="toolB64Enc">编码</button>
        <button class="mini-btn" type="button" id="toolB64Dec">解码</button>
        <button class="mini-btn" type="button" id="toolB64Copy">复制结果</button>
      </div>
      <div class="tool-out"><span class="mono" id="toolB64Out"></span></div>
    </div>
    <div class="tool-block">
      <div class="tool-name">颜色转换</div>
      <div class="tool-row" style="margin-top:0;">
        <input type="color" id="toolColorPick" value="#b8860b" />
        <input type="text" id="toolColorHex" value="#B8860B" style="flex:1;min-width:0;" />
        <span class="tool-swatch" id="toolColorSwatch" style="background:#B8860B;"></span>
      </div>
      <div class="tool-out" id="toolColorOut"></div>
    </div>
  </aside>
'''
rep('\n  <script>\n    let CONFIG = ${safeConfigJson};',
    drawer + '\n  <script>\n    let CONFIG = ${safeConfigJson};', 'drawer-html')

# ---------- 前端卡片 ms ----------
rep('''      const health = CLOUD.health && CLOUD.health.results ? CLOUD.health.results[item.url] : null;
      const unhealthy = health && !health.ok;''',
'''      const health = CLOUD.health && CLOUD.health.results ? CLOUD.health.results[item.url] : null;
      const unhealthy = health && !health.ok;
      const healthMs = !health ? "" : unhealthy
        ? '<span class="card-ms bad" title="巡检异常">异常</span>'
        : (health.ms != null ? '<span class="card-ms" title="巡检响应耗时">⚡' + health.ms + 'ms</span>' : "");''',
    'card-ms-var')
rep("""'<div class="card-foot"><span class="card-domain">' + escapeHtml(domain) + '</span><span class="card-arrow" aria-hidden="true">↗</span></div>';""",
    """'<div class="card-foot"><span class="card-domain">' + escapeHtml(domain) + '</span>' + healthMs + '<span class="card-arrow" aria-hidden="true">↗</span></div>';""",
    'card-ms-dom')

# ---------- 前端天气弹层 + 汇率 + 抽屉逻辑（接在天气 fetch 后） ----------
old_weather = '''      fetch("/api/weather").then((r) => r.json()).then((d) => {
        if (!d.ok || !meta) return;
        const icons = { 0: "☀️ 晴", 1: "🌤️ 多云", 2: "⛅ 多云", 3: "☁️ 阴", 45: "🌫️ 雾", 48: "🌫️ 雾", 51: "🌦️ 毛毛雨", 53: "🌦️ 毛毛雨", 55: "🌦️ 毛毛雨", 61: "🌧️ 雨", 63: "🌧️ 雨", 65: "🌧️ 大雨", 71: "🌨️ 雪", 73: "🌨️ 雪", 75: "❄️ 大雪", 80: "🌦️ 阵雨", 81: "🌦️ 阵雨", 82: "⛈️ 暴雨", 95: "⛈️ 雷雨" };
        const span = document.createElement("span");
        span.textContent = d.city + " " + (icons[d.code] || "") + " " + d.temp + "°C";
        meta.prepend(span);
      }).catch(() => {});'''
new_weather = '''      fetch("/api/weather").then((r) => r.json()).then((d) => {
        if (!d.ok || !meta) return;
        const icons = { 0: "☀️ 晴", 1: "🌤️ 多云", 2: "⛅ 多云", 3: "☁️ 阴", 45: "🌫️ 雾", 48: "🌫️ 雾", 51: "🌦️ 毛毛雨", 53: "🌦️ 毛毛雨", 55: "🌦️ 毛毛雨", 61: "🌧️ 雨", 63: "🌧️ 雨", 65: "🌧️ 大雨", 71: "🌨️ 雪", 73: "🌨️ 雪", 75: "❄️ 大雪", 80: "🌦️ 阵雨", 81: "🌦️ 阵雨", 82: "⛈️ 暴雨", 95: "⛈️ 雷雨" };
        const span = document.createElement("span");
        span.className = "weather-chip";
        span.title = "三天预报";
        span.textContent = d.city + " " + (icons[d.code] || "") + " " + d.temp + "°C ▾";
        if (d.daily && d.daily.length) {
          const labels = ["今天", "明天", "后天"];
          const pop = document.createElement("div");
          pop.className = "weather-pop";
          pop.hidden = true;
          pop.innerHTML = '<div class="weather-pop-title">' + escapeHtml(d.city) + " · 三天预报</div>" +
            d.daily.slice(0, 3).map((day, i) =>
              '<div class="weather-row"><span>' + (labels[i] || day.date) + " " + escapeHtml(String(day.date || "").slice(5)) +
              '</span><span>' + (icons[day.code] || "") + '</span><strong>' + day.min + "~" + day.max + "°C</strong></div>"
            ).join("");
          span.appendChild(pop);
          span.addEventListener("click", (e) => { e.stopPropagation(); pop.hidden = !pop.hidden; });
          document.addEventListener("click", (e) => { if (!span.contains(e.target)) pop.hidden = true; });
        }
        meta.prepend(span);
      }).catch(() => {});

      // 汇率小条（侧边栏底部）
      fetch("/api/fx").then((r) => r.json()).then((d) => {
        const line = document.getElementById("fxLine");
        if (!d.ok || !line) return;
        line.textContent = "💱 美元 " + d.usdCny + " · 欧元 " + d.eurCny + " · 日元(100) " + d.jpyCny;
        line.title = "汇率日期 " + (d.date || "");
        line.hidden = false;
      }).catch(() => {});

      // 小工具抽屉
      (function initTools() {
        const drawer = document.getElementById("toolsDrawer");
        const mask = document.getElementById("toolsMask");
        const openBtn = document.getElementById("toolsBtn");
        if (!drawer || !mask || !openBtn) return;
        const setOpen = (open) => {
          drawer.classList.toggle("open", open);
          mask.classList.toggle("open", open);
        };
        openBtn.addEventListener("click", () => setOpen(true));
        document.getElementById("toolsCloseBtn").addEventListener("click", () => setOpen(false));
        mask.addEventListener("click", () => setOpen(false));
        document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
        const $ = (id) => document.getElementById(id);
        const copyText = (text, btn) => {
          if (!text) return;
          const done = () => { const old = btn.textContent; btn.textContent = "已复制 ✓"; setTimeout(() => { btn.textContent = old; }, 1200); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(() => {});
        };

        // 二维码
        $("toolQrBtn").addEventListener("click", () => {
          const v = $("toolQrInput").value.trim();
          if (!v) return;
          const img = $("toolQrImg");
          img.src = "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" + encodeURIComponent(v);
          img.hidden = false;
        });

        // 密码生成
        const pwdLen = $("toolPwdLen");
        pwdLen.addEventListener("input", () => { $("toolPwdLenVal").textContent = pwdLen.value; });
        const genPwd = () => {
          const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*_-+=";
          const len = Number(pwdLen.value) || 16;
          const buf = new Uint32Array(len);
          crypto.getRandomValues(buf);
          let out = "";
          for (let i = 0; i < len; i++) out += chars[buf[i] % chars.length];
          $("toolPwdOut").textContent = out;
        };
        $("toolPwdBtn").addEventListener("click", genPwd);
        $("toolPwdCopy").addEventListener("click", (e) => copyText($("toolPwdOut").textContent, e.currentTarget));
        genPwd();

        // 时间戳
        $("toolTsBtn").addEventListener("click", () => {
          const raw = $("toolTsInput").value.trim();
          const n = Number(raw);
          if (!raw || !isFinite(n)) { $("toolTsOut").textContent = "请输入有效的数字时间戳"; return; }
          const ms = Math.abs(n) < 100000000000 ? n * 1000 : n;
          $("toolTsOut").innerHTML = "本地时间：<span class=\\"mono\\">" + new Date(ms).toLocaleString("zh-CN", { hour12: false }) + "</span>";
        });
        $("toolTsNow").addEventListener("click", () => {
          const now = Date.now();
          $("toolTsInput").value = String(Math.floor(now / 1000));
          $("toolTsOut").innerHTML = "当前秒级：<span class=\\"mono\\">" + Math.floor(now / 1000) + "</span> · 毫秒级：<span class=\\"mono\\">" + now + "</span>";
        });
        $("toolDtBtn").addEventListener("click", () => {
          const v = $("toolDtInput").value;
          if (!v) { $("toolDtOut").textContent = "先选择日期时间"; return; }
          const ms = new Date(v).getTime();
          $("toolDtOut").innerHTML = "秒级：<span class=\\"mono\\">" + Math.floor(ms / 1000) + "</span> · 毫秒级：<span class=\\"mono\\">" + ms + "</span>";
        });

        // JSON
        const jsonRun = (pretty) => {
          try {
            const obj = JSON.parse($("toolJsonInput").value);
            $("toolJsonInput").value = pretty ? JSON.stringify(obj, null, 2) : JSON.stringify(obj);
            $("toolJsonOut").textContent = pretty ? "格式化完成 ✓" : "压缩完成 ✓";
          } catch (err) {
            $("toolJsonOut").textContent = "JSON 解析失败：" + err.message;
          }
        };
        $("toolJsonFmt").addEventListener("click", () => jsonRun(true));
        $("toolJsonMin").addEventListener("click", () => jsonRun(false));
        $("toolJsonCopy").addEventListener("click", (e) => copyText($("toolJsonInput").value, e.currentTarget));

        // Base64（支持中文）
        $("toolB64Enc").addEventListener("click", () => {
          const bytes = new TextEncoder().encode($("toolB64Input").value);
          let bin = "";
          bytes.forEach((b) => { bin += String.fromCharCode(b); });
          $("toolB64Out").textContent = btoa(bin);
        });
        $("toolB64Dec").addEventListener("click", () => {
          try {
            const bin = atob($("toolB64Input").value.trim());
            const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
            $("toolB64Out").textContent = new TextDecoder().decode(bytes);
          } catch (err) {
            $("toolB64Out").textContent = "解码失败：不是有效的 Base64";
          }
        });
        $("toolB64Copy").addEventListener("click", (e) => copyText($("toolB64Out").textContent, e.currentTarget));

        // 颜色转换
        const colorShow = (hex) => {
          const m = /^#?([0-9a-fA-F]{6})$/.exec(hex.trim());
          if (!m) { $("toolColorOut").textContent = "请输入 6 位 HEX，如 #B8860B"; return; }
          const n = parseInt(m[1], 16);
          const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
          const max = Math.max(r, g, b) / 255, min = Math.min(r, g, b) / 255;
          const l = (max + min) / 2;
          let h = 0, sat = 0;
          if (max !== min) {
            const diff = max - min;
            sat = l > 0.5 ? diff / (2 - max - min) : diff / (max + min);
            if (max === r / 255) h = ((g - b) / 255 / diff + (g < b ? 6 : 0)) * 60;
            else if (max === g / 255) h = ((b - r) / 255 / diff + 2) * 60;
            else h = ((r - g) / 255 / diff + 4) * 60;
          }
          const norm = "#" + m[1].toUpperCase();
          $("toolColorHex").value = norm;
          $("toolColorPick").value = norm.toLowerCase();
          $("toolColorSwatch").style.background = norm;
          $("toolColorOut").innerHTML =
            "HEX <span class=\\"mono\\">" + norm + "</span><br />" +
            "RGB <span class=\\"mono\\">rgb(" + r + ", " + g + ", " + b + ")</span><br />" +
            "HSL <span class=\\"mono\\">hsl(" + Math.round(h) + ", " + Math.round(sat * 100) + "%, " + Math.round(l * 100) + "%)</span>";
        };
        $("toolColorPick").addEventListener("input", (e) => colorShow(e.target.value));
        $("toolColorHex").addEventListener("change", (e) => colorShow(e.target.value));
        colorShow("#B8860B");
      })();'''
rep(old_weather, new_weather, 'weather-front+tools')

# ---------- DICT 新标签 ----------
rows = [
    ["🧰 小工具", "🧰 Tools", "🧰 ツール", "🧰 도구", "🧰 Outils", "🧰 Werkzeuge", "🧰 Herramientas", "🧰 Strumenti", "🧰 Ferramentas", "🧰 Инструменты", "🧰 Tools", "🧰 Narzędzia", "🧰 Verktyg"],
    ["三天预报", "3-day forecast", "3日間予報", "3일 예보", "Prévisions 3 jours", "3-Tage-Vorhersage", "Pronóstico de 3 días", "Previsioni 3 giorni", "Previsão de 3 dias", "Прогноз на 3 дня", "3-daagse voorspelling", "Prognoza 3-dniowa", "3-dagarsprognos"],
    ["二维码生成", "QR code generator", "QRコード生成", "QR 코드 생성", "Générateur QR", "QR-Code-Generator", "Generador QR", "Generatore QR", "Gerador QR", "Генератор QR", "QR-codegenerator", "Generator QR", "QR-kodgenerator"],
    ["密码生成", "Password generator", "パスワード生成", "비밀번호 생성", "Générateur de mot de passe", "Passwortgenerator", "Generador de contraseñas", "Generatore password", "Gerador de senhas", "Генератор паролей", "Wachtwoordgenerator", "Generator haseł", "Lösenordsgenerator"],
    ["时间戳转换", "Timestamp converter", "タイムスタンプ変換", "타임스탬프 변환", "Conversion horodatage", "Zeitstempel-Konverter", "Conversor de marcas de tiempo", "Convertitore timestamp", "Conversor de timestamp", "Конвертер меток времени", "Tijdstempelconverter", "Konwerter znaczników czasu", "Tidsstämpelomvandlare"],
    ["颜色转换", "Color converter", "カラー変換", "색상 변환", "Conversion couleur", "Farbkonverter", "Conversor de color", "Convertitore colore", "Conversor de cores", "Конвертер цветов", "Kleurconverter", "Konwerter kolorów", "Färgomvandlare"],
    ["美元", "USD", "米ドル", "달러", "USD", "USD", "USD", "USD", "USD", "USD", "USD", "USD", "USD"],
    ["欧元", "EUR", "ユーロ", "유로", "EUR", "EUR", "EUR", "EUR", "EUR", "EUR", "EUR", "EUR", "EUR"],
    ["日元(100)", "JPY(100)", "円(100)", "엔(100)", "JPY(100)", "JPY(100)", "JPY(100)", "JPY(100)", "JPY(100)", "JPY(100)", "JPY(100)", "JPY(100)", "JPY(100)"],
]
last = '["边缘在线", "Edge online", "エッジオンライン", "엣지 온라인", "Edge en ligne", "Edge online", "Edge en línea", "Edge online", "Edge online", "Edge онлайн", "Edge online", "Edge online", "Edge online"]\n    ];'
assert last in s
addition = ',\n' + ',\n'.join('      ' + json.dumps(r, ensure_ascii=False) for r in rows)
s = s.replace(last, last[:-len('\n    ];')] + addition + '\n    ];', 1)

open(p, 'w', encoding='utf-8').write(s)
open('workspace/sky-glob-portal/code.js', 'w', encoding='utf-8').write(s)
print('patch ok')
