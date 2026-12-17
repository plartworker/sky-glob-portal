p='workspace/your_files/code.js'; s=open(p,encoding='utf-8').read()
def rep(old,new,label):
    global s
    assert old in s,label
    s=s.replace(old,new,1)

# language select in topbar capsule
rep('''        <span class="theme-wrap">''','''        <select class="lang-select" id="langSelect" aria-label="Language">
          <option value="zh">中文</option>
          <option value="en">English</option>
          <option value="ja">日本語</option>
          <option value="ko">한국어</option>
        </select>
        <span class="theme-wrap">''','lang-select')

# CSS
rep('''    /* 顶部一体式胶囊控制台 */''','''    .lang-select {
      border: 0; background: transparent; color: inherit; font: inherit;
      font-size: 13px; padding: 8px 4px; border-radius: 999px; cursor: pointer; outline: none;
    }
    .lang-select option { color: #111; }
    body[data-lang="en"] .toolbar::before { content: "CATEGORIES"; }
    body[data-lang="ja"] .toolbar::before { content: "カテゴリ"; }
    body[data-lang="ko"] .toolbar::before { content: "카테고리"; }
    /* 顶部一体式胶囊控制台 */''','lang-css')

i18n = r'''
  <script>
  (function () {
    var DICT = [
      ["把常用的互联网 · 收进一页", "Your everyday internet, on one page", "いつものインターネットを、一枚に", "자주 쓰는 인터넷을 한 페이지에"],
      ["把常用的互联网", "Your everyday internet,", "いつものインターネットを、", "자주 쓰는 인터넷을,"],
      ["收进一页。", "on one page.", "一枚に。", "한 페이지에."],
      ["Sky Glob 是运行在 Cloudflare 边缘网络上的个人导航台：AI 与开发、云与域名、网络代理、实用工具、创作灵感，一页直达。站点全部实测清理，星标与热度云端同步，十一套皮肤随心切换——打开即用，不绕路。",
       "Sky Glob is a personal navigation portal on Cloudflare's edge network: AI & dev, cloud & domains, network & proxy, utilities and creative inspiration, all on one page. Every site is live-checked, stars and heat sync to the cloud, and 11 skins switch freely — open and go.",
       "Sky Glob は Cloudflare のエッジネットワーク上の個人ナビゲーションです。AI・開発、クラウド・ドメイン、ネットワーク、便利ツール、創作のインスピレーションを一枚に。サイトは実測済み、スターと利用頻度はクラウド同期、11種のスキン切替対応。",
       "Sky Glob은 Cloudflare 엣지 네트워크의 개인 내비게이션 포털입니다. AI·개발, 클라우드·도메인, 네트워크, 유틸리티, 창작 영감을 한 페이지에. 모든 사이트 실측 완료, 즐겨찾기와 사용 빈도 클라우드 동기화, 스킨 11종 전환 가능."],
      ["搜索站点（支持拼音首字母、!gh 命令），Enter 打开首个结果", "Search sites (pinyin initials, !gh commands), Enter opens the first result", "サイト検索（ピンイン頭文字、!gh コマンド）、Enter で最初の結果を開く", "사이트 검색(병음 이니셜, !gh 명령), Enter로 첫 결과 열기"],
      ["点击跳过", "Click to skip", "クリックでスキップ", "클릭하여 건너뛰기"],
      ["控制台", "Console", "コンソール", "콘솔"],
      ["皮肤", "Theme", "テーマ", "테마"],
      ["精选站点", "Curated sites", "厳選サイト", "엄선 사이트"],
      ["分类页签", "Categories", "カテゴリ", "카테고리"],
      ["套皮肤", "Skins", "スキン", "스킨"],
      ["云端同步", "Cloud sync", "クラウド同期", "클라우드 동기화"],
      ["本地", "Local", "ローカル", "로컬"],
      ["边缘节点", "Edge node", "エッジノード", "엣지 노드"],
      ["点击重播光轨", "Replay light trail", "光の軌跡を再生", "빛 궤적 다시 보기"],
      ["协议", "Protocol", "プロトコル", "프로토콜"],
      ["加密", "Encryption", "暗号化", "암호화"],
      ["同步", "Sync", "同期", "동기화"],
      ["KV 已绑定", "KV bound", "KV 接続済み", "KV 연결됨"],
      ["本地模式", "Local mode", "ローカルモード", "로컬 모드"],
      ["访问 IP", "Visitor IP", "アクセス IP", "접속 IP"],
      ["域名探针加载中…", "Loading domain probe…", "ドメインプローブ読込中…", "도메인 프로브 로딩 중…"],
      ["查看探针 →", "View probe →", "プローブを見る →", "프로브 보기 →"],
      ["打开面板 →", "Open panel →", "パネルを開く →", "패널 열기 →"],
      ["常用排序", "By usage", "利用頻度順", "사용 빈도순"],
      ["默认排序", "Default order", "デフォルト順", "기본 순서"],
      ["舒适布局", "Comfortable", "ゆったり", "넓은 레이아웃"],
      ["紧凑布局", "Compact", "コンパクト", "조밀한 레이아웃"],
      ["列表布局", "List", "リスト", "목록 레이아웃"],
      ["沉浸模式", "Immersive", "没入モード", "몰입 모드"],
      ["退出沉浸", "Exit immersive", "没入を終了", "몰입 종료"],
      ["清热度", "Clear heat", "頻度をクリア", "빈도 초기화"],
      ["已绑定 KV", "KV bound", "KV 接続済み", "KV 연결됨"],
      ["仅本地模式", "Local only", "ローカルのみ", "로컬 전용"],
      ["关于", "About", "概要", "소개"],
      ["状态", "Status", "ステータス", "상태"],
      ["更新日志", "Changelog", "更新履歴", "변경 기록"],
      ["＋收藏到 Sky Glob", "＋Save to Sky Glob", "＋Sky Glob に保存", "＋Sky Glob에 저장"],
      ["AI 与开发", "AI & Dev", "AI・開発", "AI·개발"],
      ["云与域名", "Cloud & Domains", "クラウド・ドメイン", "클라우드·도메인"],
      ["网络与代理", "Network & Proxy", "ネットワーク・プロキシ", "네트워크·프록시"],
      ["实用工具", "Utilities", "便利ツール", "유틸리티"],
      ["创作与灵感", "Creative", "創作・インスピレーション", "창작·영감"],
      ["全部", "All", "すべて", "전체"],
      ["收藏", "Favorites", "お気に入り", "즐겨찾기"],
      ["最近访问", "Recent", "最近のアクセス", "최근 방문"],
      ["搜索", "Search", "検索", "검색"],
      ["在线", "online", "オンライン", "온라인"],
      ["平均延迟", "avg latency", "平均遅延", "평균 지연"],
      ["节点", "nodes", "ノード", "노드"],
      ["平均 CPU", "avg CPU", "平均 CPU", "평균 CPU"],
      ["域名探针", "Domain probe", "ドメインプローブ", "도메인 프로브"],
      ["清新浅色", "Fresh Light", "フレッシュライト", "프레시 라이트"],
      ["暖金深空", "Golden Deep Space", "暖金ディープスペース", "골든 딥스페이스"],
      ["深海蓝", "Deep Ocean", "ディープオーシャン", "딥 오션"],
      ["翡翠森系", "Emerald Forest", "エメラルドフォレスト", "에메랄드 포레스트"],
      ["樱花粉", "Sakura Pink", "桜ピンク", "벚꽃 핑크"],
      ["紫夜霓虹", "Violet Neon", "紫夜ネオン", "바이올렛 네온"],
      ["落日橘", "Sunset Orange", "夕日オレンジ", "선셋 오렌지"],
      ["极简黑白", "Mono", "モノクロ", "모노"],
      ["赛博霓虹", "Cyber Neon", "サイバーネオン", "사이버 네온"],
      ["矩阵终端", "Matrix Terminal", "マトリックスターミナル", "매트릭스 터미널"],
      ["跟随系统", "Follow system", "システムに従う", "시스템 따르기"]
    ];
    var LANGS = ["zh", "en", "ja", "ko"];
    var stored = null;
    try { stored = localStorage.getItem("sky_glob_lang"); } catch (e) {}
    var lang = LANGS.indexOf(stored) >= 0 ? stored : (location.pathname === "/en" ? "en" : "zh");
    var originals = new WeakMap();
    var applying = false;

    function translateText(text, idx) {
      var out = text;
      for (var i = 0; i < DICT.length; i++) {
        if (out.indexOf(DICT[i][0]) >= 0) out = out.split(DICT[i][0]).join(DICT[i][idx]);
      }
      return out;
    }
    function apply() {
      var idx = LANGS.indexOf(lang);
      document.body.setAttribute("data-lang", lang);
      document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
      var sel = document.getElementById("langSelect");
      if (sel && sel.value !== lang) sel.value = lang;
      if (idx === 0) {
        // restore originals
        var walker0 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        var n0;
        while ((n0 = walker0.nextNode())) {
          if (originals.has(n0)) n0.nodeValue = originals.get(n0);
        }
        document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
          el.setAttribute("placeholder", el.getAttribute("data-i18n-ph"));
        });
        return;
      }
      applying = true;
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          var p = node.parentNode;
          if (!p || p.tagName === "SCRIPT" || p.tagName === "STYLE" || p.tagName === "OPTION") return NodeFilter.FILTER_REJECT;
          return /[\u4e00-\u9fff]/.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      });
      var nodes = [];
      var n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(function (node) {
        if (!originals.has(node)) originals.set(node, node.nodeValue);
        var translated = translateText(originals.get(node), idx);
        if (node.nodeValue !== translated) node.nodeValue = translated;
      });
      document.querySelectorAll("[placeholder]").forEach(function (el) {
        if (!el.hasAttribute("data-i18n-ph")) el.setAttribute("data-i18n-ph", el.getAttribute("placeholder"));
        el.setAttribute("placeholder", translateText(el.getAttribute("data-i18n-ph"), idx));
      });
      applying = false;
    }
    var timer = null;
    var observer = new MutationObserver(function () {
      if (applying || lang === "zh") return;
      clearTimeout(timer);
      timer = setTimeout(apply, 120);
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });

    var sel = document.getElementById("langSelect");
    if (sel) sel.addEventListener("change", function () {
      lang = sel.value;
      try { localStorage.setItem("sky_glob_lang", lang); } catch (e) {}
      apply();
    });
    apply();
    setTimeout(apply, 600);
    setTimeout(apply, 2000);
  })();
  </script>
</body>'''

rep('</body>', i18n, 'i18n-script')
open(p,'w',encoding='utf-8').write(s)
open('workspace/sky-glob-portal/code.js','w',encoding='utf-8').write(s)
print('i18n patched')
