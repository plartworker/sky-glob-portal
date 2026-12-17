p='workspace/your_files/code.js'
s=open(p,encoding='utf-8').read()
def rep(old,new,label):
    global s
    assert old in s, label
    s=s.replace(old,new,1)

# 最近访问记录
rep('''    function recordClick(url) {
      clickMap[url] = (clickMap[url] || 0) + 1;
      saveJSON(STORAGE_KEYS.clicks, clickMap);
    }''','''    function recordClick(url) {
      clickMap[url] = (clickMap[url] || 0) + 1;
      saveJSON(STORAGE_KEYS.clicks, clickMap);
      const recent = loadJSON(STORAGE_KEYS.recent, []).filter((u) => u !== url);
      recent.unshift(url);
      saveJSON(STORAGE_KEYS.recent, recent.slice(0, 8));
    }''','recent-record')

# 卡片：真实图标 + 健康红点 + 拖拽排序
rep('''      let domain = item.url;
      try { domain = new URL(item.url).hostname; } catch (e) {}
      a.innerHTML =
        '<div class="card-top">' +
          '<span class="card-icon" style="background:' + escapeAttr(item.accent || "#6366f1") + '">' + escapeHtml(item.badge || "LINK") + "</span>" +
          '<div class="card-top-right">' +
            '<span class="card-cat">' + escapeHtml(item.category) + "</span>" +''',
'''      let domain = item.url;
      try { domain = new URL(item.url).hostname; } catch (e) {}
      const health = CLOUD.health && CLOUD.health.results ? CLOUD.health.results[item.url] : null;
      const unhealthy = health && !health.ok;
      if (unhealthy) a.title = "巡检异常（状态 " + health.status + "，检查于 " + (CLOUD.health.checkedAt || "") + "）";
      a.draggable = true;
      a.addEventListener("dragstart", (e) => {
        a.classList.add("dragging");
        e.dataTransfer.setData("text/plain", item.url);
        e.dataTransfer.effectAllowed = "move";
      });
      a.addEventListener("dragend", () => a.classList.remove("dragging"));
      a.addEventListener("dragover", (e) => { e.preventDefault(); a.classList.add("drag-over"); });
      a.addEventListener("dragleave", () => a.classList.remove("drag-over"));
      a.addEventListener("drop", (e) => {
        e.preventDefault();
        a.classList.remove("drag-over");
        const fromUrl = e.dataTransfer.getData("text/plain");
        if (!fromUrl || fromUrl === item.url) return;
        const fromIdx = CONFIG.links.findIndex((l) => l.url === fromUrl);
        const toIdx = CONFIG.links.findIndex((l) => l.url === item.url);
        if (fromIdx < 0 || toIdx < 0) return;
        const moved = CONFIG.links.splice(fromIdx, 1)[0];
        CONFIG.links.splice(toIdx, 0, moved);
        saveJSON(STORAGE_KEYS.order, CONFIG.links.map((l) => l.url));
        renderCards();
      });
      a.innerHTML =
        '<div class="card-top">' +
          '<span class="card-icon" style="background:' + escapeAttr(item.accent || "#6366f1") + '">' + escapeHtml(item.badge || "LINK") +
            '<img class="card-favicon" loading="lazy" alt="" src="https://icons.duckduckgo.com/ip3/' + escapeAttr(domain) + '.ico" onerror="this.remove()" />' +
          "</span>" +
          '<div class="card-top-right">' +
            (unhealthy ? '<span class="health-dot" title="巡检异常"></span>' : "") +
            '<span class="card-cat">' + escapeHtml(item.category) + "</span>" +''','card')

# 最近访问行（全部页签顶部）
rep('''      let order = 0;
      groups.forEach((group) => {''','''      if (grouped) {
        const recentUrls = loadJSON(STORAGE_KEYS.recent, []);
        const recentItems = recentUrls
          .map((u) => CONFIG.links.find((l) => l.url === u))
          .filter(Boolean)
          .slice(0, 8);
        if (recentItems.length) {
          const head = document.createElement("div");
          head.className = "group-head";
          head.innerHTML =
            '<span class="group-title">🕘 最近访问</span>' +
            '<span class="group-count">' + recentItems.length + " 个站点</span>" +
            '<span class="group-line"></span>';
          cardsEl.appendChild(head);
          const row = document.createElement("div");
          row.className = "recent-row";
          recentItems.forEach((item) => {
            let domain = item.url;
            try { domain = new URL(item.url).hostname; } catch (e) {}
            const chip = document.createElement("a");
            chip.className = "recent-chip";
            chip.href = item.url;
            chip.target = "_blank";
            chip.rel = "noopener noreferrer";
            chip.innerHTML =
              '<img loading="lazy" alt="" src="https://icons.duckduckgo.com/ip3/' + escapeAttr(domain) + '.ico" onerror="this.remove()" />' +
              "<span>" + escapeHtml(item.title) + "</span>";
            chip.addEventListener("click", () => recordClick(item.url));
            row.appendChild(chip);
          });
          cardsEl.appendChild(row);
        }
      }

      let order = 0;
      groups.forEach((group) => {''','recent-row')

