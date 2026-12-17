# -*- coding: utf-8 -*-
import json, re
p='workspace/your_files/code.js'; s=open(p,encoding='utf-8').read()

# 1) language options
old='''          <option value="ko">한국어</option>'''
new='''          <option value="ko">한국어</option>
          <option value="fr">Français</option>
          <option value="de">Deutsch</option>
          <option value="es">Español</option>
          <option value="it">Italiano</option>
          <option value="pt">Português</option>
          <option value="ru">Русский</option>'''
assert old in s; s=s.replace(old,new,1)
s=s.replace('var LANGS = ["zh", "en", "ja", "ko"];','var LANGS = ["zh", "en", "ja", "ko", "fr", "de", "es", "it", "pt", "ru"];',1)
for lang,word in [("fr","CATÉGORIES"),("de","KATEGORIEN"),("es","CATEGORÍAS"),("it","CATEGORIE"),("pt","CATEGORIAS"),("ru","КАТЕГОРИИ")]:
    s=s.replace('body[data-lang="ko"] .toolbar::before { content: "카테고리"; }',
      'body[data-lang="ko"] .toolbar::before { content: "카테고리"; }\n    body[data-lang="%s"] .toolbar::before { content: "%s"; }'%(lang,word),1)

# EU translations for existing UI keys: zh -> [fr,de,es,it,pt,ru]
EU={
"把常用的互联网 · 收进一页":["Votre internet du quotidien, en une page","Ihr tägliches Internet auf einer Seite","Tu internet de cada día, en una página","Il tuo internet quotidiano, in una pagina","A sua internet do dia a dia, numa página","Ваш повседневный интернет — на одной странице"],
"把常用的互联网":["Votre internet du quotidien,","Ihr tägliches Internet,","Tu internet de cada día,","Il tuo internet quotidiano,","A sua internet do dia a dia,","Ваш повседневный интернет,"],
"收进一页。":["en une page.","auf einer Seite.","en una página.","in una pagina.","numa página.","на одной странице."],
"点击跳过":["Cliquer pour passer","Klicken zum Überspringen","Clic para saltar","Clicca per saltare","Clique para saltar","Нажмите, чтобы пропустить"],
"控制台":["Console","Konsole","Consola","Console","Consola","Консоль"],
"皮肤":["Thème","Design","Tema","Tema","Tema","Тема"],
"精选站点":["Sites sélectionnés","Ausgewählte Seiten","Sitios seleccionados","Siti selezionati","Sites selecionados","Отобранные сайты"],
"分类页签":["Catégories","Kategorien","Categorías","Categorie","Categorias","Категории"],
"套皮肤":["Thèmes","Designs","Temas","Temi","Temas","Тем"],
"云端同步":["Sync cloud","Cloud-Sync","Sync en la nube","Sync cloud","Sync na nuvem","Облачная синхронизация"],
"本地":["Local","Lokal","Local","Locale","Local","Локально"],
"边缘节点":["Nœud edge","Edge-Knoten","Nodo edge","Nodo edge","Nó edge","Edge-узел"],
"点击重播光轨":["Rejouer la traînée lumineuse","Lichtspur erneut abspielen","Reproducir estela de luz","Riproduci scia luminosa","Reproduzir rasto de luz","Повторить световой след"],
"协议":["Protocole","Protokoll","Protocolo","Protocollo","Protocolo","Протокол"],
"加密":["Chiffrement","Verschlüsselung","Cifrado","Crittografia","Encriptação","Шифрование"],
"同步":["Sync","Sync","Sync","Sync","Sync","Синхронизация"],
"KV 已绑定":["KV lié","KV verbunden","KV vinculado","KV collegato","KV ligado","KV подключён"],
"本地模式":["Mode local","Lokaler Modus","Modo local","Modalità locale","Modo local","Локальный режим"],
"访问 IP":["IP visiteur","Besucher-IP","IP del visitante","IP visitatore","IP do visitante","IP посетителя"],
"域名探针加载中…":["Chargement de la sonde de domaines…","Domain-Sonde lädt…","Cargando sonda de dominios…","Caricamento sonda domini…","A carregar sonda de domínios…","Загрузка зонда доменов…"],
"查看探针 →":["Voir la sonde →","Sonde ansehen →","Ver sonda →","Vedi sonda →","Ver sonda →","Открыть зонд →"],
"打开面板 →":["Ouvrir le panneau →","Panel öffnen →","Abrir panel →","Apri pannello →","Abrir painel →","Открыть панель →"],
"常用排序":["Par usage","Nach Nutzung","Por uso","Per utilizzo","Por uso","По использованию"],
"默认排序":["Ordre par défaut","Standardreihenfolge","Orden predeterminado","Ordine predefinito","Ordem padrão","Порядок по умолчанию"],
"舒适布局":["Confortable","Komfortabel","Cómodo","Comodo","Confortável","Просторно"],
"紧凑布局":["Compact","Kompakt","Compacto","Compatto","Compacto","Компактно"],
"列表布局":["Liste","Liste","Lista","Elenco","Lista","Список"],
"沉浸模式":["Immersif","Immersiv","Inmersivo","Immersivo","Imersivo","Погружение"],
"退出沉浸":["Quitter l'immersif","Immersiv beenden","Salir de inmersivo","Esci da immersivo","Sair do imersivo","Выйти из погружения"],
"清热度":["Effacer la fréquence","Häufigkeit löschen","Borrar frecuencia","Cancella frequenza","Limpar frequência","Сбросить частоту"],
"已绑定 KV":["KV lié","KV verbunden","KV vinculado","KV collegato","KV ligado","KV подключён"],
"仅本地模式":["Local uniquement","Nur lokal","Solo local","Solo locale","Apenas local","Только локально"],
"关于":["À propos","Info","Acerca de","Info","Sobre","О сайте"],
"状态":["Statut","Status","Estado","Stato","Estado","Статус"],
"更新日志":["Journal des modifications","Änderungsprotokoll","Registro de cambios","Registro modifiche","Registo de alterações","Журнал изменений"],
"＋收藏到 Sky Glob":["＋Enregistrer dans Sky Glob","＋In Sky Glob speichern","＋Guardar en Sky Glob","＋Salva in Sky Glob","＋Guardar no Sky Glob","＋Сохранить в Sky Glob"],
"AI 与开发":["IA & Dev","KI & Entwicklung","IA y desarrollo","IA e sviluppo","IA e desenvolvimento","ИИ и разработка"],
"云与域名":["Cloud & Domaines","Cloud & Domains","Nube y dominios","Cloud e domini","Nuvem e domínios","Облако и домены"],
"网络与代理":["Réseau & Proxy","Netzwerk & Proxy","Red y proxy","Rete e proxy","Rede e proxy","Сеть и прокси"],
"实用工具":["Utilitaires","Werkzeuge","Utilidades","Strumenti","Utilitários","Инструменты"],
"创作与灵感":["Créatif","Kreativ","Creativo","Creatività","Criativo","Творчество"],
"全部":["Tout","Alle","Todo","Tutto","Tudo","Все"],
"收藏":["Favoris","Favoriten","Favoritos","Preferiti","Favoritos","Избранное"],
"最近访问":["Récents","Zuletzt besucht","Recientes","Recenti","Recentes","Недавние"],
"搜索":["Rechercher","Suchen","Buscar","Cerca","Pesquisar","Поиск"],
"在线":["en ligne","online","en línea","online","online","онлайн"],
"平均延迟":["latence moy.","Ø Latenz","latencia media","latenza media","latência média","средняя задержка"],
"节点":["nœuds","Knoten","nodos","nodi","nós","узлов"],
"平均 CPU":["CPU moy.","Ø CPU","CPU media","CPU media","CPU média","средний CPU"],
"域名探针":["Sonde de domaines","Domain-Sonde","Sonda de dominios","Sonda domini","Sonda de domínios","Зонд доменов"],
"清新浅色":["Clair frais","Frisch hell","Claro fresco","Chiaro fresco","Claro fresco","Свежий светлый"],
"暖金深空":["Or profond","Warmes Gold","Oro profundo","Oro profondo","Ouro profundo","Тёплое золото"],
"深海蓝":["Océan profond","Tiefsee-Blau","Océano profundo","Oceano profondo","Oceano profundo","Глубокий океан"],
"翡翠森系":["Forêt d'émeraude","Smaragdwald","Bosque esmeralda","Foresta smeraldo","Floresta esmeralda","Изумрудный лес"],
"樱花粉":["Rose sakura","Sakura-Rosa","Rosa sakura","Rosa sakura","Rosa sakura","Розовая сакура"],
"紫夜霓虹":["Néon violet","Violett-Neon","Neón violeta","Neon viola","Néon violeta","Фиолетовый неон"],
"落日橘":["Orange couchant","Sonnenuntergang-Orange","Naranja atardecer","Arancio tramonto","Laranja pôr do sol","Закатный оранжевый"],
"极简黑白":["Mono","Mono","Mono","Mono","Mono","Моно"],
"赛博霓虹":["Néon cyber","Cyber-Neon","Neón ciber","Neon cyber","Néon ciber","Кибер-неон"],
"矩阵终端":["Terminal Matrix","Matrix-Terminal","Terminal Matrix","Terminale Matrix","Terminal Matrix","Терминал Matrix"],
"跟随系统":["Suivre le système","System folgen","Seguir sistema","Segui sistema","Seguir sistema","Как в системе"],
}
# append EU columns to existing DICT rows by parsing rows
def extend(m):
    row=json.loads(m.group(0))
    zh=row[0]
    if zh in EU and len(row)==4:
        row=row+EU[zh]
        return json.dumps(row,ensure_ascii=False)
    if len(row)==4 and zh.startswith('Sky Glob 是运行'):
        row=row+["Sky Glob est un portail de navigation personnel sur le réseau edge de Cloudflare : IA & dev, cloud & domaines, réseau & proxy, utilitaires et inspiration créative, le tout en une page. Chaque site est vérifié en direct, favoris et fréquence se synchronisent, 11 thèmes au choix — ouvrez et partez.",
        "Sky Glob ist ein persönliches Navigationsportal im Cloudflare-Edge-Netzwerk: KI & Entwicklung, Cloud & Domains, Netzwerk & Proxy, Werkzeuge und kreative Inspiration auf einer Seite. Alle Seiten live geprüft, Favoriten und Nutzung synchronisiert, 11 Designs — öffnen und los.",
        "Sky Glob es un portal de navegación personal en la red edge de Cloudflare: IA y desarrollo, nube y dominios, red y proxy, utilidades e inspiración creativa en una página. Sitios verificados en vivo, favoritos y frecuencia sincronizados, 11 temas — abre y listo.",
        "Sky Glob è un portale di navigazione personale sulla rete edge di Cloudflare: IA e sviluppo, cloud e domini, rete e proxy, strumenti e ispirazione creativa in una pagina. Siti verificati dal vivo, preferiti e frequenza sincronizzati, 11 temi — apri e vai.",
        "Sky Glob é um portal de navegação pessoal na rede edge da Cloudflare: IA e desenvolvimento, nuvem e domínios, rede e proxy, utilitários e inspiração criativa numa página. Sites verificados ao vivo, favoritos e frequência sincronizados, 11 temas — abra e vá.",
        "Sky Glob — личный навигационный портал в edge-сети Cloudflare: ИИ и разработка, облако и домены, сеть и прокси, инструменты и творческое вдохновение на одной странице. Сайты проверены вживую, избранное и частота синхронизируются, 11 тем — откройте и вперёд."]
        return json.dumps(row,ensure_ascii=False)
    if len(row)==4 and zh.startswith('搜索站点'):
        row=row+["Rechercher des sites (initiales pinyin, commandes !gh), Entrée ouvre le premier résultat","Seiten suchen (Pinyin-Initialen, !gh-Befehle), Enter öffnet das erste Ergebnis","Buscar sitios (iniciales pinyin, comandos !gh), Enter abre el primer resultado","Cerca siti (iniziali pinyin, comandi !gh), Invio apre il primo risultato","Pesquisar sites (iniciais pinyin, comandos !gh), Enter abre o primeiro resultado","Поиск сайтов (инициалы пиньинь, команды !gh), Enter открывает первый результат"]
        return json.dumps(row,ensure_ascii=False)
    return m.group(0)
s=re.sub(r'\["(?:[^"\\]|\\.)*"(?:,\s*"(?:[^"\\]|\\.)*"){3}\]',extend,s)

open(p,'w',encoding='utf-8').write(s)
open('workspace/sky-glob-portal/code.js','w',encoding='utf-8').write(s)
print('eu ui extended')
