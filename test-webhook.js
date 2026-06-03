const http = require('http');

const payload = {
    title: "Recenze: DJI Osmo Action 4 – Král akčních kamer?",
    slug: "dji-osmo-action-4-recenze",
    date: "2026-06-03T10:00:00Z",
    category: "Gadgets",
    description: "Nová akční kamera od DJI vyzývá GoPro na souboj. Jak si vede v testu stabilizace a barev?",
    rating: 4.8,
    affiliate_link: "https://www.alza.cz/search.htm?s=dji+osmo+action+4",
    affiliate_button_text: "Koupit na Alza.cz",
    pros: [
        "Vynikající výkon při nízkém osvětlení díky 1/1.3\" snímači",
        "Rychloupínací magnetický systém pro snadné střídání držáků",
        "Dokonalá stabilizace obrazu RockSteady 3.0"
    ],
    cons: [
        "Nižší rozlišení fotografií v porovnání s konkurencí",
        "Aplikace pro mobilní telefony není dostupná přímo v Google Play"
    ],
    content: `DJI Osmo Action 4 je přímým vyzyvatelem pro zavedené kamery GoPro Hero. Oproti nim ale sází na mnohem větší obrazový snímač s velikostí 1/1,3 palce, což se dramaticky projevuje na kvalitě obrazu za šera a v noci.

### Obraz a stabilizace
Kamera natáčí v rozlišení až 4K/120fps a podporuje 10-bitový barevný profil D-Log M, což ocení zejména tvůrci při následném barvení videa (color grading). Stabilizace RockSteady 3.0 funguje naprosto hladce – ať už jedete na snowboardu nebo na kole po kamenech, video působí jako natočené ze stabilního rig-u. HorizonSteady pak dokáže uzamknout horizont v rozsahu plných 360 stupňů.

### Konstrukce a magnetický systém
Skvělou vychytávkou je magnetický rychloupínací systém, díky kterému můžete kameru odepnout z helmy a připnout na selfie tyč během dvou sekund, bez zdlouhavého šroubování. Kamera je navíc vodotěsná bez pouzdra až do hloubky 18 metrů.

### Verdikt
Pokud plánujete točit akční záběry převážně venku za dobrého světla, GoPro Hero 12 má mírně navrch v rozlišení. Pokud ale hledáte univerzálnější kameru s lepším nočním obrazem và hệ thống mountování nhanh chóng, DJI Action 4 je aktuálně nejlepší volbou.`
};

const data = JSON.stringify(payload);

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/publish',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
    }
};

const req = http.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
        console.log(`STATUS: ${res.statusCode}`);
        console.log('HEADERS:', JSON.stringify(res.headers));
        console.log('RESPONSE:', body);
    });
});

req.on('error', (e) => {
    console.error(`Problem with request: ${e.message}`);
});

req.write(data);
req.end();