# 添加书签查重
rep('''        if (!title || !url) return setAdminTip("请填写站点名称和 URL", false);''',
'''        if (!title || !url) return setAdminTip("请填写站点名称和 URL", false);
        if (parsed.links.some((l) => l.url === url)) return setAdminTip("这个 URL 已经在列表里了", false);''','dedupe')

# 管理：导出/导入/巡检/恢复备份
admin_js = r'''
    document.getElementById("exportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(CONFIG, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "sky-glob-config.json";
      a.click();
      URL.revokeObjectURL(a.href);
      setAdminTip("已导出配置 JSON");
    });

    const importFile = document.getElementById("importFile");
    document.getElementById("importBtn").addEventListener("click", () => importFile.click());
    importFile.addEventListener("change", async () => {
      const file = importFile.files[0];
      if (!file) return;
      const text = await file.text();
      try {
        const parsed = JSON.parse(configEditor.value);
        let added = 0;
        if (file.name.toLowerCase().endsWith(".json")) {
          const data = JSON.parse(text);
          const links = Array.isArray(data) ? data : data.links;
          if (!Array.isArray(links)) throw new Error("bad json");
          links.forEach((l) => {
            if (l && l.url && !parsed.links.some((x) => x.url === l.url)) {
              parsed.links.push({
                title: l.title || l.url, desc: l.desc || "导入的站点", url: l.url,
                category: l.category || "导入书签", badge: (l.badge || "NEW").slice(0, 5).toUpperCase(),
                accent: l.accent || "#6366f1",
              });
              if (!parsed.categories.includes(l.category || "导入书签")) parsed.categories.push(l.category || "导入书签");
              added++;
            }
          });
        } else {
          // Chrome 书签 HTML：<A HREF="..." ...>标题</A>
          const re = /<A\s+[^>]*HREF="([^"]+)"[^>]*>([^<]*)<\/A>/gi;
          let m;
          while ((m = re.exec(text)) !== null) {
            const url = m[1];
            if (!/^https?:\/\//.test(url)) continue;
            if (parsed.links.some((x) => x.url === url)) continue;
            parsed.links.push({
              title: (m[2] || url).trim().slice(0, 60), desc: "从浏览器书签导入", url,
              category: "导入书签", badge: "IMP", accent: "#6366f1",
            });
            added++;
          }
          if (added && !parsed.categories.includes("导入书签")) parsed.categories.push("导入书签");
        }
        configEditor.value = JSON.stringify(parsed, null, 2);
        setAdminTip("已导入 " + added + " 个新站点到编辑器，点击「保存到 KV」生效");
      } catch (e) {
        setAdminTip("导入失败：文件格式不正确", false);
      }
      importFile.value = "";
    });

    document.getElementById("healthBtn").addEventListener("click", async () => {
      setAdminTip("正在巡检全部站点…");
      const res = await fetch("/api/admin/health-check", {
        method: "POST",
        headers: { Authorization: "Bearer " + adminPassword },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) return setAdminTip(data.error || "巡检失败", false);
      setAdminTip("巡检完成：" + data.total + " 个站点，" + data.bad + " 个异常（刷新页面看红点）");
    });

    document.getElementById("restoreBackupBtn").addEventListener("click", async () => {
      const res = await fetch("/api/admin/restore-backup", {
        method: "POST",
        headers: { Authorization: "Bearer " + adminPassword },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) return setAdminTip(data.error || "恢复失败", false);
      CONFIG = data.config;
      configEditor.value = JSON.stringify(CONFIG, null, 2);
      renderTabs();
      renderCards();
      setAdminTip("已恢复备份（备份于 " + data.savedAt + "）");
    });

'''
rep('    document.getElementById("addLinkBtn").addEventListener("click", () => {',
    admin_js + '    document.getElementById("addLinkBtn").addEventListener("click", () => {','admin-js')

# 初始化：问候语 + 探针状态带 + PWA 注册（放在 renderTabs/renderCards 初次调用后）
rep('''    renderTabs();
    renderCards();

    function escapeHtml(str) {''','''    renderTabs();
    renderCards();

    (function initExtras() {
      const hour = new Date().getHours();
      const greet = hour < 6 ? "夜深了" : hour < 9 ? "早上好" : hour < 12 ? "上午好"
        : hour < 14 ? "中午好" : hour < 18 ? "下午好" : hour < 23 ? "晚上好" : "夜深了";
      const g = document.getElementById("greeting");
      if (g) g.textContent = greet + " · EDGE ONLINE";

      fetch("/api/probe-summary")
        .then((r) => r.json())
        .then((d) => {
          if (!d.ok) return;
          const strip = document.getElementById("probeStrip");
          const text = document.getElementById("probeStripText");
          if (!strip || !text) return;
          text.innerHTML =
            "域名探针 <strong>" + d.online + "/" + d.total + " 在线</strong>" +
            (d.avgLatencyMs != null ? " · 平均延迟 <strong>" + d.avgLatencyMs + "ms</strong>" : "");
          strip.hidden = false;
        })
        .catch(() => {});

      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("/sw.js").catch(() => {});
      }
    })();

    function escapeHtml(str) {''','init-extras')

open(p,'w',encoding='utf-8').write(s)
open('workspace/sky-glob-portal/code.js','w',encoding='utf-8').write(s)
print("front part2 ok",len(s.encode()))
