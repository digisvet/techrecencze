const fs = require('fs');
const path = require('path');

const REVIEWS_DIR = path.join(__dirname, '../content/reviews');

// Ensure directory exists
if (!fs.existsSync(REVIEWS_DIR)) {
    fs.mkdirSync(REVIEWS_DIR, { recursive: true });
}

// 30 sample articles database
const articles = [
  // CHYTRÁ DOMÁCNOST
  {
    title: "Recenze: Apple HomePod 2. generace – Srdce chytré domácnosti",
    slug: "apple-homepod-2-recenze",
    date: "2026-05-15T10:00:00Z",
    category: "Chytrá Domácnost",
    description: "Detailní pohled na novou generaci chytrého reproduktoru od Applu. Jak si vede v testu zvuku a automatizace?",
    rating: 4.7,
    affiliate_link: "https://www.alza.cz/apple-homepod-2-generace-cerny-d7637494.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Vynikající zvukový výkon", "Integrace s Apple ekosystémem", "Elegantní minimalistický design"],
    cons: ["Vyšší cena", "Omezená funkčnost pro uživatele Androidu"],
    content: `Apple HomePod 2. generace přináší řadu vylepšení oproti svému předchůdci. Design zůstává velmi podobný – elegantní válcovité tělo potažené speciální síťovinou, která skvěle doplňuje moderní interiér. Horní dotyková plocha nyní svítí celoplošně, což dodává zařízení futuristický vzhled při interakci se Siri.

### Zvukový výkon
Zvuk je to, kde HomePod 2. generace opravdu exceluje. Apple přepracoval vnitřní akustiku, která nyní obsahuje jeden basový reproduktor a pět výškových reproduktorů. Díky pokročilému procesoru Apple S7 a internímu kalibračnímu mikrofonu se zvuk automaticky přizpůsobuje geometrii místnosti. Basy jsou hluboké, ale čisté, a výšky jsou krystalicky čisté. Prostorový zvuk s podporou Dolby Atmos je při propojení s Apple TV naprosto ohromující.

### Chytrá domácnost a Matter
HomePod 2 funguje jako centrální Hub pro vaši chytrou domácnost. Nově obsahuje senzory teploty a vlhkosti vzduchu, což umožňuje vytvářet automatizace přímo v aplikaci Domácnost (Home). Důležitým upgradem je plná podpora protokolu Matter přes Thread, což zaručuje kompatibilitu se širokou škálou zařízení napříč různými ekosystémy.`
  },
  {
    title: "Recenze: Chytrý termostat Netatmo – Jak ušetřit 30 % za topení",
    slug: "netatmo-chytry-termostat-recenze",
    date: "2026-05-12T14:30:00Z",
    category: "Chytrá Domácnost",
    description: "Testovali jsme jeden z nejoblíbenějších chytrých termostatů na českém trhu. Vyplatí se investice?",
    rating: 4.8,
    affiliate_link: "https://www.alza.cz/netatmo-thermostat-d2221650.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Jednoduchá instalace", "Intuitivní mobilní aplikace", "Prokazatelná úspora energie"],
    cons: ["Design displeje působí trochu zastarale"],
    content: `Chytrý termostat Netatmo od známého designéra Philippe Starcka je stálicí na trhu. Jeho hlavním cílem je regulovat teplotu ve vaší domácnosti na základě vašeho denního režimu a ušetřit nemalé náklady na vytápění.

### Instalace a nastavení
Instalace je překvapivě snadná a většina uživatelů ji zvládne sama podle přehledného video návodu. Termostat lze připojit buď bezdrátově, nebo přímo ke kotli. Po spárování s aplikací Energy projdete krátkým dotazníkem o vašich zvycích, na základě kterého Netatmo vytvoří počáteční harmonogram vytápění.

### Praktické zkušenosti a úspora
Netatmo se učí tepelné vlastnosti vašeho domu. Trvá mu zhruba dva týdny, než dokonale pochopí, jak rychle se místnosti ohřívají a chladnou. Poté spouští topení s předstihem, aby v požadovaný čas byla v domě přesně nastavená teplota. Mobilní aplikace nabízí detailní grafy spotřeby a porovnání s předchozími obdobími, což pomáhá optimalizovat chování celé rodiny.`
  },
  {
    title: "Srovnání: Robotické vysavače Roborock S8 vs. Roomba J7",
    slug: "srovnani-roborock-s8-roomba-j7",
    date: "2026-05-08T09:15:00Z",
    category: "Chytrá Domácnost",
    description: "Souboj titánů v oblasti robotického úklidu. Který z nich lépe vysává a vytírá?",
    rating: 4.9,
    affiliate_link: "https://www.allegro.cz",
    affiliate_button_text: "Srovnat na Allegro.cz",
    pros: ["Roborock má lepší laserovou navigaci", "Roomba vyniká v detekci a vyhýbání se překážkám", "Špičková mobilní rozhraní"],
    cons: ["Oba modely patří do nejvyšší cenové kategorie"],
    content: `Robotické vysavače se staly nepostradatelnými pomocníky. V tomto srovnání se podíváme na dva aktuální krále trhu – Roborock S8 a iRobot Roomba J7. Oba slibují dokonalý úklid, ale každý na to jde trochu jinak.

### Navigace a vyhýbání se překážkám
Roborock S8 využívá osvědčenou technologii LiDAR (laser), která funguje skvěle i v naprosté tmě. Rychle zmapuje byt a jeho pohyb je vysoce systematický. Roomba J7 se spoléhá na přední kameru s osvětlením a pokročilé AI rozpoznávání. Roomba má navrch v detekci malých překážek – kabelů, zapomenutých hraček nebo dokonce exkrementů domácích mazlíčků, kterým se spolehlivě vyhne.

### Výkon vysávání a mopování
Roborock S8 nabízí extrémní sací výkon 6000 Pa a duální gumové kartáče, které minimalizují namotávání vlasů. V oblasti vytírání Roborock dominuje díky sonickému mopu VibraRise, který vibruje rychlostí 3000krát za minutu a dokáže se přizvednout na kobercích. Roomba J7 vysává výborně, zejména na kobercích díky patentovaným dvěma proti sobě rotujícím gumovým kartáčům, ale její mopovací varianta (J7+) nedosahuje takové intenzity přítlaku jako Roborock.`
  },
  {
    title: "Recenze: Chytré osvětlení Philips Hue Starter Kit",
    slug: "philips-hue-starter-kit-recenze",
    date: "2026-05-02T11:00:00Z",
    category: "Chytrá Domácnost",
    description: "Základní kámen každé chytré domácnosti. Proč je Philips Hue stále jedničkou?",
    rating: 4.6,
    affiliate_link: "https://www.alza.cz/search.htm?s=philips+hue+starter+kit",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Obrovský ekosystém příslušenství", "Nejlepší podání barev na trhu", "Vysoká stabilita Zigbee sítě"],
    cons: ["Nutnost Hue Bridge pro plnou funkčnost", "Vysoká cena žárovek a doplňků"],
    content: `Philips Hue je synonymem pro chytré osvětlení. Starter Kit obsahuje žárovky, bezdrátový ovladač a Hue Bridge – mozek celého systému. Přestože je na trhu mnoho levnějších alternativ, Hue si drží pozici prémiového lídra.

### Kvalita světla a synchronizace
Žárovky Philips Hue vynikají plynulým stmíváním a věrným podáním barev (CRI >80). Aplikace nabízí desítky přednastavených scén pro práci, čtení, relaxaci či romantický večer. Skvělou funkcí je Hue Sync, která dokáže synchronizovat barvu a intenzitu světel s obrazem na vaší televizi nebo s rytmem přehrávané hudby.

### Stabilita a chytrost
Díky protokolu Zigbee systém nezatěžuje vaši domácí Wi-Fi síť. Každá žárovka funguje jako opakovač signálu, což zajišťuje skvělý dosah i ve velkých domech. Systém reaguje okamžitě na stisk vypínače či hlasový povel přes Siri, Google Assistant nebo Alexa.`
  },
  {
    title: "Test: Inteligentní zámek Nuki Smart Lock 4.0 Pro",
    slug: "nuki-smart-lock-4-recenze",
    date: "2026-04-28T08:15:00Z",
    category: "Chytrá Domácnost",
    description: "Zapomeňte na klíče. Nuki 4.0 Pro slibuje bezpečnost a pohodlí s nejnovějšími technologiemi.",
    rating: 4.5,
    affiliate_link: "https://www.alza.cz/search.htm?s=nuki+smart+lock",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Podpora protokolu Matter přes Thread", "Jednoduchá instalace bez vrtání", "Dálkové ovládání a Wi-Fi v základu"],
    cons: ["Hlučnější motor při zamykání", "Větší fyzické rozměry na dveřích"],
    content: `Rakouská společnost Nuki přichází s novou generací svého populárního zámku. Model 4.0 Pro přináší integrované Wi-Fi a revoluční podporu standardu Matter, což z něj dělá zámek budoucnosti.

### Instalace na stávající vložku
Největší výhodou Nuki je, že nemusíte měnit dveřní zámek ani vrtat. Nuki se jednoduše namontuje na vnitřní stranu dveří přes váš stávající klíč. Podmínkou je vložka s nouzovou funkcí (double cylinder), abyste mohli dveře odemknout klíčem zvenku, i když je uvnitř zasunutý druhý klíč. Instalace zabere necelých 5 minut.

### Matter a energetická efektivita
Díky Matter a podpoře Threadu má zámek výrazně nižší spotřebu energie než předchozí verze spoléhající čistě na Wi-Fi. Dobíjecí akumulátor Nuki Power Pack nyní vydrží až 6 měsíců na jedno nabití. Funkce Auto-Unlock funguje spolehlivě – jakmile se přiblížíte k domovu se svým smartphonem, zámek vám automaticky odemkne dveře.`
  },
  {
    title: "Recenze: Bezpečnostní kamera Eufy Cam 3 s AI rozpoznáváním",
    slug: "eufycam-3-bezpecnostni-kamera-recenze",
    date: "2026-04-24T16:00:00Z",
    category: "Chytrá Domácnost",
    description: "Bezpečnost bez kompromisů a bez předplatného. Eufy Cam 3 je špičkou v segmentu.",
    rating: 4.8,
    affiliate_link: "https://www.allegro.cz",
    affiliate_button_text: "Koupit na Allegro.cz",
    pros: ["Nativní 4K Ultra HD rozlišení", "Integrovaný solární panel", "Žádné měsíční poplatky za cloud"],
    cons: ["Vysoká počáteční investice"],
    content: `Eufy, značka patřící pod koncern Anker, se proslavila kamerami, které nevyžadují žádné měsíční poplatky za ukládání záznamů. Eufy Cam 3 (S330) přináší 4K rozlišení, solární panely a chytrou jednotku HomeBase 3.

### 4K Obraz a solární soběstačnost
Obraz ze snímače je neuvěřitelně ostrý. I při digitálním přiblížení snadno přečtete SPZ auta nebo rozpoznáte tvář cizího člověka na vzdálenost 10 metrů. Noční vidění je barevné a velmi jasné. Díky integrovanému solárnímu panelu stačí kameře pouhé 2 hodiny slunečního svitu denně k tomu, aby fungovala neomezeně bez nutnosti dobíjení kabelem.

### Lokální AI BionicMind
Centrála HomeBase 3 obsahuje 16 GB paměti (rozšiřitelné až na 16 TB pomocí SSD disku). Zde běží lokální umělá inteligence BionicMind, která se učí rozpoznávat členy rodiny a odlišovat je od cizích lidí, zvířat nebo vozidel. Upozornění na telefon jsou tak velmi přesná a bez planých poplachů.`
  },
  {
    title: "Lidl Smart Home: Recenze levného řešení Zigbee od Silvercrest",
    slug: "lidl-smart-home-silvercrest-recenze",
    date: "2026-04-20T13:45:00Z",
    category: "Chytrá Domácnost",
    description: "Může levná technika z Lidlu konkurovat drahým značkám? Překvapivé výsledky testu.",
    rating: 4.2,
    affiliate_link: "https://www.lidl.cz",
    affiliate_button_text: "Nakoupit na Lidl.cz",
    pros: ["Mimořádně nízká cena komponent", "Kompatibilita se standardem Zigbee 3.0", "Dostupnost v obchodech"],
    cons: ["Obyčejnější plastové zpracování", "Mobilní aplikace má jednodušší funkce"],
    content: `Lidl nabízí pod svou značkou Silvercrest ucelený ekosystém chytré domácnosti. Využívá k tomu bránu (Gateway) a senzory běžící na protokolu Zigbee. Ceny jsou často třetinové oproti zavedeným značkám.

### Kompatibilita a integrace
Překvapením je, že Lidl produkty bez problému propojíte s bránami Philips Hue nebo Home Assistant. Žárovky svítí obstojně, i když podání barev a plynulost stmívání není tak dokonalá. Pohybové senzory a dveřní kontakty reagují rychle a spolehlivě.

### Verdikt
Pokud chcete postavit základní chytrou domácnost s nízkým rozpočtem, Lidl Smart Home je skvělá startovací sada. Pro náročnější automatizace a integraci do Apple HomeKit je však lepší zvolit pokročilejší ekosystémy.`
  },
  {
    title: "Test: Chytrá meteostanice Netatmo Urban Weather Station",
    slug: "netatmo-meteostanice-test",
    date: "2026-04-15T09:00:00Z",
    category: "Chytrá Domácnost",
    description: "Sledujte kvalitu vzduchu a počasí profesionálně. Netatmo nabízí data, která jinde nenajdete.",
    rating: 4.4,
    affiliate_link: "https://www.alza.cz/netatmo-urban-weather-station-d359998.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Měření hladiny CO2 v interiéru", "Elegantní design z broušeného hliníku", "Přehledná historie a grafy dat"],
    cons: ["Absence fyzického displeje na jednotkách"],
    content: `Netatmo Urban Weather Station se skládá ze dvou modulů – interiérového a exteriérového. Neslouží jen jako obyčejný teploměr, ale monitoruje celkovou kvalitu prostředí, ve kterém žijete.

### Měření kvality vzduchu
Vnitřní modul měří kromě teploty a vlhkosti také hladinu CO2 a hlučnost. Pokud hladina oxidu uhličitého překročí doporučenou mez (např. 1000 ppm), modul se rozsvítí žlutě a pošle vám notifikaci, že je čas vyvětrat. To má zásadní vliv na kvalitu spánku a soustředění při práci.

### Cloud a widgety
Všechna data se ukládají na servery Netatmo a jsou přístupná přes webové rozhraní nebo aplikaci. Můžete sledovat dlouhodobé trendy, propojovat meteostanici s termostatem Netatmo nebo chytrou klimatizací a automatizovat větrání a topení.`
  },
  {
    title: "Recenze: Chytrá videochůvička Philips Avent Premium",
    slug: "philips-avent-videochuvicka-recenze",
    date: "2026-04-10T15:20:00Z",
    category: "Chytrá Domácnost",
    description: "Klidný spánek pro rodiče i děti. Philips Avent Premium je technologický vrchol v péči o miminko.",
    rating: 4.6,
    affiliate_link: "https://www.alza.cz/search.htm?s=philips+avent+chuvicka",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Full HD obraz a výborné noční vidění", "Bezpečné šifrované připojení", "Sledování teploty a vlhkosti vzduchu"],
    cons: ["Vysoká pořizovací cena"],
    content: `Philips Avent Premium kombinuje klasickou dětskou chůvičku s moderní chytrou kamerou připojenou na internet. Umožňuje sledovat miminko jak na přibaleném rodičovském monitoru, tak na vašem smartphonu odkudkoliv.

### Bezpečnost a dosah
Avent využívá technologii Secure Connect, která šifruje přenos zvuku i videa. Spojení mezi dětskou jednotkou a rodičovským monitorem funguje i bez domácí Wi-Fi na vzdálenost až 400 metrů. Pokud se připojíte k domácí Wi-Fi, můžete obraz sledovat v aplikaci Baby Monitor+ v rozlišení Full HD.

### Komfortní funkce
Kamera obsahuje senzor pokojové teploty a vlhkosti, přehrávač ukolébavek a jemné noční světlo. Rodiče ocení možnost obousměrného hovoru, abyste mohli dítě uklidnit svým hlasem ještě předtím, než k němu dojdete do pokoje.`
  },
  {
    title: "Zkušenosti: Chytrá zásuvka TP-Link Tapo P110 s měřením spotřeby",
    slug: "tp-link-tapo-p110-recenze",
    date: "2026-04-05T10:10:00Z",
    category: "Chytrá Domácnost",
    description: "Chcete vědět, kolik vás stojí provoz lednice nebo počítače? Tapo P110 je ideální pomocník.",
    rating: 4.7,
    affiliate_link: "https://www.alza.cz/tp-link-tapo-p1101-pack-d6820542.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Velmi kompaktní rozměry", "Přehledné grafy spotřeby energie", "Velmi příznivá pořizovací cena"],
    cons: ["Funguje pouze přes Wi-Fi (chybí Zigbee/Thread)"],
    content: `Chytrá zásuvka TP-Link Tapo P110 je jedním z nejlevnějších způsobů, jak začít s chytrou domácností a zároveň získat přehled o spotřebě elektrické energie vašich spotřebičů.

### Měření spotřeby v reálném čase
Zásuvka dokáže měřit aktuální příkon připojeného spotřebiče a zaznamenávat celkovou spotřebovanou energii v čase. V aplikaci Tapo vidíte přehledné grafy za den, týden či měsíc. Můžete si nastavit cenu za kWh a aplikace vám rovnou spočítá náklady na provoz daného přístroje.

### Chytré funkce a plány
Tapo P110 umožňuje nastavit časové plány pro automatické zapínání a vypínání (např. nabíjení elektrokola v noci za levnější tarif), režim 'Mimo domov' pro simulaci přítomnosti náhodným rozsvěcováním lamp, a podporuje hlasové ovládání přes Google Home a Amazon Alexa.`
  },

  // AUDIO
  {
    title: "Recenze: Sony WH-1000XM5 – Král potlačení hluku (ANC) v roce 2026",
    slug: "sony-wh-1000xm5-recenze",
    date: "2026-05-14T08:00:00Z",
    category: "Audio",
    description: "Sony opět potvrzuje svou dominanci. WH-1000XM5 jsou sluchátka, která prostě chcete mít pro ten nejlepší zvukový zážitek.",
    rating: 4.9,
    affiliate_link: "https://www.alza.cz/sony-wh-1000xm5-cerna-d7162791.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Absolutně nejlepší ANC na trhu", "Špičkový vyvážený zvuk s LDAC", "Extrémně pohodlné náušníky"],
    cons: ["Konstrukce se nedá složit do kompaktního tvaru", "Vysoká cena"],
    content: `Sony WH-1000XM5 jsou vlajkovou lodí v oblasti bezdrátových sluchátek přes uši. Přinášejí kompletně přepracovaný design a vylepšenou technologii aktivního potlačení hluku, která z nich dělá etalon své třídy.

### Zvukový projev a ANC
Sony použilo nové 30mm měniče z uhlíkových vláken. Zvuk je nesmírně detailní, basy jsou přesné a pevné, aniž by zahltily střední frekvence. S podporou kodeku LDAC získáte bezdrátový přenos zvuku ve vysokém rozlišení. Aktivní potlačení hluku (ANC) je řízeno osmi mikrofony a dvěma procesory. Výsledkem je téměř dokonalé ticho i v hlučném letadle nebo metru.

### Konstrukce a pohodlí
Hlavový most je užší a polstrování je vyrobeno ze syntetické kůže Soft Fit. Sluchátka netlačí ani po 6 hodinách nepřetržitého nošení. Jedinou nevýhodou nového designu je absence kloubů pro složení sluchátek, dodávané pouzdro je tak o něco větší než u předchůdce XM4.`
  },
  {
    title: "Test: Apple AirPods Pro 2 (USB-C) po dlouhodobém používání",
    slug: "apple-airpods-pro-2-usb-c-test",
    date: "2026-05-10T12:00:00Z",
    category: "Audio",
    description: "Jsou AirPods Pro 2 stále nejlepší volbou pro majitele iPhonů i po letech?",
    rating: 4.8,
    affiliate_link: "https://www.alza.cz/apple-airpods-pro-2-generace-s-magsafe-nabijecim-pouzdrem-usb-c-d7924260.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Skvělé ANC a adaptivní propustnost", "Perfektní provázanost s iOS", "Hlasitost lze regulovat gestem na sluchátku"],
    cons: ["Velmi omezená funkčnost mimo Apple ekosystém"],
    content: `AirPods Pro 2 s nabíjecím pouzdrem USB-C jsou vrcholem nabídky bezdrátových špuntů od Applu. Díky čipu H2 nabízejí vynikající výkon, který posouvá zvuk i potlačení hluku na novou úroveň.

### Adaptivní zvuk
Nová funkce Adaptivní zvuk dynamicky kombinuje transparentní režim a aktivní potlačení hluku na základě hluku ve vašem okolí. Pokud jdete po ulici a začne hluk z probíhající stavby, sluchátka utlumí nepříjemný zvuk, ale nechají vás slyšet troubící auta. Funkce detekce konverzace automaticky ztlumí hudbu a zesílí hlasy, jakmile začnete mluvit.

### Pouzdro a nabíjení
Pouzdro disponuje čipem U1 pro přesné vyhledávání přes aplikaci Najít (Find My) a integrovaným reproduktorem, který dokáže přehrát zvuk, když pouzdro zapadne za gauč. Nabíjení probíhá přes USB-C, bezdrátovou nabíječku MagSafe nebo nabíječku od Apple Watch.`
  },
  {
    title: "Recenze: Bezdrátový reproduktor JBL Charge 5 Wi-Fi",
    slug: "jbl-charge-5-wi-fi-recenze",
    date: "2026-05-06T15:00:00Z",
    category: "Audio",
    description: "Legendární party reproduktor dostal Wi-Fi konektivitu. Je to zásadní vylepšení?",
    rating: 4.6,
    affiliate_link: "https://www.allegro.cz",
    affiliate_button_text: "Koupit na Allegro.cz",
    pros: ["Přidání Wi-Fi a podpora AirPlay 2 / Chromecast", "Masivní basy a vysoká hlasitost", "Vysoká odolnost s certifikací IP67"],
    cons: ["Vyšší cena oproti standardní Bluetooth verzi"],
    content: `JBL Charge 5 Wi-Fi posouvá klasický odolný reproduktor do sféry domácích multiroom systémů. Vzhledově se neliší od běžné verze, ale vnitřní výbava prošla zásadním upgradem.

### Výhody Wi-Fi připojení
Díky Wi-Fi můžete streamovat hudbu v bezztrátové kvalitě přes Apple AirPlay 2, Spotify Connect nebo Chromecast. Výhodou je, že hudba nepřestane hrát, když vám někdo zavolá na telefon. Reproduktor se také automaticky aktualizuje na pozadí. Pokud vyrazíte ven, reproduktor se přepne do klasického Bluetooth režimu.

### Zvuk a výdrž
Zvukový podpis je klasické JBL – výrazné basy, které jsou však díky novému tweeteru čistší a nezastírají vokály. Výdrž baterie dosahuje až 20 hodin a reproduktor může posloužit i jako powerbanka pro dobití vašeho telefonu.`
  },
  {
    title: "Zkušenosti: Bose QuietComfort Ultra Headphones – Pohodlí na prvním místě",
    slug: "bose-quietcomfort-ultra-recenze",
    date: "2026-05-01T11:15:00Z",
    category: "Audio",
    description: "Bose útočí na trůn s novým modelem Ultra. Jak si vede v přímém srovnání?",
    rating: 4.7,
    affiliate_link: "https://www.alza.cz/bose-quietcomfort-ultra-headphones-cerna-d7935579.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Nepřekonatelný komfort při nošení", "Immersive Audio (prostorový zvuk) funguje skvěle", "Vynikající ANC"],
    cons: ["Baterie vydrží méně než u konkurence od Sony"],
    content: `Sluchátka Bose QuietComfort Ultra nahrazují populární model NC 700. Bose se vrací k tradičnímu skládacímu designu řady QuietComfort, ale přidává prémiové materiály a moderní technologie.

### Komfort králů
Pokud hledáte sluchátka, která můžete mít na hlavě celý pracovní den bez jakéhokoliv tlačení, Bose Ultra jsou nejlepší volbou. Náušníky jsou extrémně měkké a přítlak je perfektně vyvážený. Zvuk je plný a nová technologie Immersive Audio vytváří dojem, že zvuk hraje z reproduktorů před vámi, nikoliv z mušlí sluchátek.

### ANC a volání
Aktivní potlačení hluku je velmi blízké výkonu Sony WH-1000XM5, v některých nízkých frekvencích (hluk motoru letadla) je Bose dokonce o něco účinnější. Mikrofony pro telefonování odvádějí skvělou práci a spolehlivě odfiltrují okolní vítr.`
  },
  {
    title: "Recenze: Sonos Era 300 – Revoluce v prostorovém zvuku Dolby Atmos",
    slug: "sonos-era-300-audio-recenze",
    date: "2026-04-26T14:00:00Z",
    category: "Audio",
    description: "Sonos Era 300 mění pravidla hry pro domácí poslech hudby.",
    rating: 4.8,
    affiliate_link: "https://www.alza.cz/search.htm?s=sonos+era+300",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Úžasný prostorový zvuk", "Plná podpora Dolby Atmos", "Snadné začlenění do Sonos multiroom"],
    cons: ["Netradiční přesýpací design", "Vysoká cena za stereofonní pár"],
    content: `Sonos Era 300 je jedinečný reproduktor navržený od základu pro přehrávání prostorového zvuku (Spatial Audio). Obsahuje šest měničů nasměrovaných dopředu, do stran a nahoru, což mu umožňuje odrážet zvuk od stěn a stropu.

### Dolby Atmos v akci
Při přehrávání skladeb v Dolby Atmos ze služeb Apple Music nebo Amazon Music je prostorový efekt neuvěřitelný. Máte pocit, že zpěvák stojí uprostřed pokoje a jednotlivé nástroje jsou rozmístěny kolem vás. Zvuk je čistý a má překvapivou dynamiku i při nízkých hlasitostech.

### Konektivita a Trueplay
Era 300 podporuje Wi-Fi, Bluetooth a nově také linkový vstup (přes USB-C adaptér, např. pro připojení gramofonu). Funkce rychlé kalibrace Trueplay je nyní dostupná i pro uživatele Androidu, reproduktor se tak sám zkalibruje podle akustiky místnosti během několika sekund.`
  },
  {
    title: "Test: Marshall Monitor II A.N.C. – Rockový design i zvuk",
    slug: "marshall-monitor-ii-anc-test",
    date: "2026-04-22T10:00:00Z",
    category: "Audio",
    description: "Pro milovníky rocku a stylu jsou Marshall Monitor II jasnou volbou.",
    rating: 4.4,
    affiliate_link: "https://www.allegro.cz",
    affiliate_button_text: "Koupit na Allegro.cz",
    pros: ["Ikonický rockový design s texturovaným povrchem", "Dlouhá výdrž baterie", "Fyzické ovládací tlačítko (joystick)"],
    cons: ["ANC nedosahuje účinnosti Sony nebo Bose"],
    content: `Marshall Monitor II A.N.C. sázejí na klasický design kytarových zesilovačů této kultovní značky. Černý koženkový povrch, mosazné detaily a robustní skládací konstrukce odlišují tato sluchátka od záplavy plastové konkurence.

### Rockový charakter zvuku
Zvukový projev je laděn do rockova – střední frekvence jsou výrazné a vokály a kytarové rify znějí velmi energicky a živě. V doprovodné aplikaci si můžete nastavit ekvalizér přesně podle svého vkusu. Fyzický zlatý joystick na pravé mušli je nejlepším ovládacím prvkem na trhu – je intuitivní a reaguje bezchybně.

### Výdrž a ANC
Aktivní potlačení hluku je průměrné. Dokáže utlumit monotónní hučení, ale rušný hovor v kanceláři zcela neodstraní. Výdrž baterie je skvělá – až 30 hodin s aktivním ANC a až 45 hodin bez něj.`
  },
  {
    title: "Recenze: Cestovní reproduktor Marshall Willen – Malý, ale hlasitý",
    slug: "marshall-willen-reproduktor-recenze",
    date: "2026-04-18T16:30:00Z",
    category: "Audio",
    description: "Malý reproduktor s velkým charakterem. Ideální společník na cesty.",
    rating: 4.5,
    affiliate_link: "https://www.alza.cz/marshall-willen-cerno-mosazny-d7237000.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Kapesní rozměry a nízká hmotnost", "Vysoká odolnost vůči prachu a vodě", "Praktický popruh pro uchycení"],
    cons: ["Chybí hluboké basy kvůli fyzickým limitům velikosti"],
    content: `Marshall Willen je nejmenší reproduktor v nabídce značky. Má čtvercový tvar o rozměrech pouhých 10 x 10 cm a váží pouhých 310 gramů, přesto si zachovává ikonický retro vzhled.

### Zvukový projev a Stack Mode
Vzhledem ke své velikosti hraje Willen překvapivě hlasitě a čistě. Středy a výšky jsou výborně čitelné, což je skvělé pro poslech podcastů a akustické hudby. Fyzikální zákony však ošálit nelze – hluboké basy u tohoto modelu nečekejte. Zajímavou funkcí je Stack Mode, který umožňuje bezdrátově propojit více reproduktorů Willen dohromady a vytvořit tak silnější zvuk.

### Odolnost a výdrž
S certifikací IP67 se nemusíte bát vzít reproduktor k bazénu nebo na pláž. Gumový pásek na zadní straně umožňuje reproduktor snadno přichytit k batohu, kolu nebo zábradlí. Výdrž na jedno nabití se pohybuje okolo solidních 15 hodin.`
  },
  {
    title: "Srovnání: Sennheiser Momentum True Wireless 4 vs. Sony WF-1000XM5",
    slug: "srovnani-sennheiser-momentum-4-sony-xm5",
    date: "2026-04-12T09:30:00Z",
    category: "Audio",
    description: "Souboj dvou nejlepších bezdrátových špuntů roku 2026. Které si vybrat?",
    rating: 4.8,
    affiliate_link: "https://www.alza.cz/search.htm?s=sennheiser+momentum+true+wireless+4",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Sennheiser nabízí audiofilsky věrný zvuk", "Sony má účinnější ANC a menší rozměry", "Vynikající kvalita hovorů u obou"],
    cons: ["Vysoká cena obou modelů"],
    content: `Výběr prémiových bezdrátových špuntů je soubojem detailů. Sennheiser přichází s novou generací Momentum True Wireless 4, zatímco Sony bojuje s modelem WF-1000XM5. Obě značky představují špičku v oboru.

### Zvuková kvalita
Sennheiser Momentum 4 sází na audiofilské naladění. Zvuková scéna je širší a podání detailů je neuvěřitelně přirozené. Sony WF-1000XM5 nabízí o něco zábavnější zvuk s důraznějším basem, který lze však velmi dobře upravit v EQ. Pro kritický poslech hudby má Sennheiser mírně navrch.

### Velikost a ANC
Sony udělalo obrovský pokrok v miniaturizaci – sluchátka XM5 jsou o 25 % menší než předchozí generace XM4 a skvěle sedí i v menším uchu. ANC u Sony je o chlup lepší, zejména v eliminaci nízkofrekvenčního hučení. Sennheiser však kontruje lepším pohodlím silikonových nástavců.`
  },
  {
    title: "Recenze: Soundbar Samsung HW-Q990D – Domácí kino bez kompromisů",
    slug: "samsung-hw-q990d-soundbar-recenze",
    date: "2026-04-08T11:00:00Z",
    category: "Audio",
    description: "Pokud chcete to nejlepší k vaší TV, Samsung HW-Q990D je aktuální král soundbarů.",
    rating: 4.9,
    affiliate_link: "https://www.alza.cz/samsung-hw-q990d-d10842236.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Reálný 11.1.4 kanálový zvuk", "Bezdrátové Dolby Atmos se Samsung TV", "Špičková kalibrace prostoru SpaceFit Sound Pro"],
    cons: ["Velké rozměry hlavního panelu", "Vysoká cena"],
    content: `Samsung HW-Q990D je vlajkovou lodí mezi soundbary. Sada se skládá z masivního hlavního panelu, bezdrátového subwooferu a dvou bezdrátových zadních reproduktorů, které obsahují měniče hrající do stran i nahoru.

### Pán prostorového zvuku
Díky celkovému počtu 22 reproduktorů a konfiguraci 11.1.4 vytváří Samsung neuvěřitelně realistické zvukové pole. Při sledování filmů v Dolby Atmos nebo DTS:X máte pocit, že vrtulník letí přímo nad vaším stropem a dešťové kapky dopadají kolem vás. Subwoofer dodává filmovým explozím fyzicky citelnou energii, která otřese celým pokojem.

### Chytré funkce
Funkce Q-Symphony umožňuje soundbaru hrát v dokonalé harmonii s reproduktory vaší televize Samsung. Kalibrace SpaceFit Sound Pro automaticky analyzuje akustiku místnosti a přizpůsobuje zvuk tak, aby nedocházelo k nechtěným rezonancím basů.`
  },
  {
    title: "Test: Dostupná bezdrátová sluchátka Anker Soundcore Life Q30",
    slug: "anker-soundcore-life-q30-test",
    date: "2026-04-02T13:00:00Z",
    category: "Audio",
    description: "Důkaz, že dobrá ANC sluchátka nemusí stát 10 tisíc korun.",
    rating: 4.3,
    affiliate_link: "https://www.allegro.cz",
    affiliate_button_text: "Koupit na Allegro.cz",
    pros: ["Bezkonkurenční poměr cena / výkon", "Velmi slušná úroveň aktivního potlačení hluku", "Výdrž baterie až 40 hodin s ANC"],
    cons: ["Konstrukce působí levnějším plastovým dojmem", "Mikrofon v hlučném prostředí zaostává"],
    content: `Anker Soundcore Life Q30 jsou dlouhodobě považovány za nejlepší levná sluchátka s aktivním potlačením hluku na trhu. Dokáží nabídnout funkce, které známe z násobně dražších modelů.

### Překvapivě dobré ANC
Sluchátka disponují třemi režimy potlačení hluku – Transport (filtruje hluk motorů), Outdoor (redukuje městský ruch) a Indoor (potlačuje hlasy v kanceláři). ANC sice nedosahuje chirurgické přesnosti Sony, ale za zlomek ceny odvádí neuvěřitelnou práci.

### Zvuk a aplikace
V továrním nastavení jsou sluchátka poměrně přebasovaná. Zde však přichází na pomoc skvělá aplikace Soundcore, která obsahuje propracovaný ekvalizér a desítky předvoleb. Po lehkém ubrání basů získáte velmi příjemný a čistý zvuk, který neurazí ani náročnější posluchače.`
  },

  // GADGETS
  {
    title: "Recenze: Apple Watch Ultra 2 – Nejlepší outdoorové hodinky",
    slug: "apple-watch-ultra-2-recenze",
    date: "2026-05-13T10:00:00Z",
    category: "Gadgets",
    description: "Hodinky pro ty, kteří chtějí od Applu maximum. Test v drsných podmínkách.",
    rating: 4.9,
    affiliate_link: "https://www.alza.cz/apple-watch-ultra-2-cellular-49mm-titanove-pouzdro-s-modrym-oceanskym-reminkem-d7924233.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Displej s extrémním jasem 3000 nitů", "Odolné titanové tělo a safírové sklo", "Skvělá výdrž baterie na poměry Apple Watch"],
    cons: ["Velké rozměry na menším zápěstí", "Stále vyžadují nabíjení každé 2-3 dny"],
    content: `Apple Watch Ultra 2 jsou určeny pro sportovce, outdoorové nadšence a všechny, kteří požadují maximální odolnost a výdrž. Druhá generace přináší nový čip S9 a ještě jasnější displej.

### Displej a gesto Poklepání
Jas displeje dosahuje neuvěřitelných 3000 nitů, což zaručuje bezchybnou čitelnost i na přímém poledním slunci v horách. Nový čip S9 umožňuje provádět úkony přímo na zařízení bez nutnosti internetu a přináší gesto Double Tap (poklepání ukazováčku a palce), kterým můžete snadno přijmout hovor nebo pozastavit časovač, když máte plné ruce.

### Outdoorové funkce
Dvoufrekvenční GPS je mimořádně přesná i v hustém lese nebo mezi městskými mrakodrapy. Aplikace Hloubka je ideální pro rekreační potápěče a siréna o hlasitosti 86 decibelů dokáže přivolat pomoc v nouzi. Baterie vydrží bez problému 36 hodin běžného používání, v režimu nízké spotřeby až 72 hodin.`
  },
  {
    title: "Test: Garmin Fénix 7 Pro – Ultimátní nástroj pro sportovce",
    slug: "garmin-fenix-7-pro-test",
    date: "2026-05-09T09:00:00Z",
    category: "Gadgets",
    description: "Král sportovních hodinek. Garmin Fénix 7 Pro je volba profesionálů.",
    rating: 4.8,
    affiliate_link: "https://www.alza.cz/search.htm?s=garmin+fenix+7+pro",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Solární dobíjení a extrémní výdrž baterie", "Nejpřesnější GPS a offline topografické mapy", "Integrovaná LED svítilna ve všech velikostech"],
    cons: ["Transflektivní MIP displej má méně živé barvy než AMOLED"],
    content: `Řada Fénix od Garminu je dlouhodobě považována za zlatý standard sportovních hodinek. Model 7 Pro přináší vylepšený optický snímač tepu a praktickou LED svítilnu integrovanou přímo do těla hodinek.

### Výdrž baterie a displej
Garmin používá úsporný transflektivní MIP displej, který je perfektně čitelný na slunci a spotřebovává minimum energie. Díky solárnímu sklu a efektivnímu čipsetu vydrží hodinky v režimu chytrých hodinek až 22 dní na jedno nabití. To je hodnota, o které si Apple Watch mohou nechat jen zdát.

### Tréninkové metriky
Množství naměřených dat je ohromující. Hodinky sledují vaši připravenost k tréninku, skóre vytrvalosti, skóre běhu do kopce a doporučují optimální regeneraci. Topografické mapy celé Evropy jsou uloženy přímo v paměti hodinek a navigace funguje spolehlivě i bez signálu telefonu.`
  },
  {
    title: "Recenze: DJI Mini 4 Pro – Nejlepší 4K dron pod 249 gramů",
    slug: "dji-mini-4-pro-dron-recenze",
    date: "2026-05-05T14:00:00Z",
    category: "Gadgets",
    description: "Profesionální funkce v těle, které nepotřebuje složité licence. DJI Mini 4 Pro je zázrak.",
    rating: 4.9,
    affiliate_link: "https://www.alza.cz/dji-mini-4-pro-d7904000.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Všesměrová detekce překážek", "Fyzické vertikální natáčení (True Vertical Shooting)", "Vynikající kvalita 4K HDR videa"],
    cons: ["Vysoká cena v balení Fly More Combo"],
    content: `DJI Mini 4 Pro přináší revoluci do kategorie dronů s hmotností do 249 gramů. Většina zemí reguluje drony nad tuto hmotnost přísnými pravidly, Mini 4 Pro však spadá do nejmírnější kategorie, přesto obsahuje funkce z profesionálních modelů.

### Bezpečnost na prvním místě
Poprvé v řadě Mini najdeme všesměrovou detekci překážek. Dron je obklopen senzory, které snímají okolí ve všech směrech a spolehlivě zabrání kolizi se stromy nebo budovami. Funkce ActiveTrack 360° umožňuje dronu autonomně sledovat objekt a provádět složité filmové oblety.

### Kamera a video
Snímač s rozlišením 48 Mpx podporuje natáčení v 4K při 60 snímcích za sekundu v HDR. Gimbal se dokáže otočit o 90 stupňů pro natáčení na výšku (ideální pro TikTok a Instagram Reels) bez ztráty kvality obrazu. Přenos signálu DJI O4 funguje stabilně na vzdálenost několika kilometrů.`
  },
  {
    title: "Zkušenosti: Stabilizátor DJI Osmo Mobile 6 – Dokonalé video z mobilu",
    slug: "dji-osmo-mobile-6-stabilizator-recenze",
    date: "2026-04-29T10:30:00Z",
    category: "Gadgets",
    description: "Chcete točit videa jako profík? Osmo Mobile 6 posune vaše záběry na novou úroveň.",
    rating: 4.6,
    affiliate_link: "https://www.allegro.cz",
    affiliate_button_text: "Koupit na Allegro.cz",
    pros: ["Rychlé magnetické uchycení telefonu", "Pokročilé sledování objektů ActiveTrack 6.0", "Integrovaná teleskopická tyč"],
    cons: ["Aplikaci DJI Mimo je nutné na Androidu stahovat mimo Google Play"],
    content: `DJI Osmo Mobile 6 je kompaktní stabilizátor (gimbal) pro chytré telefony. Pomáhá eliminovat třes rukou a umožňuje vytvářet plynulé filmové záběry, časosběry a panoramatické fotky.

### Magnetický design a rychlé spuštění
Gimbal se zapne automaticky po rozložení. Telefon se přichycuje pomocí silného magnetického klipu, což je otázka vteřiny. Integrovaná teleskopická tyč o délce 21 cm je skvělá pro focení selfie z nadhledu nebo pro záběry nízko nad zemí.

### Inteligentní režimy
Aplikace DJI Mimo obsahuje režim ShotGuides, který rozpozná scénu (např. jídlo, park, pláž) a doporučí konkrétní šablony záběrů. ActiveTrack 6.0 dokáže spolehlivě udržet vybranou osobu nebo objekt ve středu záběru, i když se rychle pohybuje nebo na chvíli zmizí za překážkou.`
  },
  {
    title: "Recenze: Akční kamera GoPro HERO 12 Black",
    slug: "gopro-hero-12-black-recenze",
    date: "2026-04-25T15:00:00Z",
    category: "Gadgets",
    description: "GoPro zůstává věrné tradici. HERO 12 je evoluce, která potěší hlavně tvůrce obsahu.",
    rating: 4.7,
    affiliate_link: "https://www.alza.cz/gopro-hero-12-black-d7907504.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Vynikající stabilizace HyperSmooth 6.0", "Podpora HDR videa a fotek", "Možnost připojení Bluetooth mikrofonů (AirPods)"],
    cons: ["Absence GPS modulu (byl u předchozí verze)", "Stále se občas přehřívá při delším záznamu v 5.3K"],
    content: `GoPro HERO 12 Black přináší několik klíčových vylepšení, zejména v oblasti energetické efektivity a bezdrátového zvuku. Fyzický design zůstává stejný, což zaručuje kompatibilitu se stávajícím příslušenstvím.

### Stabilizace a obraz
Stabilizace HyperSmooth 6.0 s funkcí AutoBoost automaticky upravuje míru ořezu obrazu podle intenzity otřesů. Záběry z jízdy na horském kole vypadají neuvěřitelně plynule. Nový HDR video režim v rozlišení 5.3K a 4K skvěle zachycuje detaily ve stínech i přeexponovaných místech (např. při západu slunce).

### Zvuk a výdrž
Nově můžete ke kameře připojit bezdrátová sluchátka přes Bluetooth a používat je jako mikrofon pro vlogování nebo pro hlasové ovládání kamery na dálku. Výdrž baterie se díky optimalizaci softwaru zdvojnásobila při natáčení ve vysokém rozlišení.`
  },
  {
    title: "Test: Sledovací čip Apple AirTag – Už nikdy neztratíte klíče",
    slug: "apple-airtag-recenze-zkusenosti",
    date: "2026-04-19T09:00:00Z",
    category: "Gadgets",
    description: "Malý čip s velkým významem. AirTag je nejlepší pojištění vašich věcí.",
    rating: 4.8,
    affiliate_link: "https://www.alza.cz/apple-airtag-4ks-d6438318.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Obrovská síť stovek milionů Apple zařízení", "Přesné vyhledávání v interiéru (Precision Finding)", "Vyměnitelná baterie CR2032 vydrží rok"],
    cons: ["Nutnost dokoupit klíčenku pro uchycení", "Určeno výhradně pro ekosystém iOS"],
    content: `Apple AirTag je malý, diskrétní sledovací čip, který vám pomůže najít ztracené klíče, batoh nebo peněženku. Využívá k tomu zabezpečenou síť služby Najít (Find My).

### Jak to funguje?
AirTag nevysílá GPS signál. Místo toho vysílá bezpečný signál Bluetooth, který mohou zachytit okolní iPhony, iPady a Macy zapojené do sítě Najít. Ty odešlou polohu vašeho AirTagu do iCloudu, odkud ji uvidíte na mapě. Celý proces je anonymní a šifrovaný.

### Přesné hledání
Pokud jste blízko AirTagu (do cca 10 metrů), iPhone s čipem U1 (iPhone 11 a novější) vás pomocí funkce Přesné vyhledávání navede přímo k němu pomocí šipky na displeji a vibrací s přesností na centimetry.`
  },
  {
    title: "Recenze: Čtečka e-knih Amazon Kindle Paperwhite 5 (2025/2026)",
    slug: "amazon-kindle-paperwhite-5-recenze",
    date: "2026-04-16T12:00:00Z",
    category: "Gadgets",
    description: "Čtení jako z papíru, ale s tisíci knihami v kapse. Kindle Paperwhite je stále špička.",
    rating: 4.7,
    affiliate_link: "https://www.alza.cz/amazon-kindle-paperwhite-5-16gb-cerny-bez-reklam-d7443180.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Velký a ostrý 6.8\" e-ink displej", "Nastavitelná teplota osvětlení", "Rychlé nabíjení a konektor USB-C"],
    cons: ["Uzavřený ekosystém Amazonu", "Verze s reklamou vyžaduje příplatek za odstranění"],
    content: `Kindle Paperwhite 5 přináší největší displej v historii této řady – 6,8 palců s jemností 300 ppi. Displej je v jedné rovině s rámečkem a má matný povrch, který neodráží slunce.

### Teplé světlo pro noční čtení
Skvělou funkcí je možnost nastavení teploty podsvícení od studené bílé po teplou jantarovou. Večer tak displej neunavuje oči a neblokuje tvorbu melatoninu. Systém je chráněn voděodolností IPX8, takže si můžete bez obav číst ve vaně nebo u bazénu.

### Výkon a paměť
Díky novému procesoru je listování stránkami o 20 % rychlejší než u předchozí generace. Interní paměť 16 GB pojme tisíce knih. Baterie vydrží při běžném čtení (30 minut denně) až 10 týdnů na jedno nabití.`
  },
  {
    title: "Test: Herní konzole do ruky ASUS ROG Ally X",
    slug: "asus-rog-ally-x-herni-gadget-recenze",
    date: "2026-04-09T14:20:00Z",
    category: "Gadgets",
    description: "Kapesní PC pro nejnáročnější hráče. ASUS opravil největší chyby původního modelu.",
    rating: 4.5,
    affiliate_link: "https://www.alza.cz/asus-rog-ally-x-d12294260.htm",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Masivní 80Wh baterie", "24GB rychlé operační paměti RAM", "Výborná ergonomie a tiché chlazení"],
    cons: ["Operační systém Windows 11 není plně optimalizován pro handheldy", "Vyšší hmotnost oproti první verzi"],
    content: `ASUS ROG Ally X je vylepšenou verzí populární herní konzole do ruky (handheldu). ASUS vyslyšel kritiku uživatelů a zaměřil se na největší slabiny – výdrž baterie a velikost operační paměti.

### Hraní bez kompromisů
Konzole je poháněna čipem AMD Ryzen Z1 Extreme. Díky navýšení RAM na 24GB LPDDR5X běží hry jako Cyberpunk 2077 nebo Forza Horizon 5 mnohem plynuleji a bez záseků. Displej s úhlopříčkou 7 palců, rozlišením 1080p a frekvencí 120Hz podporuje technologii VRR (Variable Refresh Rate), která eliminuje trhání obrazu.

### Výdrž baterie
Zdvojnásobení kapacity baterie na 80Wh znamená, že místo původní necelé hodiny můžete náročné AAA hry hrát 2 až 3 hodiny na jedno nabití. U méně náročných indie her se výdrž pohybuje kolem 6 až 8 hodin.`
  },
  {
    title: "Recenze: Powerbanka Anker Prime 20 000 mAh s rychlým 200W nabíjením",
    slug: "anker-prime-powerbanka-recenze",
    date: "2026-04-06T10:00:00Z",
    category: "Gadgets",
    description: "Energie sbalená na cesty v nejrychlejším možném balení. Anker Prime je luxusní kus techniky.",
    rating: 4.6,
    affiliate_link: "https://www.allegro.cz",
    affiliate_button_text: "Koupit na Allegro.cz",
    pros: ["Barevný informační displej", "Extrémně rychlé 200W obousměrné nabíjení", "Kompaktní design na svou kapacitu"],
    cons: ["Velmi vysoká cena"],
    content: `Anker Prime 20 000 mAh reprezentuje špičku v segmentu přenosných baterií. Je navržena pro lidi, kteří potřebují na cestách napájet náročné notebooky, tablety a telefony současně.

### Inteligentní displej
Dominantou powerbanky je barevný TFT displej. Zobrazuje zbývající kapacitu v procentech, aktuální nabíjecí/vybíjecí výkon pro každý port zvlášť, teplotu baterie a počet absolvovaných cyklů. To vám dává dokonalý přehled o stavu vašich zařízení.

### Výkon bez limitů
Powerbanka disponuje dvěma USB-C porty a jedním USB-A portem. Každý USB-C port dokáže dodat až 100W, což stačí pro rychlé nabití 16\" MacBooku Pro. Samotnou powerbanku lze dobít výkonem 100W za pouhých 75 minut.`
  },
  {
    title: "Zkušenosti: Chytrý prsten Oura Ring Gen 3 – Monitor spánku na prstu",
    slug: "oura-ring-gen-3-chytry-prsten-recenze",
    date: "2026-04-01T08:15:00Z",
    category: "Gadgets",
    description: "Budoucnost monitorování zdraví není v hodinkách, ale v prstenu. Zkušenosti po roce používání.",
    rating: 4.4,
    affiliate_link: "https://www.alza.cz/search.htm?s=oura+ring",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: ["Diskrétní a elegantní design", "Nejpřesnější analýza spánkových fází a teploty", "Dlouhá výdrž baterie (až 7 dní)"],
    cons: ["Nutnost platit měsíční předplatné pro zobrazení detailních dat"],
    content: `Chytrý prsten Oura Ring Gen 3 nabízí alternativu pro lidi, kteří chtějí sledovat své zdraví a spánek, ale nechtějí nosit chytré hodinky, zejména během noci.

### Měření na prstu
Prst je díky blízkosti tepen ideálním místem pro přesné měření srdečního tepu, variability srdeční frekvence (HRV), okysličení krve a tělesné teploty. Oura exceluje v analýze spánku – každé ráno vám poskytne skóre spánku a skóre připravenosti (Readiness), které vám napoví, jak moc můžete tělo ten den zatížit.

### Design a nošení
Prsten je vyroben z titanu s PVD povlakem a váží pouhé 4 gramy. Je voděodolný do 100 metrů, takže s ním můžete plavat i mýt nádobí. Nabíjení probíhá na speciální bezdrátové podložce a trvá přibližně 80 minut.`
  }
];

// Write articles
articles.forEach(article => {
    const filePath = path.join(REVIEWS_DIR, `${article.slug}.md`);
    const escapedTitle = article.title.replace(/"/g, '\\"');
    const escapedDescription = article.description.replace(/"/g, '\\"');
    const fileContent = `---
title: "${escapedTitle}"
date: ${article.date}
slug: ${article.slug}
category: "${article.category}"
description: "${escapedDescription}"
rating: ${article.rating}
affiliate_link: "${article.affiliate_link}"
affiliate_button_text: "${article.affiliate_button_text}"
pros:
${article.pros.map(pro => `  - "${pro.replace(/"/g, '\\"')}"`).join('\n')}
cons:
${article.cons.map(con => `  - "${con.replace(/"/g, '\\"')}"`).join('\n')}
---
${article.content}
`;

    fs.writeFileSync(filePath, fileContent);
});

console.log(`Successfully generated ${articles.length} sample articles in content/reviews/`);
