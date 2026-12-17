#!/usr/bin/env python3
# 大师轮二：移动底栏 / 回顶 / 置顶 / 番茄钟 / 搜索建议 / 夜间自动 / 分享
p = 'workspace/your_files/code.js'
s = open(p, encoding='utf-8').read()
assert 'master7b' not in s

css = r'''
    /* ===== master7b：底栏/回顶/置顶/番茄钟/搜索建议 ===== */
    .search-box { position: relative; }
    .suggest-pop {
      position: absolute; left: 0; right: 0; top: calc(100% + 8px); z-index: 1300;
      background: var(--glass-strong); border: 1px solid var(--card-border); border-radius: 16px;
      box-shadow: 0 24px 56px rgba(0,0,0,0.28); padding: 6px; display: none;
      -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px);
      max-height: min(380px, 60vh); overflow-y: auto;
    }
    .suggest-pop.open { display: block; }
    .suggest-head { font-size: 11px; font-weight: 800; letter-spacing: 0.1em; color: var(--text-muted);
      padding: 8px 10px 4px; }
    .suggest-item {
      display: flex; align-items: center; gap: 10px; width: 100%; box-sizing: border-box;
      min-height: 42px; padding: 8px 10px; border: none; border-radius: 10px; background: transparent;
      color: var(--text-main); font-size: 14px; text-align: left; cursor: pointer;
    }
    .suggest-item .sg-kind { flex: none; width: 20px; text-align: center; }
    .suggest-item .sg-label { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .suggest-item .sg-hint { flex: none; font-size: 12px; color: var(--text-muted);
      max-width: 42%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .suggest-item.sel, .suggest-item:hover { background: var(--tag-bg); }
    .pin-btn {
      border: 1px solid var(--line-soft); background: var(--glass-strong); color: var(--text-muted);
      font-size: 12px; line-height: 1; padding: 5px 7px; border-radius: 999px; cursor: pointer;
      transition: transform .2s ease, color .2s ease, border-color .2s ease; filter: grayscale(1); opacity: 0.75;
    }
    .pin-btn:hover { transform: scale(1.15) rotate(-8deg); opacity: 1; }
    .pin-btn.active { filter: none; opacity: 1; border-color: var(--star-active);
      background: rgba(245,158,11,0.16); box-shadow: 0 0 0 1px var(--star-active) inset; }
    .quick-chip .pin-mark { font-size: 11px; margin-right: -2px; }
    .quick-chip.pinned { border-color: var(--star-active); }
    .back-top {
      position: fixed; right: 22px; bottom: 22px; z-index: 1240;
      width: 46px; height: 46px; border-radius: 50%; cursor: pointer;
      border: 1px solid var(--card-border); background: var(--glass-strong); color: var(--text-main);
      font-size: 18px; box-shadow: var(--shadow-card);
      -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
      opacity: 0; pointer-events: none; transform: translateY(10px);
      transition: opacity .25s ease, transform .25s ease;
    }
    .back-top.show { opacity: 1; pointer-events: auto; transform: none; }
    .back-top:hover { border-color: var(--star-active); color: var(--star-active); }
    .mobile-nav { display: none; }
    .pomo-pop {
      position: fixed; right: 22px; bottom: 22px; z-index: 1260; width: min(300px, calc(100vw - 32px));
      border-radius: 20px; background: var(--glass-strong); border: 1px solid var(--card-border);
      box-shadow: 0 28px 64px rgba(0,0,0,0.3); padding: 16px; display: none; text-align: center;
      -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px);
    }
    .pomo-pop.open { display: block; }
    .pomo-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
    .pomo-title { font-size: 14px; font-weight: 800; color: var(--text-main); }
    .pomo-mode { font-size: 12px; font-weight: 700; color: var(--tag-text);
      background: var(--tag-bg); border: 1px solid var(--tag-border); border-radius: 999px; padding: 3px 10px; }
    .pomo-time { font-size: 52px; font-weight: 850; line-height: 1.1; color: var(--text-main);
      font-variant-numeric: tabular-nums; letter-spacing: 0.02em;
      background: linear-gradient(115deg, var(--title-grad-1), var(--title-grad-2) 60%, var(--star-active));
      -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
    .pomo-bar { height: 8px; border-radius: 999px; background: var(--tag-bg); overflow: hidden; margin: 10px 0 14px; }
    .pomo-bar i { display: block; height: 100%; width: 0%; border-radius: 999px;
      background: linear-gradient(90deg, var(--btn-grad-start), var(--star-active)); transition: width .3s linear; }
    .pomo-btns { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
    .pomo-btns .mini-btn { min-height: 40px; padding: 8px 16px; font-size: 13px; font-weight: 700; }
    .pomo-btns .pomo-main { background: linear-gradient(135deg, var(--btn-grad-start), var(--btn-grad-end));
      color: var(--btn-text); border-color: transparent; }
    @media (max-width: 780px) {
      body { padding-bottom: calc(92px + env(safe-area-inset-bottom)); }
      .mobile-nav {
        display: flex; position: fixed; left: 10px; right: 10px; z-index: 1270;
        bottom: calc(10px + env(safe-area-inset-bottom));
        background: var(--glass-strong); border: 1px solid var(--card-border); border-radius: 20px;
        box-shadow: 0 18px 44px rgba(0,0,0,0.28); padding: 6px;
        -webkit-backdrop-filter: blur(18px); backdrop-filter: blur(18px);
      }
      .mobile-nav button {
        flex: 1; min-height: 52px; border: none; background: transparent; cursor: pointer;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
        color: var(--text-sub); font-size: 11px; font-weight: 700; border-radius: 14px;
        -webkit-tap-highlight-color: transparent;
      }
      .mobile-nav button .mn-icon { font-size: 19px; line-height: 1; }
      .mobile-nav button:active, .mobile-nav button.active { background: var(--tag-bg); color: var(--text-main); }
      .back-top { right: 14px; bottom: calc(88px + env(safe-area-inset-bottom)); width: 44px; height: 44px; }
      .pomo-pop { right: 12px; left: 12px; width: auto; bottom: calc(88px + env(safe-area-inset-bottom)); }
      .note-pop { bottom: calc(88px + env(safe-area-inset-bottom)); }
      .pin-btn { min-width: 40px; min-height: 40px; font-size: 14px; }
      .suggest-item { min-height: 46px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .back-top, .pin-btn, .pomo-bar i { transition: none; }
    }
'''

