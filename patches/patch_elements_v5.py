# -*- coding: utf-8 -*-
p='workspace/your_files/code.js'; s=open(p,encoding='utf-8').read()
css = r'''
    /* ===== 元素设计 v5：布局不变，元素重做（玻璃质感 / 渐变描边 / 微交互） ===== */
    ::selection { background: var(--star-active); color: #111; }
    html { scrollbar-width: thin; scrollbar-color: var(--card-hover-border) transparent; }
    ::-webkit-scrollbar { width: 10px; height: 10px; }
    ::-webkit-scrollbar-thumb { background: var(--card-hover-border); border-radius: 999px; border: 2px solid transparent; background-clip: content-box; }
    ::-webkit-scrollbar-track { background: transparent; }

    .brand-name { letter-spacing: 0.01em; }
    .brand-dot { box-shadow: 0 0 0 4px color-mix(in srgb, var(--star-active) 22%, transparent), 0 0 14px var(--star-active); }
    .brand-tag { border: 1px solid var(--card-border); border-radius: 999px; padding: 3px 10px; background: var(--card-bg); }

    .topbar-actions {
      box-shadow: 0 10px 30px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.14);
      backdrop-filter: blur(10px);
    }
    .action-pill { transition: background .22s ease, transform .22s ease, color .22s ease; }
    .action-pill:hover { transform: translateY(-1px); }
    .action-pill.primary {
      background: linear-gradient(135deg, var(--star-active), var(--tag-text));
      color: #14100a; font-weight: 750;
      box-shadow: 0 6px 18px color-mix(in srgb, var(--star-active) 45%, transparent);
    }
    .action-pill.primary .pill-k { color: rgba(20,16,10,0.62); }
    .lang-select { font-weight: 650; transition: background .22s ease; }
    .lang-select:hover { background: var(--card-bg); }

    .hero-eyebrow {
      display: inline-flex; align-items: center; gap: 7px;
      border: 1px solid var(--card-border); border-radius: 999px;
      padding: 5px 13px; background: var(--card-bg);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.12);
    }
    .hero-meta > span {
      border: 1px solid var(--card-border); border-radius: 999px;
      padding: 4px 12px; background: var(--card-bg); font-size: 12.5px;
    }
    .hero-meta .meta-quote { border: 0; background: transparent; padding-left: 2px; }

    .search-box {
      border-radius: 18px; padding: 6px;
      background: linear-gradient(180deg, color-mix(in srgb, var(--card-bg) 88%, #fff 6%), var(--card-bg));
      box-shadow: 0 16px 40px rgba(0,0,0,0.16), inset 0 1px 0 rgba(255,255,255,0.16);
      transition: box-shadow .25s ease, border-color .25s ease, transform .25s ease;
    }
    .search-box:focus-within {
      transform: translateY(-1px);
      box-shadow: 0 20px 48px rgba(0,0,0,0.2), 0 0 0 3px color-mix(in srgb, var(--star-active) 30%, transparent), inset 0 1px 0 rgba(255,255,255,0.18);
    }
    .engine-select { border-radius: 12px; font-weight: 650; }
    .search-btn {
      border-radius: 13px; font-weight: 750; letter-spacing: 0.04em;
      background: linear-gradient(135deg, var(--star-active), var(--tag-text));
      color: #14100a; border: 0;
      box-shadow: 0 8px 20px color-mix(in srgb, var(--star-active) 42%, transparent);
      transition: transform .2s ease, filter .2s ease;
    }
    .search-btn:hover { transform: translateY(-1px); filter: brightness(1.06); }
    .search-btn:active { transform: translateY(0) scale(0.98); }

    .hero-stats .stat {
      border: 1px solid var(--card-border); border-radius: 16px;
      padding: 12px 16px; background: var(--card-bg);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.12);
      transition: transform .22s ease, border-color .22s ease;
    }
    .hero-stats .stat:hover { transform: translateY(-2px); border-color: var(--card-hover-border); }
    .stat-num {
      background: linear-gradient(120deg, var(--text-main), var(--tag-text) 55%, var(--star-active));
      -webkit-background-clip: text; background-clip: text; color: transparent;
    }

    .edge-card { border-radius: 24px; box-shadow: 0 24px 60px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.14); }
    .edge-row { border-top: 1px dashed color-mix(in srgb, var(--card-border) 75%, transparent); padding-top: 7px; }

    .probe-strip {
      border-radius: 16px;
      background: linear-gradient(90deg, color-mix(in srgb, var(--star-active) 10%, var(--card-bg)), var(--card-bg) 45%);
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.12), 0 10px 26px rgba(0,0,0,0.1);
    }
    .probe-strip a { transition: transform .2s ease; }
    .probe-strip a:hover { transform: translateX(2px); text-decoration: none; }

    .toolbar { box-shadow: 0 18px 44px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.12); }
    .tab { border-radius: 12px; transition: background .2s ease, color .2s ease, transform .2s ease; font-weight: 600; }
    .tab:hover { transform: translateX(2px); }
    .tab.active {
      background: linear-gradient(120deg, color-mix(in srgb, var(--star-active) 26%, var(--card-bg)), color-mix(in srgb, var(--tag-text) 18%, var(--card-bg)));
      color: var(--text-main); font-weight: 750;
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--star-active) 45%, transparent);
    }
    .tab .count, .tab-count {
      border-radius: 999px; padding: 1px 8px; font-size: 11px;
      background: color-mix(in srgb, var(--tag-text) 16%, transparent); color: var(--tag-text);
    }
    .mini-btn {
      border-radius: 12px; font-weight: 650;
      transition: transform .2s ease, border-color .2s ease, background .2s ease, color .2s ease;
    }
    .mini-btn:hover { transform: translateY(-1px); }
    .mini-btn:active { transform: scale(0.98); }
    .mini-btn.active {
      background: linear-gradient(120deg, color-mix(in srgb, var(--star-active) 24%, var(--card-bg)), var(--card-bg));
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--star-active) 45%, transparent);
    }

    .group-title { display: flex; align-items: center; gap: 10px; letter-spacing: 0.01em; }
    .group-title::after {
      content: ""; flex: 1; height: 1px;
      background: linear-gradient(90deg, var(--card-hover-border), transparent);
    }

    .card {
      border-radius: 20px;
      background: linear-gradient(165deg, color-mix(in srgb, var(--card-bg) 92%, #fff 5%), var(--card-bg) 55%);
      box-shadow: 0 10px 28px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.13);
      transition: transform .26s cubic-bezier(0.22,0.61,0.21,1), box-shadow .26s ease, border-color .26s ease;
    }
    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 22px 48px rgba(0,0,0,0.18), 0 0 0 1px color-mix(in srgb, var(--star-active) 32%, transparent), inset 0 1px 0 rgba(255,255,255,0.16);
    }
    .card:active { transform: translateY(-1px) scale(0.995); }
    .card-icon {
      border-radius: 14px;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.2), 0 8px 18px rgba(0,0,0,0.16);
      transition: transform .26s ease;
    }
    .card:hover .card-icon { transform: scale(1.06) rotate(-2deg); }
    .card-title { letter-spacing: 0.01em; }
    .card-desc { line-height: 1.65; }
    .card-foot, .card-domain { letter-spacing: 0.02em; }
    .star-btn { transition: transform .2s ease, color .2s ease; border-radius: 999px; }
    .star-btn:hover { transform: scale(1.18) rotate(8deg); }
    .star-btn.active { filter: drop-shadow(0 0 6px color-mix(in srgb, var(--star-active) 70%, transparent)); }

    .recent-chip, .history-chip {
      border-radius: 999px; border: 1px solid var(--card-border);
      background: var(--card-bg); transition: transform .2s ease, border-color .2s ease;
    }
    .recent-chip:hover, .history-chip:hover { transform: translateY(-1px); border-color: var(--card-hover-border); }

    footer { border-top: 1px solid var(--card-border); }
    .footer-links a {
      border: 1px solid transparent; border-radius: 999px; padding: 4px 11px;
      transition: background .2s ease, border-color .2s ease, color .2s ease;
    }
    .footer-links a:hover { background: var(--card-bg); border-color: var(--card-border); text-decoration: none; }

    .modal { border-radius: 24px; box-shadow: 0 32px 80px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.14); }
    .modal input, .modal select, .modal textarea { border-radius: 12px; }
    .modal input:focus, .modal select:focus, .modal textarea:focus {
      outline: none; border-color: var(--star-active);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--star-active) 26%, transparent);
    }
    .theme-menu { border-radius: 18px; box-shadow: 0 24px 56px rgba(0,0,0,0.24); }
    @media (prefers-reduced-motion: reduce) {
      .card, .tab, .mini-btn, .search-box, .card-icon, .star-btn { transition: none; }
      .card:hover, .tab:hover, .mini-btn:hover { transform: none; }
    }
'''
anchor='    @media (prefers-reduced-motion: reduce) { .intro-overlay { display: none; } }'
assert anchor in s
assert '元素设计 v5' not in s
s=s.replace(anchor, css+'\n'+anchor,1)
open(p,'w',encoding='utf-8').write(s)
open('workspace/sky-glob-portal/code.js','w',encoding='utf-8').write(s)
print('elements v5 ok')
