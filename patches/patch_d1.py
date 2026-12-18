import pathlib
p = pathlib.Path.home()/"workspace/sky-glob-portal/code.js"
s = p.read_text()

# 1) D1 helpers + trackVisit to D1
old_tv_start = s.index("async function trackVisit(env, path) {")
old_tv_end = s.index("\n}\n", old_tv_start) + 3
new_tv = '''let _artCache = { at: 0, guide: null, novel: null };
async function loadArticles(env, kind) {
  const fallback = kind === "guide" ? GUIDES : NOVEL.chapters;
  if (!env.SKY_GLOB_DB) return fallback;
  if (_artCache[kind] && Date.now() - _artCache.at < 60000) return _artCache[kind];
  try {
    const { results } = await env.SKY_GLOB_DB.prepare(
      "SELECT slug,cat,date,title,desc,body FROM articles WHERE kind=? ORDER BY sort").bind(kind).all();
    if (results && results.length) {
      const rows = results.map((r) => kind === "guide" ? r : { ...r, no: r.cat });
      _artCache[kind] = rows; _artCache.at = Date.now();
      return rows;
    }
  } catch (e) {}
  return fallback;
}
async function trackVisit(env, path) {
  const day = new Date().toISOString().slice(0, 10);
  if (env.SKY_GLOB_DB) {
    try {
      await env.SKY_GLOB_DB.prepare(
        "INSERT INTO stats(day,path,pv) VALUES(?,?,1) ON CONFLICT(day,path) DO UPDATE SET pv=pv+1"
      ).bind(day, path).run();
      return;
    } catch (e) {}
  }
  const kv = getKV(env);
  if (!kv) return;
  const key = "sky_glob_stats:" + day;
  const cur = (await kv.get(key, "json").catch(() => null)) || { pv: 0, paths: {} };
  cur.pv += 1;
  cur.paths[path] = (cur.paths[path] || 0) + 1;
  await kv.put(key, JSON.stringify(cur), { expirationTtl: 90 * 86400 }).catch(() => {});
}
'''
s = s[:old_tv_start] + new_tv + s[old_tv_end:]

# 2) admin stats from D1
old_stats = '''      const kv = getKV(env);
      const days = [];
      for (let i = 0; i < 7; i++) {
        const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
        const cur = kv ? await kv.get("sky_glob_stats:" + d, "json").catch(() => null) : null;
        days.push({ date: d, pv: cur ? cur.pv : 0, paths: cur ? cur.paths : {} });
      }'''
new_stats = '''      const kv = getKV(env);
      const days = [];
      for (let i = 0; i < 7; i++) {
        const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
        let pv = 0; const paths = {};
        if (env.SKY_GLOB_DB) {
          try {
            const { results } = await env.SKY_GLOB_DB.prepare("SELECT path,pv FROM stats WHERE day=?").bind(d).all();
            for (const r of results || []) { paths[r.path] = r.pv; pv += r.pv; }
          } catch (e) {}
        }
        if (!pv && kv) {
          const cur = await kv.get("sky_glob_stats:" + d, "json").catch(() => null);
          if (cur) { pv = cur.pv; Object.assign(paths, cur.paths); }
        }
        days.push({ date: d, pv, paths });
      }'''
assert old_stats in s
s = s.replace(old_stats, new_stats, 1)

# 3) guides/novel routes use D1
s = s.replace('const cats = [...new Set(GUIDES.map((g) => g.cat || "指南"))];',
              'const guides = await loadArticles(env, "guide");\n      const cats = [...new Set(guides.map((g) => g.cat || "指南"))];', 1)
# within guides index block, GUIDES.map/length -> guides (only first occurrences after cats)
idx = s.index('const guides = await loadArticles')
seg = s[idx:idx+3000]
seg2 = seg.replace('GUIDES.map(', 'guides.map(').replace('GUIDES.length', 'guides.length')
s = s[:idx] + seg2 + s[idx+3000:]

s = s.replace('const g = GUIDES.find((x) => "/guides/" + x.slug === url.pathname);',
              'const guides = await loadArticles(env, "guide");\n      const g = guides.find((x) => "/guides/" + x.slug === url.pathname);', 1)
s = s.replace('const gi = GUIDES.indexOf(g);\n        const prev = GUIDES[gi - 1], next = GUIDES[gi + 1];\n        const others = GUIDES.filter',
              'const gi = guides.indexOf(g);\n        const prev = guides[gi - 1], next = guides[gi + 1];\n        const others = guides.filter', 1)

s = s.replace('const cards = NOVEL.chapters.map((c) =>',
              'const chapters = await loadArticles(env, "novel");\n      const cards = chapters.map((c) =>', 1)
s = s.replace('const c = NOVEL.chapters.find((x) => "/novel/" + x.slug === url.pathname);',
              'const chapters = await loadArticles(env, "novel");\n      const c = chapters.find((x) => "/novel/" + x.slug === url.pathname);', 1)
s = s.replace('const ci = NOVEL.chapters.indexOf(c);\n        const prev = NOVEL.chapters[ci - 1], next = NOVEL.chapters[ci + 1];',
              'const ci = chapters.indexOf(c);\n        const prev = chapters[ci - 1], next = chapters[ci + 1];', 1)

s = s.replace("sky-glob-v44", "sky-glob-v45")
p.write_text(s)
print("patched")
