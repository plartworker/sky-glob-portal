#!/usr/bin/env python3
# Sky Glob 大师轮：命令面板/常用直达/世界时钟/专注模式/键盘导航/便签/分享图
import json

P = "workspace/your_files/code.js"
s = open(P, encoding="utf-8").read()

# ---------- 1. CSS ----------
css = """
    /* 大师轮：命令面板 / 常用直达 / 世界时钟 / 专注 / 便签 */
    .cmdk-mask {
      position: fixed; inset: 0; z-index: 1300; display: none;
      background: rgba(4, 8, 18, 0.45); padding: 12vh 16px 16px;
    }
    .cmdk-mask.open { display: block; }
    .cmdk {
      max-width: 620px; margin: 0 auto; border-radius: 20px; overflow: hidden;
      background: var(--glass-strong); border: 1px solid var(--card-border);
      box-shadow: 0 32px 80px rgba(0,0,0,0.35);
    }
    .cmdk-head { display: flex; align-items: center; gap: 10px; padding: 14px 18px; border-bottom: 1px solid var(--line-soft); }
    .cmdk-head .cmdk-badge { font-size: 11px; font-weight: 700; letter-spacing: 0.14em; color: var(--tag-text); white-space: nowrap; }
    .cmdk-input {
      flex: 1; min-width: 0; border: 0; outline: none; background: transparent;
      font: inherit; font-size: 16px; color: var(--text-main);
    }
    .cmdk-list { max-height: 46vh; overflow-y: auto; padding: 8px; }
    .cmdk-item {
      display: flex; align-items: center; gap: 10px; width: 100%; text-align: left;
      padding: 10px 12px; border: 0; border-radius: 12px; background: transparent;
      font: inherit; font-size: 14px; color: var(--text-main); cursor: pointer;
    }
    .cmdk-item .cmdk-kind { flex: none; width: 22px; text-align: center; }
    .cmdk-item .cmdk-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .cmdk-item .cmdk-hint { flex: none; font-size: 12px; color: var(--text-sub); }
    .cmdk-item.sel { background: var(--tag-bg); box-shadow: inset 0 0 0 1px var(--tag-border); }
    .cmdk-empty { padding: 22px; text-align: center; color: var(--text-sub); font-size: 13px; }
    .cmdk-foot { padding: 9px 18px; border-top: 1px solid var(--line-soft); font-size: 11.5px; color: var(--text-sub); }
    .quick-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
    .quick-row .quick-title { font-size: 12.5px; font-weight: 700; color: var(--text-sub); letter-spacing: 0.06em; }
    .quick-chip {
      display: inline-flex; align-items: center; gap: 7px; padding: 6px 13px 6px 8px;
      border-radius: 999px; border: 1px solid var(--card-border); background: var(--card-bg);
      color: var(--text-main); font-size: 13px; font-weight: 600; text-decoration: none;
      transition: transform .18s ease, border-color .18s ease;
    }
    .quick-chip:hover { transform: translateY(-2px); border-color: var(--star-active); }
    .quick-chip img { width: 16px; height: 16px; border-radius: 4px; }
    .world-clock { padding: 10px 12px 2px; font-size: 12px; color: var(--text-sub); line-height: 1.9; }
    .world-clock .wc-title { font-weight: 700; letter-spacing: 0.08em; }
    .world-clock .wc-row { display: flex; justify-content: space-between; gap: 12px; }
    .world-clock .wc-row b { color: var(--text-main); font-variant-numeric: tabular-nums; font-weight: 650; }
    body.focus-mode .edge-card, body.focus-mode .hero h1, body.focus-mode .hero .desc,
    body.focus-mode .hero-eyebrow, body.focus-mode .hero-meta, body.focus-mode .hero-stats,
    body.focus-mode .hero-side { display: none !important; }
    body.focus-mode .hero { grid-template-columns: 1fr; margin-bottom: 14px; }
    .card.kbd-focus { outline: 2px solid var(--star-active); outline-offset: 3px; }
    .note-pop {
      position: fixed; right: 22px; bottom: 22px; z-index: 1250; width: min(340px, calc(100vw - 32px));
      border-radius: 18px; background: var(--glass-strong); border: 1px solid var(--card-border);
      box-shadow: 0 28px 64px rgba(0,0,0,0.3); padding: 14px; display: none;
    }
    .note-pop.open { display: block; }
    .note-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .note-head .note-title { font-size: 14px; font-weight: 700; color: var(--text-main); }
    .note-pop textarea {
      width: 100%; box-sizing: border-box; height: 150px; resize: vertical; border-radius: 12px;
      border: 1px solid var(--line-soft); background: var(--card-bg); color: var(--text-main);
      font: inherit; font-size: 14px; line-height: 1.7; padding: 10px 12px; outline: none;
    }
    .note-pop textarea:focus { border-color: var(--star-active); }
    .note-foot { display: flex; justify-content: space-between; margin-top: 8px; font-size: 11.5px; color: var(--text-sub); }
    @media (max-width: 1079px) {
      .world-clock { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; }
      .world-clock .wc-row { gap: 6px; }
    }
    @media (prefers-reduced-motion: reduce) { .quick-chip { transition: none; } }
"""
anchor = '    @media (prefers-reduced-motion: reduce) { .intro-overlay { display: none; } }'
assert anchor in s and "大师轮：命令面板" not in s
s = s.replace(anchor, css + "\n" + anchor, 1)