anchor = '    @media (prefers-reduced-motion: reduce) { .intro-overlay { display: none; } }'
assert anchor in s
s = s.replace(anchor, css + '\n' + anchor, 1)

# DICT 新标签（插头部，长词在前避免子串误伤）
dict_rows = '''      ["取消置顶", "Unpin", "ピン留め解除", "고정 해제", "Désépingler", "Lösen", "Desfijar", "Sblocca", "Desafixar", "Открепить", "Losmaken", "Odepnij", "Lossa"],
      ["置顶站点", "Pin site", "サイトをピン留め", "사이트 고정", "Épingler le site", "Seite anheften", "Fijar sitio", "Fissa sito", "Fixar site", "Закрепить сайт", "Site vastzetten", "Przypnij stronę", "Fäst webbplats"],
      ["分享本站", "Share this site", "このサイトを共有", "이 사이트 공유", "Partager ce site", "Diese Seite teilen", "Compartir este sitio", "Condividi questo sito", "Partilhar este site", "Поделиться сайтом", "Deel deze site", "Udostępnij tę stronę", "Dela denna sida"],
      ["已复制链接", "Link copied", "リンクをコピーしました", "링크 복사됨", "Lien copié", "Link kopiert", "Enlace copiado", "Link copiato", "Link copiado", "Ссылка скопирована", "Link gekopieerd", "Skopiowano link", "Länk kopierad"],
      ["夜间自动", "Night auto", "夜間自動", "야간 자동", "Nuit auto", "Nacht-Automatik", "Noche automática", "Notte automatica", "Noite automática", "Ночной авто", "Nacht automatisch", "Tryb nocny auto", "Natt auto"],
      ["番茄钟", "Pomodoro", "ポモドーロ", "포모도로", "Pomodoro", "Pomodoro", "Pomodoro", "Pomodoro", "Pomodoro", "Помодоро", "Pomodoro", "Pomodoro", "Pomodoro"],
      ["工具箱", "Toolbox", "ツールボックス", "도구상자", "Boîte à outils", "Werkzeugkasten", "Caja de herramientas", "Cassetta degli attrezzi", "Caixa de ferramentas", "Инструменты", "Gereedschapskist", "Skrzynka narzędzi", "Verktygslåda"],
      ["搜索历史", "Search history", "検索履歴", "검색 기록", "Historique de recherche", "Suchverlauf", "Historial de búsqueda", "Cronologia ricerche", "Histórico de pesquisa", "История поиска", "Zoekgeschiedenis", "Historia wyszukiwania", "Sökhistorik"],
      ["热门站点", "Popular sites", "人気サイト", "인기 사이트", "Sites populaires", "Beliebte Seiten", "Sitios populares", "Siti popolari", "Sites populares", "Популярные сайты", "Populaire sites", "Popularne strony", "Populära webbplatser"],
      ["匹配站点", "Matching sites", "一致するサイト", "일치하는 사이트", "Sites correspondants", "Passende Seiten", "Sitios coincidentes", "Siti corrispondenti", "Sites correspondentes", "Подходящие сайты", "Overeenkomende sites", "Pasujące strony", "Matchande webbplatser"],
      ["开始专注", "Start focus", "集中開始", "집중 시작", "Commencer", "Fokus starten", "Empezar a concentrarse", "Inizia a concentrarti", "Começar a focar", "Начать фокус", "Start focus", "Rozpocznij skupienie", "Starta fokus"],
      ["休息一下", "Take a break", "休憩", "휴식", "Pause", "Pause machen", "Descansar", "Pausa", "Descansar", "Отдохнуть", "Pauze nemen", "Zrób przerwę", "Ta en paus"],
      ["专注时间到", "Focus time is up", "集中時間終了", "집중 시간 종료", "Temps de concentration terminé", "Fokuszeit vorbei", "Tiempo de concentración terminado", "Tempo di concentrazione finito", "Tempo de foco terminado", "Время фокуса вышло", "Focustijd voorbij", "Koniec czasu skupienia", "Fokustiden är slut"],
      ["休息结束", "Break is over", "休憩終了", "휴식 종료", "Pause terminée", "Pause vorbei", "Descanso terminado", "Pausa finita", "Descanso terminado", "Перерыв окончен", "Pauze voorbij", "Koniec przerwy", "Pausen är slut"],
      ["回顶部", "Top", "トップ", "맨 위", "Haut", "Nach oben", "Arriba", "Su", "Topo", "Наверх", "Top", "Góra", "Top"],
'''
assert s.count('var DICT = [') == 1
s = s.replace('    var DICT = [\n', '    var DICT = [\n' + dict_rows, 1)

