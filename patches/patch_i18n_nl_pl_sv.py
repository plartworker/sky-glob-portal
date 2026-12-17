# -*- coding: utf-8 -*-
"""Append nl/pl/sv columns to Sky Glob i18n DICT. Mapping keyed by English (index 1)."""
import json, re, shutil

# en -> [nl, pl, sv]
T = {
"Your everyday internet, on one page": ["Je dagelijkse internet, op één pagina","Twój codzienny internet na jednej stronie","Ditt dagliga internet, på en sida"],
"Your everyday internet,": ["Je dagelijkse internet,","Twój codzienny internet,","Ditt dagliga internet,"],
"on one page.": ["op één pagina.","na jednej stronie.","på en sida."],
"Sky Glob is a personal navigation portal on Cloudflare's edge network: AI & dev, cloud & domains, network & proxy, utilities and creative inspiration, all on one page. Every site is live-checked, stars and heat sync to the cloud, and 11 skins switch freely — open and go.":
["Sky Glob is een persoonlijk navigatieportaal op het edge-netwerk van Cloudflare: AI & ontwikkeling, cloud & domeinen, netwerk & proxy, tools en creatieve inspiratie, alles op één pagina. Elke site is live gecontroleerd, sterren en gebruik synchroniseren naar de cloud en 11 thema's wisselen vrij — open en ga.",
"Sky Glob to osobisty portal nawigacyjny w sieci edge Cloudflare: AI i programowanie, chmura i domeny, sieć i proxy, narzędzia i kreatywna inspiracja — wszystko na jednej stronie. Każda strona jest sprawdzana na żywo, gwiazdki i częstotliwość synchronizują się z chmurą, a 11 motywów można dowolnie zmieniać — otwórz i działaj.",
"Sky Glob är en personlig navigationsportal på Cloudflares edge-nätverk: AI & utveckling, moln & domäner, nätverk & proxy, verktyg och kreativ inspiration, allt på en sida. Varje webbplats kontrolleras live, stjärnor och användning synkas till molnet och 11 teman kan bytas fritt — öppna och kör."],
"Search sites (pinyin initials, !gh commands), Enter opens the first result": ["Zoek sites (pinyin-initialen, !gh-commando's), Enter opent het eerste resultaat","Szukaj stron (inicjały pinyin, komendy !gh), Enter otwiera pierwszy wynik","Sök webbplatser (pinyin-initialer, !gh-kommandon), Enter öppnar första resultatet"],
"Click to skip": ["Klik om over te slaan","Kliknij, aby pominąć","Klicka för att hoppa över"],
"Console": ["Console","Konsola","Konsol"],
"Theme": ["Thema","Motyw","Tema"],
"Curated sites": ["Geselecteerde sites","Wybrane strony","Utvalda webbplatser"],
"Categories": ["Categorieën","Kategorie","Kategorier"],
"Skins": ["Thema's","Motywy","Teman"],
"Cloud sync": ["Cloudsynchronisatie","Synchronizacja z chmurą","Molnsynk"],
"Local": ["Lokaal","Lokalnie","Lokalt"],
"Edge node": ["Edge-knoop","Węzeł edge","Edge-nod"],
"Replay light trail": ["Lichtspoor opnieuw afspelen","Odtwórz smugę światła","Spela upp ljusspåret igen"],
"Protocol": ["Protocol","Protokół","Protokoll"],
"Encryption": ["Versleuteling","Szyfrowanie","Kryptering"],
"Sync": ["Sync","Sync","Synk"],
"KV bound": ["KV gekoppeld","KV połączone","KV anslutet"],
"Local mode": ["Lokale modus","Tryb lokalny","Lokalt läge"],
"Visitor IP": ["Bezoekers-IP","IP odwiedzającego","Besökar-IP"],
"Loading domain probe…": ["Domeinprobe laden…","Ładowanie sondy domen…","Laddar domänsond…"],
"View probe →": ["Bekijk probe →","Zobacz sondę →","Visa sond →"],
"Open panel →": ["Open paneel →","Otwórz panel →","Öppna panel →"],
"By usage": ["Op gebruik","Według użycia","Efter användning"],
"Default order": ["Standaardvolgorde","Domyślna kolejność","Standardordning"],
"Comfortable": ["Ruim","Wygodny","Bekväm"],
"Compact": ["Compact","Kompaktowy","Kompakt"],
"List": ["Lijst","Lista","Lista"],
"Immersive": ["Immersief","Immersyjny","Immersiv"],
"Exit immersive": ["Immersief verlaten","Wyjdź z trybu immersyjnego","Avsluta immersivt"],
"Clear heat": ["Gebruik wissen","Wyczyść częstotliwość","Rensa användning"],
"Local only": ["Alleen lokaal","Tylko lokalnie","Endast lokalt"],
"About": ["Over","O stronie","Om"],
"Status": ["Status","Status","Status"],
"Changelog": ["Wijzigingslog","Dziennik zmian","Ändringslogg"],
"＋Save to Sky Glob": ["＋Opslaan in Sky Glob","＋Zapisz w Sky Glob","＋Spara till Sky Glob"],
"AI & Dev": ["AI & Ontwikkeling","AI i programowanie","AI & utveckling"],
"Cloud & Domains": ["Cloud & Domeinen","Chmura i domeny","Moln & domäner"],
"Network & Proxy": ["Netwerk & Proxy","Sieć i proxy","Nätverk & proxy"],
"Utilities": ["Tools","Narzędzia","Verktyg"],
"Creative": ["Creatief","Kreatywność","Kreativt"],
"All": ["Alles","Wszystko","Alla"],
"Favorites": ["Favorieten","Ulubione","Favoriter"],
"Recent": ["Recent","Ostatnie","Senaste"],
"Search": ["Zoeken","Szukaj","Sök"],
"online": ["online","online","online"],
"avg latency": ["gem. latentie","śr. opóźnienie","gen. latens"],
"nodes": ["knopen","węzłów","noder"],
"avg CPU": ["gem. CPU","śr. CPU","gen. CPU"],
"Domain probe": ["Domeinprobe","Sonda domen","Domänsond"],
"Fresh Light": ["Fris licht","Świeża jasność","Fräscht ljust"],
"Golden Deep Space": ["Gouden diepe ruimte","Złota głęboka przestrzeń","Gyllene djupa rymden"],
"Deep Ocean": ["Diepe oceaan","Głęboki ocean","Djupa oceanen"],
"Emerald Forest": ["Smaragdbos","Szmaragdowy las","Smaragdskog"],
"Sakura Pink": ["Sakura-roze","Róż sakury","Sakura-rosa"],
"Violet Neon": ["Violet neon","Fioletowy neon","Violett neon"],
"Sunset Orange": ["Zonsondergang-oranje","Pomarańcz zachodu słońca","Solnedgångsorange"],
"Mono": ["Mono","Mono","Mono"],
"Cyber Neon": ["Cyberneon","Cyber-neon","Cyberneon"],
"Matrix Terminal": ["Matrix-terminal","Terminal Matrix","Matrix-terminal"],
"Follow system": ["Systeem volgen","Zgodnie z systemem","Följ systemet"],
"Light, fast, reachable anywhere": ["Licht, snel, overal bereikbaar","Lekki, szybki, dostępny wszędzie","Lätt, snabb, nåbar överallt"],
"Late night": ["Late avond","Późna noc","Sen kväll"],
"Good morning": ["Goedemorgen","Dzień dobry","God morgon"],
"Good noon": ["Goedemiddag","Dzień dobry","God middag"],
"Good afternoon": ["Goedemiddag","Dzień dobry","God eftermiddag"],
"Good evening": ["Goedenavond","Dobry wieczór","God kväll"],
"No starred sites yet — click ☆ on a card to pin it.": ["Nog geen favorieten — klik op ☆ op een kaart om vast te zetten.","Brak ulubionych — kliknij ☆ na karcie, aby przypiąć.","Inga favoriter ännu — klicka på ☆ på ett kort för att fästa."],
"No matching bookmarks — press Enter to search the web.": ["Geen overeenkomende bladwijzers — druk op Enter om op het web te zoeken.","Brak pasujących zakładek — naciśnij Enter, aby szukać w sieci.","Inga matchande bokmärken — tryck Enter för att söka på webben."],
"Remove favorite": ["Favoriet verwijderen","Usuń z ulubionych","Ta bort favorit"],
"Star & pin": ["Ster & vastzetten","Oznacz i przypnij","Stjärnmärk & fäst"],
"KV Cloud Admin": ["KV-cloudbeheer","Administracja chmury KV","KV-molnadmin"],
"Cloud storage enabled": ["Cloudopslag ingeschakeld","Przechowywanie w chmurze włączone","Molnlagring aktiverad"],
"KV not bound": ["KV niet gekoppeld","KV niepołączone","KV ej anslutet"],
"local only": ["alleen lokaal","tylko lokalnie","endast lokalt"],
"Admin password": ["Beheerderswachtwoord","Hasło administratora","Adminlösenord"],
"Configured": ["Geconfigureerd","Skonfigurowano","Konfigurerad"],
"Not configured": ["Niet geconfigureerd","Nieskonfigurowano","Ej konfigurerad"],
"Sync favorites & heat": ["Favorieten & gebruik synchroniseren","Synchronizuj ulubione i częstotliwość","Synka favoriter & användning"],
"Push local to KV": ["Lokaal naar KV pushen","Wyślij lokalne do KV","Skicka lokalt till KV"],
"Pull from KV": ["Van KV ophalen","Pobierz z KV","Hämta från KV"],
"Full config JSON (saving writes to KV)": ["Volledige configuratie-JSON (opslaan schrijft naar KV)","Pełna konfiguracja JSON (zapis do KV)","Fullständig konfigurations-JSON (sparande skriver till KV)"],
"Save to KV": ["Opslaan in KV","Zapisz w KV","Spara till KV"],
"Close": ["Sluiten","Zamknij","Stäng"],
"Quick add bookmark": ["Bladwijzer snel toevoegen","Szybkie dodawanie zakładki","Lägg till bokmärke snabbt"],
"Usage stats": ["Gebruiksstatistieken","Statystyki użycia","Användningsstatistik"],
"Integrations & security": ["Integraties & beveiliging","Integracje i bezpieczeństwo","Integrationer & säkerhet"],
"Export config": ["Configuratie exporteren","Eksportuj konfigurację","Exportera konfiguration"],
"Import config": ["Configuratie importeren","Importuj konfigurację","Importera konfiguration"],
"Check all sites": ["Alle sites controleren","Sprawdź wszystkie strony","Kontrollera alla webbplatser"],
"Log in": ["Inloggen","Zaloguj się","Logga in"],
"Title": ["Titel","Tytuł","Titel"],
"Description": ["Beschrijving","Opis","Beskrivning"],
"Category": ["Categorie","Kategoria","Kategori"],
"Insert": ["Invoegen","Wstaw","Infoga"],
"Reset": ["Resetten","Resetuj","Återställ"],
"Test": ["Testen","Testuj","Testa"],
"Save settings": ["Instellingen opslaan","Zapisz ustawienia","Spara inställningar"],
"Gemini prompt debugging, API keys & multimodal experiments": ["Gemini-promptdebuggen, API-sleutels & multimodale experimenten","Debugowanie promptów Gemini, klucze API i eksperymenty multimodalne","Gemini-promptfelsökning, API-nycklar & multimodala experiment"],
"Grok model API docs, usage & console": ["Grok-model-API-documentatie, gebruik & console","Dokumentacja API Grok, użycie i konsola","Grok-modellens API-dokumentation, användning & konsol"],
"OpenAI chat, code & multimodal assistant": ["OpenAI-assistent voor chat, code & multimodaal","Asystent OpenAI: czat, kod i multimodalność","OpenAI-assistent för chatt, kod & multimodalt"],
"Anthropic assistant for long text, code & analysis": ["Anthropic-assistent voor lange teksten, code & analyse","Asystent Anthropic do długich tekstów, kodu i analizy","Anthropic-assistent för långa texter, kod & analys"],
"Chinese LLM chat & API platform": ["Chinees LLM-chat- & API-platform","Chińska platforma czatu LLM i API","Kinesisk LLM-chatt- & API-plattform"],
"Code hosting, open-source tracking & release search": ["Codehosting, open-source-tracking & releasezoeken","Hosting kodu, śledzenie open source i wyszukiwanie wydań","Kodhosting, open source-spårning & releasesökning"],
"Online regex tester with group highlighting & syntax reference": ["Online regex-tester met groepsmarkering & syntaxreferentie","Tester regex online z podświetlaniem grup i referencją składni","Online-regex-testare med gruppmärkning & syntaxreferens"],
"Online JSON formatting, validation, minifying & conversion": ["Online JSON opmaken, valideren, minificeren & converteren","Formatowanie, walidacja, minifikacja i konwersja JSON online","Online JSON-formatering, validering, minifiering & konvertering"],
"Online JavaScript obfuscation & anti-reverse protection": ["Online JavaScript-obfuscatie & anti-reverse-bescherming","Obfuskacja JavaScript online i ochrona przed inżynierią wsteczną","Online JavaScript-obfuskering & anti-reverse-skydd"],
"Lightweight JS obfuscator running locally in your browser": ["Lichte JS-obfuscator die lokaal in je browser draait","Lekki obfuskator JS działający lokalnie w przeglądarce","Lätt JS-obfuskator som körs lokalt i webbläsaren"],
"DNS, Workers edge scripts & SSL/TLS policies": ["DNS, Workers-edge-scripts & SSL/TLS-beleid","DNS, skrypty edge Workers i polityki SSL/TLS","DNS, Workers edge-skript & SSL/TLS-policyer"],
"VPS instances, network config & host resources": ["VPS-instanties, netwerkconfiguratie & hostbronnen","Instancje VPS, konfiguracja sieci i zasoby hosta","VPS-instanser, nätverkskonfiguration & värdresurser"],
"Compute Engine, API services & project billing": ["Compute Engine, API-services & projectfacturering","Compute Engine, usługi API i rozliczenia projektów","Compute Engine, API-tjänster & projektfakturering"],
"Lightweight hosting, backend services & config": ["Lichte hosting, backend-services & configuratie","Lekki hosting, usługi backend i konfiguracja","Lätt hosting, backendtjänster & konfiguration"],
"Frontend builds, previews & global deployment": ["Frontend-builds, previews & wereldwijde deployment","Buildy frontend, podglądy i globalne wdrożenia","Frontendbyggen, förhandsvisningar & global distribution"],
"Domain DNS, renewals & record management": ["Domein-DNS, verlengingen & recordbeheer","DNS domen, odnowienia i zarządzanie rekordami","Domän-DNS, förnyelser & posthantering"],
"Domain registration, billing & DNS console": ["Domeinregistratie, facturering & DNS-console","Rejestracja domen, rozliczenia i konsola DNS","Domänregistrering, fakturering & DNS-konsol"],
"Free subdomains like loc.cc, NS & DNSSEC management": ["Gratis subdomeinen zoals loc.cc, NS- & DNSSEC-beheer","Darmowe subdomeny jak loc.cc, zarządzanie NS i DNSSEC","Gratis subdomäner som loc.cc, NS- & DNSSEC-hantering"],
"Domain Probe (self-hosted)": ["Domeinprobe (zelf gehost)","Sonda domen (własna)","Domänsond (egenhostad)"],
"Self-hosted domain availability & layered latency monitoring": ["Zelf gehoste monitoring van domeinbeschikbaarheid & gelaagde latentie","Własny monitoring dostępności domen i opóźnień warstwowych","Egenhostad övervakning av domäntillgänglighet & skiktad latens"],
"Nezha Panel (self-hosted)": ["Nezha-paneel (zelf gehost)","Panel Nezha (własny)","Nezha-panel (egenhostad)"],
"Self-hosted server monitoring: node status & traffic": ["Zelf gehoste servermonitoring: knoopstatus & verkeer","Własny monitoring serwerów: status węzłów i ruch","Egenhostad serverövervakning: nodstatus & trafik"],
"IP Coffee Purity": ["IP Coffee-zuiverheid","Czystość IP Coffee","IP Coffee-renhet"],
"IP origin, nativeness, purity score & risk checks": ["IP-herkomst, native karakter, zuiverheidsscore & risicocontroles","Pochodzenie IP, natywność, wynik czystości i kontrole ryzyka","IP-ursprung, nativitet, renhetspoäng & riskkontroller"],
"ACL4SSR Subscription Converter": ["ACL4SSR-abonnementsconverter","Konwerter subskrypcji ACL4SSR","ACL4SSR-prenumerationskonverterare"],
"Online subscription format conversion for Clash / V2Ray / Surge": ["Online conversie van abonnementsformaten voor Clash / V2Ray / Surge","Konwersja formatów subskrypcji online dla Clash / V2Ray / Surge","Online-konvertering av prenumerationsformat för Clash / V2Ray / Surge"],
"Generate subscription links & short URLs with remote rules": ["Genereer abonnementslinks & korte URL's met externe regels","Generuj linki subskrypcji i krótkie URL-e z regułami zdalnymi","Generera prenumerationslänkar & korta URL:er med fjärrregler"],
"Open-source subscription conversion engine, self-hostable": ["Open-source conversie-engine voor abonnementen, zelf te hosten","Silnik konwersji subskrypcji open source, do samodzielnego hostingu","Open source-motor för prenumerationskonvertering, egenhostbar"],
"Dynu Port Check": ["Dynu-poortcontrole","Sprawdzanie portów Dynu","Dynu-portkontroll"],
"Check public IP, port connectivity & forwarding": ["Controleer publiek IP, poortconnectiviteit & forwarding","Sprawdź publiczne IP, łączność portów i przekierowanie","Kontrollera publikt IP, portanslutning & vidarebefordran"],
"Ping / MTR / TCP / DNS / BGP tests from 170+ global nodes": ["Ping- / MTR- / TCP- / DNS- / BGP-tests vanaf 170+ wereldwijde knopen","Testy Ping / MTR / TCP / DNS / BGP z ponad 170 węzłów na świecie","Ping- / MTR- / TCP- / DNS- / BGP-tester från 170+ globala noder"],
"ASN, routing & BGP prefix lookup": ["ASN-, routing- & BGP-prefixlookup","Wyszukiwanie ASN, routingu i prefiksów BGP","ASN-, routing- & BGP-prefixuppslag"],
"S.EE Image Host (ex SM.MS)": ["S.EE-beeldhosting (voorheen SM.MS)","Hosting obrazów S.EE (dawniej SM.MS)","S.EE-bildhosting (tidigare SM.MS)"],
"SM.MS moved to S.EE: image hosting, hotlinks & file sharing": ["SM.MS verhuisde naar S.EE: beeldhosting, hotlinks & bestandsdeling","SM.MS przeniesiono do S.EE: hosting obrazów, hotlinki i udostępnianie plików","SM.MS flyttade till S.EE: bildhosting, hotlinks & fildelning"],
"Free image hosting with one-click hotlinks & embed codes": ["Gratis beeldhosting met hotlinks & embedcodes in één klik","Darmowy hosting obrazów z hotlinkami i kodami osadzania jednym kliknięciem","Gratis bildhosting med hotlinks & inbäddningskoder med ett klick"],
"Public temporary numbers for SMS, for testing & quick verification": ["Openbare tijdelijke nummers voor sms, testen & snelle verificatie","Publiczne tymczasowe numery do SMS, testów i szybkiej weryfikacji","Publika tillfälliga nummer för SMS, testning & snabb verifiering"],
"Temporary numbers in many regions & online SMS codes": ["Tijdelijke nummers in veel regio's & online sms-codes","Tymczasowe numery w wielu regionach i kody SMS online","Tillfälliga nummer i många regioner & SMS-koder online"],
"Swiss-army tool for encoding, crypto, hashing & data conversion": ["Zwitsers zakmes voor codering, crypto, hashing & dataconversie","Scyzoryk do kodowania, kryptografii, haszowania i konwersji danych","Schweizisk armékniv för kodning, krypto, hashning & datakonvertering"],
"Everyday dev tools running locally in your browser": ["Dagelijkse dev-tools die lokaal in je browser draaien","Codzienne narzędzia dev działające lokalnie w przeglądarce","Vardagliga dev-verktyg som körs lokalt i webbläsaren"],
"Online PNG / JPEG / WebP / AVIF compression": ["Online PNG- / JPEG- / WebP- / AVIF-compressie","Kompresja PNG / JPEG / WebP / AVIF online","Online-komprimering av PNG / JPEG / WebP / AVIF"],
"AI music creation & rhythm/style inspiration": ["AI-muziekcreatie & ritme-/stijlinspiratie","Tworzenie muzyki AI i inspiracja rytmem/stylem","AI-musikskapande & rytm-/stilinspiration"],
"AI music generation & songwriting": ["AI-muziekgeneratie & songwriting","Generowanie muzyki AI i pisanie piosenek","AI-musikgenerering & låtskrivande"],
"AI image generation & style exploration": ["AI-beeldgeneratie & stijlverkenning","Generowanie obrazów AI i eksploracja stylów","AI-bildgenerering & stilutforskning"],
"Hand-drawn style whiteboard & architecture sketches": ["Whiteboard in handgetekende stijl & architectuurschetsen","Tablica w stylu rysunku odręcznego i szkice architektury","Whiteboard i handritad stil & arkitekturskisser"],
"Photoshop alternative in the browser, online photo editing": ["Photoshop-alternatief in de browser, online fotobewerking","Alternatywa dla Photoshopa w przeglądarce, edycja zdjęć online","Photoshop-alternativ i webbläsaren, fotoredigering online"],
"Web time machine & free digital library": ["Webtijdmachine & gratis digitale bibliotheek","Maszyna czasu sieci i darmowa biblioteka cyfrowa","Webbtidsmaskin & gratis digitalt bibliotek"],
}