# ---------- 2. DICT rows (insert at top so compounds win) ----------
rows = [
 ["命令面板","Command palette","コマンドパレット","명령 팔레트","Palette de commandes","Befehlspalette","Paleta de comandos","Palette comandi","Paleta de comandos","Палитра команд","Commandopalet","Paleta poleceń","Kommandopalett"],
 ["常用直达","Quick access","クイックアクセス","빠른 실행","Accès rapide","Schnellzugriff","Acceso rápido","Accesso rapido","Acesso rápido","Быстрый доступ","Snelle toegang","Szybki dostęp","Snabbåtkomst"],
 ["专注模式","Focus mode","集中モード","집중 모드","Mode concentration","Fokusmodus","Modo enfoque","Modalità focus","Modo foco","Режим фокуса","Focusmodus","Tryb skupienia","Fokusläge"],
 ["便签","Notes","メモ","메모","Notes","Notizen","Notas","Note","Notas","Заметки","Notities","Notatki","Anteckningar"],
 ["分享图","Share image","シェア画像","공유 이미지","Image de partage","Teilen-Bild","Imagen para compartir","Immagine condivisione","Imagem de partilha","Картинка для шаринга","Deelafbeelding","Obraz do udostępnienia","Delningsbild"],
 ["世界时钟","World clock","世界時計","세계 시계","Horloge mondiale","Weltuhr","Reloj mundial","Orologio mondiale","Relógio mundial","Мировые часы","Wereldklok","Zegar światowy","Världsklocka"],
 ["东京","Tokyo","東京","도쿄","Tokyo","Tokio","Tokio","Tokyo","Tóquio","Токио","Tokio","Tokio","Tokyo"],
 ["法兰克福","Frankfurt","フランクフルト","프랑크푸르트","Francfort","Frankfurt","Fráncfort","Francoforte","Frankfurt","Франкфурт","Frankfurt","Frankfurt","Frankfurt"],
 ["美西","US West","米国西部","미국 서부","Ouest américain","US-West","Oeste de EE. UU.","Ovest USA","Oeste dos EUA","Запад США","Westkust USA","Zachodnie USA","USA:s västkust"],
 ["切换分类","Switch category","カテゴリ切替","카테고리 전환","Changer de catégorie","Kategorie wechseln","Cambiar categoría","Cambia categoria","Mudar categoria","Сменить категорию","Categorie wisselen","Zmień kategorię","Byt kategori"],
 ["切换皮肤","Switch theme","テーマ切替","테마 전환","Changer de thème","Design wechseln","Cambiar tema","Cambia tema","Mudar tema","Сменить тему","Thema wisselen","Zmień motyw","Byt tema"],
 ["切换语言","Switch language","言語切替","언어 전환","Changer de langue","Sprache wechseln","Cambiar idioma","Cambia lingua","Mudar idioma","Сменить язык","Taal wisselen","Zmień język","Byt språk"],
 ["打开小工具","Open tools","ツールを開く","도구 열기","Ouvrir les outils","Werkzeuge öffnen","Abrir herramientas","Apri strumenti","Abrir ferramentas","Открыть инструменты","Tools openen","Otwórz narzędzia","Öppna verktyg"],
 ["打开控制台","Open console","コンソールを開く","콘솔 열기","Ouvrir la console","Konsole öffnen","Abrir consola","Apri console","Abrir console","Открыть консоль","Console openen","Otwórz konsolę","Öppna konsolen"],
 ["回到顶部","Back to top","トップへ戻る","맨 위로","Retour en haut","Nach oben","Volver arriba","Torna su","Voltar ao topo","Наверх","Naar boven","Wróć na górę","Till toppen"],
 ["随机逛逛","Random site","ランダムサイト","랜덤 사이트","Site aléatoire","Zufällige Seite","Sitio aleatorio","Sito casuale","Site aleatório","Случайный сайт","Willekeurige site","Losowa strona","Slumpmässig sida"],
 ["今日星运","Today's fortune","今日の運勢","오늘의 운세","Horoscope du jour","Tageshoroskop","Fortuna de hoy","Fortuna di oggi","Fortuna de hoje","Гороскоп на сегодня","Daghoroscoop","Horoskop na dziś","Dagens horoskop"],
 ["输入命令、站点、皮肤…","Type a command, site, theme…","コマンド・サイト・テーマを入力…","명령·사이트·테마 입력…","Commande, site, thème…","Befehl, Seite, Design…","Comando, sitio, tema…","Comando, sito, tema…","Comando, site, tema…","Команда, сайт, тема…","Commando, site, thema…","Polecenie, strona, motyw…","Kommando, sajt, tema…"],
 ["已自动保存","Auto-saved","自動保存済み","자동 저장됨","Enregistré automatiquement","Automatisch gespeichert","Guardado automáticamente","Salvato automaticamente","Guardado automaticamente","Автосохранено","Automatisch opgeslagen","Zapisano automatycznie","Autosparat"],
 ["字数","Characters","文字数","글자 수","Caractères","Zeichen","Caracteres","Caratteri","Caracteres","Символов","Tekens","Znaków","Tecken"],
 ["没有匹配的结果","No matches","一致する結果がありません","일치하는 결과 없음","Aucun résultat","Keine Treffer","Sin resultados","Nessun risultato","Sem resultados","Нет совпадений","Geen resultaten","Brak wyników","Inga träffar"],
]
for r in rows:
    assert len(r) == 13, r