js = r'''
<script>
(function () {
  // ===== master7b：底栏/回顶/置顶/番茄钟/搜索建议/夜间自动/分享 =====
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function loadJSON(key, fb) { try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fb : v; } catch (e) { return fb; } }
  function saveJSON(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) {} }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function normUrl(u) { try { return new URL(u, location.href).href; } catch (e) { return u; } }
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "fun-toast"; document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 3200);
  }
  function smoothTop() { window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); }

  // 站点数据（与命令面板各自缓存，互不干扰）
  var sitesCache = null, sitesWaiters = [];
  function loadSites(cb) {
    if (sitesCache) return cb(sitesCache);
    sitesWaiters.push(cb);
    if (sitesWaiters.length > 1) return;
    fetch("/api/state").then(function (r) { return r.json(); }).then(function (d) {
      var links = (d && d.config && d.config.links) || [];
      sitesCache = links.map(function (l) {
        var domain = ""; try { domain = new URL(l.url).hostname; } catch (e) {}
        return { title: l.title, url: l.url, domain: domain, category: l.category || "" };
      });
      if (!sitesCache.length) sitesCache = domSites();
      sitesWaiters.splice(0).forEach(function (f) { f(sitesCache); });
    }).catch(function () {
      sitesCache = domSites();
      sitesWaiters.splice(0).forEach(function (f) { f(sitesCache); });
    });
  }
  function domSites() {
    return $all("a.card[href]").map(function (a) {
      var t = $(".card-title", a), d = $(".card-domain", a), c = $(".card-cat", a);
      return { title: t ? t.textContent.trim() : a.href, url: a.href, domain: d ? d.textContent.trim() : "", category: c ? c.textContent.trim() : "" };
    });
  }

  // ---------- 3. 站点置顶（Dock 最前） ----------
  function getPins() { var p = loadJSON("sky_glob_pins", []); return Array.isArray(p) ? p.slice(0, 6) : []; }
  function renderDock() {
    var row = $(".quick-row");
    if (!row || !sitesCache || !sitesCache.length) return;
    var pins = getPins().map(normUrl);
    var clicks = loadJSON("sky_glob_clicks", {});
    var stars = loadJSON("sky_glob_stars", []).map(normUrl);
    var byUrl = {};
    sitesCache.forEach(function (site) { byUrl[normUrl(site.url)] = site; });
    var pinned = pins.map(function (u) { return byUrl[u]; }).filter(Boolean);
    var rest = sitesCache.filter(function (site) { return pins.indexOf(normUrl(site.url)) < 0; })
      .map(function (site, i) {
        return { site: site, i: i, score: (clicks[site.url] || 0) * 10 + (stars.indexOf(normUrl(site.url)) >= 0 ? 1 : 0) };
      }).sort(function (a, b) { return b.score - a.score || a.i - b.i; })
      .slice(0, Math.max(0, 6 - pinned.length)).map(function (r) { return r.site; });
    var finalList = pinned.concat(rest).slice(0, 6);
    var sig = finalList.map(function (site) { return normUrl(site.url); }).join("|") + "#" + pins.join("|");
    if (row.getAttribute("data-master7b") === sig) return;
    row.setAttribute("data-master7b", sig);
    row.innerHTML = '<span class="quick-title">⚡ 常用直达</span>' + finalList.map(function (site) {
      var isPin = pins.indexOf(normUrl(site.url)) >= 0;
      return '<a class="quick-chip' + (isPin ? " pinned" : "") + '" href="' + esc(site.url) + '" target="_blank" rel="noopener">' +
        (isPin ? '<span class="pin-mark">📌</span>' : "") +
        (site.domain ? '<img alt="" loading="lazy" src="https://icons.duckduckgo.com/ip3/' + esc(site.domain) + '.ico" onerror="this.remove()" />' : "") +
        esc(site.title) + "</a>";
    }).join("");
  }
  function syncPinButtons() {
    var pins = getPins().map(normUrl);
    $all(".pin-btn").forEach(function (b) {
      var on = pins.indexOf(normUrl(b.getAttribute("data-url"))) >= 0;
      b.classList.toggle("active", on);
      b.title = on ? "取消置顶" : "置顶站点";
      b.setAttribute("aria-label", b.title);
    });
  }
  function injectPinButtons() {
    $all("a.card[href]").forEach(function (a) {
      var right = $(".card-top-right", a);
      if (!right || $(".pin-btn", right)) return;
      var b = document.createElement("button");
      b.className = "pin-btn"; b.type = "button"; b.textContent = "📌";
      b.setAttribute("data-url", a.href);
      var star = $(".star-btn", right);
      if (star) right.insertBefore(b, star); else right.appendChild(b);
    });
    syncPinButtons();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".pin-btn") : null;
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var url = normUrl(b.getAttribute("data-url"));
    var pins = getPins().map(normUrl);
    var idx = pins.indexOf(url);
    if (idx >= 0) { pins.splice(idx, 1); toast("📌 已取消置顶"); }
    else {
      if (pins.length >= 6) { toast("📌 置顶最多 6 个，先取消一个"); return; }
      pins.push(url); toast("📌 已置顶到常用直达");
    }
    saveJSON("sky_glob_pins", pins);
    syncPinButtons();
    loadSites(renderDock);
  }, true);
  var cardsGrid = document.getElementById("cardsGrid");
  if (cardsGrid) {
    var pinTimer = null;
    new MutationObserver(function () {
      clearTimeout(pinTimer); pinTimer = setTimeout(injectPinButtons, 60);
    }).observe(cardsGrid, { childList: true, subtree: true });
  }
  injectPinButtons();
  var container = $(".container");
  if (container) {
    var dockTimer = null;
    new MutationObserver(function () {
      clearTimeout(dockTimer); dockTimer = setTimeout(function () { loadSites(renderDock); }, 80);
    }).observe(container, { childList: true });
  }
  loadSites(renderDock);
  window.addEventListener("focus", function () { setTimeout(function () { loadSites(renderDock); }, 60); });

  // ---------- 工具箱/视图设置面板定位 ----------
  function panelOf(btnId) {
    var b = document.getElementById(btnId);
    if (b) { var p = b.closest(".group-panel"); if (p) return p; }
    return $(".sort-controls");
  }
  function panelBtn(panel, text, id) {
    var b = document.createElement("button");
    b.className = "mini-btn"; b.type = "button"; b.textContent = text;
    if (id) b.id = id;
    if (panel) panel.appendChild(b);
    return b;
  }
  var toolboxPanel = panelOf("toolsBtn");
  var viewPanel = panelOf("sortModeBtn");

  // ---------- 4. 番茄钟 ----------
  var pomoBtn = panelBtn(toolboxPanel, "🍅 番茄钟", "pomoBtn");
  var pomo = document.createElement("div");
  pomo.className = "pomo-pop";
  pomo.innerHTML =
    '<div class="pomo-head"><span class="pomo-title">🍅 番茄钟</span>' +
    '<span class="pomo-mode" id="pomoMode">开始专注</span></div>' +
    '<div class="pomo-time" id="pomoTime">25:00</div>' +
    '<div class="pomo-bar"><i id="pomoBar"></i></div>' +
    '<div class="pomo-btns">' +
    '<button class="mini-btn pomo-main" type="button" id="pomoToggle">▶ 开始</button>' +
    '<button class="mini-btn" type="button" id="pomoReset">↺ 重置</button>' +
    '<button class="mini-btn" type="button" id="pomoSwitch">☕ 休息一下</button>' +
    '<button class="mini-btn" type="button" id="pomoClose">关闭 ✕</button></div>';
  document.body.appendChild(pomo);
  var pomoTime = $("#pomoTime", pomo), pomoBar = $("#pomoBar", pomo),
      pomoMode = $("#pomoMode", pomo), pomoToggle = $("#pomoToggle", pomo);
  var origTitle = document.title;
  var pomoState = { mode: "focus", total: 25 * 60, left: 25 * 60, running: false, endAt: 0, timer: null };
  function pomoFmt(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }
  function pomoRender() {
    pomoTime.textContent = pomoFmt(pomoState.left);
    pomoBar.style.width = ((1 - pomoState.left / pomoState.total) * 100).toFixed(1) + "%";
    pomoMode.textContent = pomoState.mode === "focus" ? "开始专注" : "休息一下";
    pomoToggle.textContent = pomoState.running ? "⏸ 暂停" : "▶ 开始";
    document.title = pomoState.running
      ? pomoFmt(pomoState.left) + (pomoState.mode === "focus" ? " 🍅 专注中" : " ☕ 休息中") + " · Sky Glob"
      : origTitle;
  }
  function pomoBeep() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = new AC();
      [0, 0.35, 0.7].forEach(function (delay) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine"; o.frequency.value = 880;
        g.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
        g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + delay + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + 0.3);
        o.connect(g); g.connect(ctx.destination);
        o.start(ctx.currentTime + delay); o.stop(ctx.currentTime + delay + 0.32);
      });
    } catch (e) {}
  }
  function pomoStop() {
    pomoState.running = false;
    if (pomoState.timer) clearInterval(pomoState.timer);
    pomoState.timer = null;
  }
  function pomoSetMode(mode) {
    pomoStop();
    pomoState.mode = mode;
    pomoState.total = pomoState.left = (mode === "focus" ? 25 : 5) * 60;
    pomoRender();
  }
  function pomoTick() {
    pomoState.left = (pomoState.endAt - Date.now()) / 1000;
    if (pomoState.left <= 0) {
      var doneMode = pomoState.mode;
      pomoBeep();
      toast(doneMode === "focus" ? "🍅 专注时间到，休息一下吧" : "☕ 休息结束，继续专注");
      pomoSetMode(doneMode === "focus" ? "break" : "focus");
      pomo.classList.add("open");
      return;
    }
    pomoRender();
  }
  pomoToggle.addEventListener("click", function () {
    if (pomoState.running) { pomoStop(); pomoRender(); return; }
    pomoState.running = true;
    pomoState.endAt = Date.now() + pomoState.left * 1000;
    pomoState.timer = setInterval(pomoTick, 250);
    pomoRender();
  });
  $("#pomoReset", pomo).addEventListener("click", function () { pomoSetMode(pomoState.mode); });
  $("#pomoSwitch", pomo).addEventListener("click", function () {
    pomoSetMode(pomoState.mode === "focus" ? "break" : "focus");
  });
  $("#pomoClose", pomo).addEventListener("click", function () { pomo.classList.remove("open"); });
  pomoBtn.addEventListener("click", function () { pomo.classList.toggle("open"); pomoRender(); });
  pomoRender();

  // ---------- 7. 一键分享 ----------
  var shareSiteBtn = panelBtn(toolboxPanel, "🔗 分享本站", "shareSiteBtn");
  shareSiteBtn.addEventListener("click", function () {
    var url = "https://sts.loc.cc/";
    var text = "Sky Glob 导航台 — 把常用的互联网，收进一页";
    if (navigator.share) {
      navigator.share({ title: "Sky Glob 导航台", text: text, url: url }).catch(function () {});
      return;
    }
    function done() { toast("🔗 已复制链接"); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text + " " + url).then(done).catch(function () { fallbackCopy(); });
    } else fallbackCopy();
    function fallbackCopy() {
      var ta = document.createElement("textarea");
      ta.value = text + " " + url;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast(url); }
      ta.remove();
    }
  });

  // ---------- 6. 夜间自动皮肤 ----------
  var nightBtn = panelBtn(viewPanel, "🌙 夜间自动", "nightAutoBtn");
  var THEME_NAMES = { moonlight: "月白清晖", nebula: "星云幻境", quantum: "量子深蓝", aurora: "极光边境",
    ink: "宣纸淡墨", monet: "莫奈花园", ukiyo: "浮世绘", mist: "雾青山水", plain: "晨雾米白", dusk: "夜幕灰蓝", auto: "跟随系统" };
  function nightOn() { try { return localStorage.getItem("sky_glob_night_auto") === "1"; } catch (e) { return false; } }
  function isNight() { var h = new Date().getHours(); return h >= 19 || h < 7; }
  function applyNight() {
    var html = document.documentElement;
    var pref = html.getAttribute("data-theme-pref") || "moonlight";
    var label = document.getElementById("themeLabel");
    if (nightOn() && isNight()) {
      html.setAttribute("data-theme", "nebula");
      if (label) label.textContent = "星云幻境";
    } else {
      var resolved = pref === "auto"
        ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "nebula" : "moonlight")
        : pref;
      html.setAttribute("data-theme", resolved);
      if (label && THEME_NAMES[pref]) label.textContent = THEME_NAMES[pref];
    }
    nightBtn.classList.toggle("active", nightOn());
    nightBtn.textContent = "🌙 夜间自动" + (nightOn() ? "（开）" : "（关）");
  }
  nightBtn.addEventListener("click", function () {
    try { localStorage.setItem("sky_glob_night_auto", nightOn() ? "0" : "1"); } catch (e) {}
    applyNight();
    toast(nightOn() ? "🌙 夜间自动已开（19:00–07:00 深色）" : "🌙 夜间自动已关，恢复你的皮肤");
  });
  new MutationObserver(function () { if (nightOn()) setTimeout(applyNight, 60); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme-pref"] });
  setInterval(applyNight, 60000);
  applyNight();

  // ---------- 2. 回到顶部 ----------
  var backTop = document.createElement("button");
  backTop.className = "back-top"; backTop.type = "button";
  backTop.textContent = "↑"; backTop.title = "回到顶部";
  backTop.setAttribute("aria-label", "回到顶部");
  document.body.appendChild(backTop);
  backTop.addEventListener("click", smoothTop);
  var scrollTick = false;
  window.addEventListener("scroll", function () {
    if (scrollTick) return; scrollTick = true;
    requestAnimationFrame(function () {
      scrollTick = false;
      backTop.classList.toggle("show", window.scrollY > 600);
    });
  }, { passive: true });

  // ---------- 1. 移动端底部导航 ----------
  var nav = document.createElement("nav");
  nav.className = "mobile-nav";
  nav.setAttribute("aria-label", "移动导航");
  nav.innerHTML =
    '<button type="button" data-act="top"><span class="mn-icon">⬆</span><span>回顶部</span></button>' +
    '<button type="button" data-act="cats"><span class="mn-icon">🗂</span><span>分类</span></button>' +
    '<button type="button" data-act="search"><span class="mn-icon">🔍</span><span>搜索</span></button>' +
    '<button type="button" data-act="tools"><span class="mn-icon">🧰</span><span>工具箱</span></button>' +
    '<button type="button" data-act="admin"><span class="mn-icon">🕹</span><span>控制台</span></button>';
  document.body.appendChild(nav);
  function scrollToEl(el) {
    if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }
  nav.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("button[data-act]") : null;
    if (!b) return;
    $all("button", nav).forEach(function (x) { x.classList.toggle("active", x === b); });
    var act = b.getAttribute("data-act");
    if (act === "top") smoothTop();
    else if (act === "cats") scrollToEl($(".toolbar"));
    else if (act === "search") {
      scrollToEl($(".search-box"));
      setTimeout(function () {
        var input = document.getElementById("searchInput");
        if (input) input.focus();
      }, reduced ? 0 : 350);
    } else if (act === "tools") {
      var panel = panelOf("toolsBtn");
      var wrap = panel && panel.closest ? panel.closest(".group-wrap") : null;
      var toggle = wrap ? $(".group-toggle", wrap) : null;
      if (panel && !panel.classList.contains("open") && toggle) toggle.click();
      scrollToEl(wrap || $(".sort-controls"));
    } else if (act === "admin") {
      var admin = document.getElementById("adminBtn");
      if (admin) admin.click();
    }
  });

  // ---------- 5. 搜索建议下拉 ----------
  var searchForm = document.getElementById("searchForm");
  var searchInput = document.getElementById("searchInput");
  if (searchForm && searchInput) {
    var pop = document.createElement("div");
    pop.className = "suggest-pop";
    searchForm.appendChild(pop);
    var sgItems = [], sgSel = -1, sgOpen = false;
    var BANG_HINTS = [
      ["!gh ", "GitHub 搜代码"], ["!g ", "Google 搜索"], ["!b ", "Bing 搜索"],
      ["!yt ", "YouTube 搜视频"], ["!w ", "维基百科"], ["!bd ", "百度搜索"], ["!ddg ", "DuckDuckGo"]
    ];
    function sgClose() { sgOpen = false; sgSel = -1; pop.classList.remove("open"); }
    function sgRender() {
      var q = searchInput.value.trim();
      var sections = [];
      if (q.charAt(0) === "!") {
        var hints = BANG_HINTS.filter(function (h) { return h[0].indexOf(q) === 0 || q.length <= 1; });
        if (hints.length) sections.push({ head: "命令", items: hints.map(function (h) {
          return { kind: "⌘", label: h[0].trim(), hint: h[1], run: function () {
            searchInput.value = h[0]; searchInput.focus();
            searchInput.dispatchEvent(new Event("input", { bubbles: true }));
          } };
        }) });
      } else if (!q) {
        var hist = loadJSON("sky_glob_search_history", []).slice(0, 5);
        if (hist.length) sections.push({ head: "搜索历史", items: hist.map(function (h) {
          return { kind: "🕘", label: h, hint: "", run: function () {
            searchInput.value = h; searchInput.focus();
            searchInput.dispatchEvent(new Event("input", { bubbles: true }));
          } };
        }) });
        var clicks = loadJSON("sky_glob_clicks", {});
        var hot = (sitesCache || []).filter(function (site) { return clicks[site.url] > 0; })
          .sort(function (a, b) { return clicks[b.url] - clicks[a.url]; }).slice(0, 5);
        if (hot.length) sections.push({ head: "热门站点", items: hot.map(siteItem) });
      } else {
        var ql = q.toLowerCase();
        var matches = (sitesCache || []).filter(function (site) {
          return (site.title + " " + site.domain + " " + site.category).toLowerCase().indexOf(ql) >= 0;
        }).slice(0, 8);
        if (matches.length) sections.push({ head: "匹配站点", items: matches.map(siteItem) });
        var histM = loadJSON("sky_glob_search_history", []).filter(function (h) {
          return h.toLowerCase().indexOf(ql) >= 0 && h !== q;
        }).slice(0, 3);
        if (histM.length) sections.push({ head: "搜索历史", items: histM.map(function (h) {
          return { kind: "🕘", label: h, hint: "", run: function () {
            searchInput.value = h; searchInput.focus();
            searchInput.dispatchEvent(new Event("input", { bubbles: true }));
          } };
        }) });
      }
      sgItems = [];
      var html = "";
      sections.forEach(function (sec) {
        html += '<div class="suggest-head">' + esc(sec.head) + "</div>";
        sec.items.forEach(function (it) {
          var i = sgItems.length; sgItems.push(it);
          html += '<button type="button" class="suggest-item' + (i === sgSel ? " sel" : "") + '" data-i="' + i + '">' +
            '<span class="sg-kind">' + it.kind + '</span><span class="sg-label">' + esc(it.label) + "</span>" +
            (it.hint ? '<span class="sg-hint">' + esc(it.hint) + "</span>" : "") + "</button>";
        });
      });
      if (!sgItems.length) { sgClose(); return; }
      pop.innerHTML = html;
      pop.classList.add("open"); sgOpen = true;
      $all(".suggest-item", pop).forEach(function (el) {
        el.addEventListener("mousedown", function (e) {
          e.preventDefault();
          var it = sgItems[Number(el.getAttribute("data-i"))];
          sgClose();
          if (it) it.run();
        });
        el.addEventListener("mousemove", function () {
          var i = Number(el.getAttribute("data-i"));
          if (i !== sgSel) { sgSel = i; sgPaintSel(); }
        });
      });
    }
    function siteItem(site) {
      return { kind: "🌐", label: site.title, hint: site.domain || site.category || "",
        run: function () { window.open(site.url, "_blank", "noopener"); } };
    }
    function sgPaintSel() {
      $all(".suggest-item", pop).forEach(function (el) {
        el.classList.toggle("sel", Number(el.getAttribute("data-i")) === sgSel);
      });
      var sel = $(".suggest-item.sel", pop);
      if (sel) sel.scrollIntoView({ block: "nearest" });
    }
    searchInput.addEventListener("focus", function () { loadSites(function () { sgSel = -1; sgRender(); }); });
    searchInput.addEventListener("input", function () { sgSel = -1; sgRender(); });
    searchInput.addEventListener("keydown", function (e) {
      if (!sgOpen) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        sgSel = Math.min(sgSel + 1, sgItems.length - 1); sgPaintSel();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        sgSel = Math.max(sgSel - 1, -1); sgPaintSel();
      } else if (e.key === "Enter" && sgSel >= 0 && sgItems[sgSel]) {
        e.preventDefault(); e.stopPropagation();
        var it = sgItems[sgSel]; sgClose(); it.run();
      } else if (e.key === "Escape") {
        e.preventDefault(); e.stopPropagation(); sgClose();
      }
    });
    searchForm.addEventListener("submit", sgClose);
    document.addEventListener("click", function (e) {
      if (sgOpen && !searchForm.contains(e.target)) sgClose();
    });
  }
})();
</script>
'''
idx = s.rfind('</body>')
assert idx > 0
s = s[:idx] + js + s[idx:]
assert 'sky-glob-v14' in s
s = s.replace('sky-glob-v14', 'sky-glob-v15', 1)
open(p, 'w', encoding='utf-8').write(s)
open('workspace/sky-glob-portal/code.js', 'w', encoding='utf-8').write(s)
print('master7b patch ok')