p = 'workspace/your_files/code.js'
s = open(p, encoding='utf-8').read()

# options
old = '<option value="ru">Русский</option>'
assert old in s and 'value="nl"' not in s
s = s.replace(old, old + '\n          <option value="nl">Nederlands</option>\n          <option value="pl">Polski</option>\n          <option value="sv">Svenska</option>', 1)
s = s.replace('var LANGS = ["zh", "en", "ja", "ko", "fr", "de", "es", "it", "pt", "ru"];',
              'var LANGS = ["zh", "en", "ja", "ko", "fr", "de", "es", "it", "pt", "ru", "nl", "pl", "sv"];', 1)
for lang, word in [("nl","CATEGORIEËN"),("pl","KATEGORIE"),("sv","KATEGORIER")]:
    anchor = 'body[data-lang="ru"] .toolbar::before { content: "КАТЕГОРИИ"; }'
    assert anchor in s
    s = s.replace(anchor, anchor + '\n    body[data-lang="%s"] .toolbar::before { content: "%s"; }' % (lang, word), 1)

# extend DICT rows
start = s.index('var DICT = [')
end = s.index('\n    ];', start)
block = s[start:end]
missing, count = [], 0
def repl(m):
    global count
    try:
        row = json.loads(m.group(0))
    except Exception:
        return m.group(0)
    if not (isinstance(row, list) and len(row) == 10):
        return m.group(0)
    en = row[1]
    if en not in T:
        missing.append(en); return m.group(0)
    count += 1
    return json.dumps(row + T[en], ensure_ascii=False)
new_block = re.sub(r'\[(?:"(?:[^"\\]|\\.)*"(?:,\s*"(?:[^"\\]|\\.)*")*)\]', repl, block)
assert not missing, "missing translations: %r" % missing
s = s[:start] + new_block + s[end:]
open(p, 'w', encoding='utf-8').write(s)
shutil.copyfile(p, 'workspace/sky-glob-portal/code.js')
print('rows extended:', count)