dict_anchor = "    var DICT = [\n"
assert dict_anchor in s
insert = "".join("      " + json.dumps(r, ensure_ascii=False) + ",\n" for r in rows)
s = s.replace(dict_anchor, dict_anchor + insert, 1)

# ---------- 3. JS (appended before last </body>, inside template literal:
#    no backticks, no ${, no backslashes) ----------
js = r"""
<script>
(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function loadJSON(key, fb) { try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fb : v; } catch (e) { return fb; } }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  // ---------- 站点数据（/api/state，DOM 兜底） ----------
  var sitesCache = null;
  function domSites() {
    return $all("a.card[href]").map(function (a) {
      var t = $(".card-title", a), d = $(".card-domain", a), c = $(".card-cat", a);
      return { title: t ? t.textContent.trim() : a.href, url: a.href, domain: d ? d.textContent.trim() : "", category: c ? c.textContent.trim() : "" };
    });
  }
  function loadSites(cb) {
    if (sitesCache) return cb(sitesCache);
    fetch("/api/state").then(function (r) { return r.json(); }).then(function (d) {
      var links = (d && d.config && d.config.links) || [];
      if (links.length) {
        sitesCache = links.map(function (l) {
          var domain = ""; try { domain = new URL(l.url).hostname; } catch (e) {}
          return { title: l.title, url: l.url, domain: domain, category: l.category || "" };
        });
      } else sitesCache = domSites();
      cb(sitesCache);
    }).catch(function () { sitesCache = domSites(); cb(sitesCache); });
  }

  // ---------- 侧边栏按钮 ----------
  var sc = $(".sort-controls");
  function sideBtn(text, id) {
    var b = document.createElement("button");
    b.className = "mini-btn"; b.type = "button"; b.textContent = text;
    if (id) b.id = id;
    if (sc) sc.appendChild(b);
    return b;
  }
  var focusBtn = sideBtn("🎯 专注模式", "focusBtn");
  var noteBtn = sideBtn("📝 便签", "noteBtn");
  var shareBtn = sideBtn("🖼 分享图", "shareBtn");

  // ---------- 4. 专注模式 ----------
  function setFocus(on) {
    document.body.classList.toggle("focus-mode", on);
    focusBtn.classList.toggle("active", on);
    try { localStorage.setItem("sky_glob_focus", on ? "1" : "0"); } catch (e) {}
  }
  if (localStorage.getItem("sky_glob_focus") === "1") setFocus(true);
  focusBtn.addEventListener("click", function () { setFocus(!document.body.classList.contains("focus-mode")); });

  // ---------- 3. 世界时钟 ----------
  var fx = document.getElementById("fxLine");
  if (fx && fx.parentNode) {
    var wc = document.createElement("div");
    wc.className = "world-clock";
    wc.innerHTML = '<div class="wc-title">🕐 世界时钟</div>' +
      '<div class="wc-row"><span>东京</span><b data-tz="Asia/Tokyo">--:--</b></div>' +
      '<div class="wc-row"><span>法兰克福</span><b data-tz="Europe/Berlin">--:--</b></div>' +
      '<div class="wc-row"><span>美西</span><b data-tz="America/Los_Angeles">--:--</b></div>';
    fx.parentNode.insertBefore(wc, fx.nextSibling);
    var tickClock = function () {
      $all("b[data-tz]", wc).forEach(function (el) {
        try {
          el.textContent = new Intl.DateTimeFormat("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: el.getAttribute("data-tz") }).format(new Date());
        } catch (e) {}
      });
    };
    tickClock();
    setInterval(tickClock, 30000);
  }

  // ---------- 2. 常用直达 ----------
  function buildQuick(sites) {
    var stats = $(".hero-stats");
    if (!stats || !sites.length) return;
    var old = $(".quick-row"); if (old) old.remove();
    var clicks = loadJSON("sky_glob_clicks", {});
    var stars = loadJSON("sky_glob_stars", []);
    var ranked = sites.map(function (site, i) {
      return { site: site, i: i, score: (clicks[site.url] || 0) * 10 + (stars.indexOf(site.url) >= 0 ? 1 : 0) };
    }).sort(function (a, b) { return b.score - a.score || a.i - b.i; }).slice(0, 6);
    var row = document.createElement("div");
    row.className = "quick-row";
    row.innerHTML = '<span class="quick-title">⚡ 常用直达</span>' + ranked.map(function (r) {
      return '<a class="quick-chip" href="' + esc(r.site.url) + '" target="_blank" rel="noopener">' +
        (r.site.domain ? '<img alt="" loading="lazy" src="https://icons.duckduckgo.com/ip3/' + esc(r.site.domain) + '.ico" onerror="this.remove()" />' : "") +
        esc(r.site.title) + "</a>";
    }).join("");
    stats.parentNode.insertBefore(row, stats.nextSibling);
  }
  loadSites(buildQuick);
  window.addEventListener("focus", function () { if (sitesCache) buildQuick(sitesCache); });

  // ---------- 6. 便签 ----------
  var notePop = document.createElement("div");
  notePop.className = "note-pop";
  notePop.innerHTML = '<div class="note-head"><span class="note-title">📝 便签</span>' +
    '<button class="mini-btn" type="button" id="noteCloseBtn">关闭 ✕</button></div>' +
    '<textarea id="noteArea" placeholder="随手记点什么…"></textarea>' +
    '<div class="note-foot"><span>已自动保存</span><span>字数 <span id="noteCount">0</span></span></div>';
  document.body.appendChild(notePop);
  var noteArea = $("#noteArea", notePop), noteCount = $("#noteCount", notePop);
  noteArea.value = localStorage.getItem("sky_glob_note") || "";
  var syncCount = function () { noteCount.textContent = noteArea.value.length; };
  syncCount();
  noteArea.addEventListener("input", function () {
    try { localStorage.setItem("sky_glob_note", noteArea.value); } catch (e) {}
    syncCount();
  });
  function toggleNote(force) {
    var open = typeof force === "boolean" ? force : !notePop.classList.contains("open");
    notePop.classList.toggle("open", open);
    if (open) noteArea.focus();
  }
  noteBtn.addEventListener("click", function () { toggleNote(); });
  $("#noteCloseBtn", notePop).addEventListener("click", function () { toggleNote(false); });

  // ---------- 7. 分享图 ----------
  function drawShare() {
    var W = 1200, H = 630;
    var cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    var g = cv.getContext("2d");
    var bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#070512"); bg.addColorStop(0.55, "#12204a"); bg.addColorStop(1, "#0b3b4a");
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    var i, x, y;
    for (i = 0; i < 160; i++) {
      x = Math.random() * W; y = Math.random() * H;
      g.globalAlpha = 0.25 + Math.random() * 0.75;
      g.fillStyle = Math.random() < 0.25 ? "#fcd34d" : "#ffffff";
      g.beginPath(); g.arc(x, y, Math.random() * 1.8 + 0.4, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
    // 轨道星球
    var px = 985, py = 168, pr = 74;
    var pg = g.createRadialGradient(px - 26, py - 28, 8, px, py, pr);
    pg.addColorStop(0, "#fff8e6"); pg.addColorStop(0.4, "#f59e0b"); pg.addColorStop(1, "#7c4a03");
    g.fillStyle = pg; g.beginPath(); g.arc(px, py, pr, 0, 7); g.fill();
    g.save(); g.translate(px, py); g.rotate(-0.32); g.scale(1, 0.34);
    g.strokeStyle = "rgba(252,211,77,0.85)"; g.lineWidth = 5;
    g.beginPath(); g.arc(0, 0, pr + 34, 0, 7); g.stroke();
    g.strokeStyle = "rgba(125,211,252,0.5)"; g.lineWidth = 2.5;
    g.beginPath(); g.arc(0, 0, pr + 52, 0, 7); g.stroke();
    g.restore();
    // 品牌小字
    g.fillStyle = "rgba(255,255,255,0.75)";
    g.font = "600 25px system-ui, sans-serif";
    g.fillText("S K Y   G L O B   ·   E D G E   H U B", 84, 118);
    // ONE P✦GE
    g.textBaseline = "alphabetic";
    g.font = "900 138px 'Avenir Next', 'Segoe UI', system-ui, sans-serif";
    g.lineWidth = 2.5; g.strokeStyle = "rgba(168,195,232,0.9)";
    g.strokeText("ONE", 80, 320);
    var oneW = g.measureText("ONE ").width;
    var tg = g.createLinearGradient(80 + oneW, 0, 1080, 0);
    tg.addColorStop(0, "#ffffff"); tg.addColorStop(0.5, "#7dd3fc"); tg.addColorStop(1, "#f59e0b");
    g.fillStyle = tg;
    g.fillText("P✦GE", 80 + oneW, 320);
    // 口号
    g.fillStyle = "rgba(255,255,255,0.92)";
    g.font = "italic 600 44px Georgia, 'Noto Serif SC', serif";
    g.fillText("把常用的互联网，收进一页。", 84, 412);
    g.strokeStyle = "rgba(245,158,11,0.9)"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(84, 446); g.lineTo(300, 446); g.stroke();
    // 数据与域名
    var nSites = sitesCache ? sitesCache.length : 40;
    g.fillStyle = "rgba(255,255,255,0.78)";
    g.font = "500 30px system-ui, sans-serif";
    g.fillText(nSites + " 精选站点 · 5 分类 · 11 套皮肤 · 13 种语言", 84, 512);
    g.fillStyle = "#fcd34d";
    g.font = "700 34px ui-monospace, Menlo, monospace";
    g.fillText("sts.loc.cc", 84, 572);
    cv.toBlob(function (blob) {
      if (!blob) return;
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "sky-glob-share.png";
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    }, "image/png");
  }
  shareBtn.addEventListener("click", function () { loadSites(drawShare); });

  // ---------- 1. 命令面板 ----------
  var mask = document.createElement("div");
  mask.className = "cmdk-mask";
  mask.innerHTML = '<div class="cmdk" role="dialog" aria-label="命令面板">' +
    '<div class="cmdk-head"><span class="cmdk-badge">✦ 命令面板</span>' +
    '<input class="cmdk-input" type="text" placeholder="输入命令、站点、皮肤…" autocomplete="off" /></div>' +
    '<div class="cmdk-list"></div>' +
    '<div class="cmdk-foot">↑↓ 选择 · Enter 执行 · Esc 关闭</div></div>';
  document.body.appendChild(mask);
  var cmdkInput = $(".cmdk-input", mask), cmdkList = $(".cmdk-list", mask);
  var cmdkItems = [], cmdkSel = 0, cmdkOpen = false;

  function clickByText(mark) {
    var btn = $all(".sort-controls .mini-btn").filter(function (b) { return b.textContent.indexOf(mark) >= 0; })[0];
    if (btn) btn.click();
  }
  function buildItems(sites) {
    var items = [];
    var actions = [
      ["🧰", "打开小工具", "", function () { var b = document.getElementById("toolsBtn"); if (b) b.click(); }],
      ["🎲", "随机逛逛", "", function () { clickByText("🎲"); }],
      ["🔮", "今日星运", "", function () { clickByText("🔮"); }],
      ["🎯", "专注模式", "", function () { focusBtn.click(); }],
      ["📝", "便签", "", function () { toggleNote(true); }],
      ["🖼", "分享图", "", function () { loadSites(drawShare); }],
      ["🕹", "打开控制台", "", function () { var b = document.getElementById("adminBtn"); if (b) b.click(); }],
      ["⬆", "回到顶部", "", function () { window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); }]
    ];
    actions.forEach(function (a) { items.push({ kind: a[0], label: a[1], hint: a[2], run: a[3] }); });
    $all("#categoryTabs .tab").forEach(function (tab) {
      var name = tab.textContent.replace(/[0-9]+$/, "").trim();
      items.push({ kind: "🗂", label: "切换分类：" + name, hint: "", run: function () { tab.click(); } });
    });
    $all("#themeMenu .theme-option").forEach(function (opt) {
      var name = opt.textContent.replace("✓", "").trim();
      items.push({ kind: "🎨", label: "切换皮肤：" + name, hint: "", run: function () { opt.click(); } });
    });
    var sel = document.getElementById("langSelect");
    if (sel) $all("option", sel).forEach(function (op) {
      items.push({ kind: "🌍", label: "切换语言：" + op.textContent, hint: "", run: function () {
        sel.value = op.value;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      } });
    });
    sites.forEach(function (site) {
      items.push({ kind: "🌐", label: site.title, hint: (site.domain || "") + (site.category ? " · " + site.category : ""),
        run: function () { window.open(site.url, "_blank", "noopener"); } });
    });
    return items;
  }
  function fuzzy(q, text) {
    var i = 0;
    for (var j = 0; j < text.length && i < q.length; j++) if (text[j] === q[i]) i++;
    return i === q.length;
  }
  function renderCmdk() {
    var q = cmdkInput.value.trim().toLowerCase();
    var shown = cmdkItems.filter(function (it) {
      if (!q) return true;
      var hay = (it.label + " " + it.hint).toLowerCase();
      return hay.indexOf(q) >= 0 || fuzzy(q, hay.replace(/[^a-z0-9]/g, ""));
    }).slice(0, 40);
    if (cmdkSel >= shown.length) cmdkSel = Math.max(0, shown.length - 1);
    cmdkList.innerHTML = shown.length ? shown.map(function (it, i) {
      return '<button type="button" class="cmdk-item' + (i === cmdkSel ? " sel" : "") + '" data-i="' + i + '">' +
        '<span class="cmdk-kind">' + it.kind + '</span><span class="cmdk-label">' + esc(it.label) + "</span>" +
        (it.hint ? '<span class="cmdk-hint">' + esc(it.hint) + "</span>" : "") + "</button>";
    }).join("") : '<div class="cmdk-empty">没有匹配的结果</div>';
    $all(".cmdk-item", cmdkList).forEach(function (el) {
      el.addEventListener("click", function () { runCmdk(shown[Number(el.getAttribute("data-i"))]); });
      el.addEventListener("mousemove", function () {
        var i = Number(el.getAttribute("data-i"));
        if (i !== cmdkSel) { cmdkSel = i; renderCmdk(); }
      });
    });
    var selEl = $(".cmdk-item.sel", cmdkList);
    if (selEl) selEl.scrollIntoView({ block: "nearest" });
    return shown;
  }
  var cmdkShown = [];
  function runCmdk(item) {
    if (!item) return;
    closeCmdk();
    setTimeout(function () { item.run(); }, 30);
  }
  function openCmdk() {
    loadSites(function (sites) {
      cmdkItems = buildItems(sites);
      cmdkOpen = true; cmdkSel = 0; cmdkInput.value = "";
      mask.classList.add("open");
      cmdkShown = renderCmdk();
      cmdkInput.focus();
    });
  }
  function closeCmdk() { cmdkOpen = false; mask.classList.remove("open"); }
  mask.addEventListener("click", function (e) { if (e.target === mask) closeCmdk(); });
  cmdkInput.addEventListener("input", function () { cmdkSel = 0; cmdkShown = renderCmdk(); });
  cmdkInput.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); cmdkSel = Math.min(cmdkSel + 1, cmdkShown.length - 1); cmdkShown = renderCmdk(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); cmdkSel = Math.max(cmdkSel - 1, 0); cmdkShown = renderCmdk(); }
    else if (e.key === "Enter") { e.preventDefault(); runCmdk(cmdkShown[cmdkSel]); }
    else if (e.key === "Escape") { e.preventDefault(); closeCmdk(); }
  });
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault(); e.stopPropagation();
      if (cmdkOpen) closeCmdk(); else openCmdk();
    }
  }, true);

  // ---------- 5. 键盘导航 j/k ----------
  var kbdIdx = -1;
  function visibleCards() {
    return $all("a.card[href]").filter(function (a) { return a.offsetParent !== null; });
  }
  document.addEventListener("keydown", function (e) {
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || cmdkOpen) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var cards = visibleCards();
    if (!cards.length) return;
    if (e.key === "j" || e.key === "k") {
      e.preventDefault();
      kbdIdx = e.key === "j" ? Math.min(kbdIdx + 1, cards.length - 1) : Math.max(kbdIdx - 1, 0);
      cards.forEach(function (c, i) { c.classList.toggle("kbd-focus", i === kbdIdx); });
      cards[kbdIdx].scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" });
    } else if (e.key === "Enter" && kbdIdx >= 0 && cards[kbdIdx]) {
      e.preventDefault();
      window.open(cards[kbdIdx].href, "_blank", "noopener");
    } else if (e.key === "Escape" && kbdIdx >= 0) {
      kbdIdx = -1;
      cards.forEach(function (c) { c.classList.remove("kbd-focus"); });
    }
  });
})();
</script>
"""
assert "`" not in js and "${" not in js and "\\" not in js
idx = s.rfind("</body>")
assert idx > 0
s = s[:idx] + js + s[idx:]

open(P, "w", encoding="utf-8").write(s)
open("workspace/sky-glob-portal/code.js", "w", encoding="utf-8").write(s)
print("master7 patch ok, bytes", len(s))
