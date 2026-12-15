const SAVE_KEY = "hw_arena_save_v1";

const TOPICS = [
    {
        id: "components",
        name: "1. Komponenty PC a periférie",
        bullets: [
            "Skrinka (Full Tower, Mid Tower, Mini-ITX) chráni a chladí komponenty.",
            "Zdroj (PSU) mení striedavých 230 V na jednosmerných 12 V, 5 V a 3,3 V (konektory 24-pin, 4/8-pin, SATA, PCIe).",
            "Základná doska (ATX, Micro-ATX, Mini-ITX) prepája päticu CPU, RAM, PCIe a SATA.",
            "RAM je rýchla dočasná pracovná pamäť (po vypnutí sa vymaže).",
            "HDD (platne, hlava) je lacnejší za GB, no pomalší a citlivejší na nárazy; SSD (flash) je rýchlejší, tichší a odolnejší (SATA alebo najrýchlejšie M.2).",
            "Periférie: vstupné (klávesnica, myš, mikrofón, skener, webkamera), výstupné (monitor, tlačiareň, reproduktory/slúchadlá), obojsmerné (dotykový displej)."
        ]
    },
    {
        id: "cpu",
        name: "2. Procesor (CPU) a chipset",
        bullets: [
            "CPU vykonáva aritmetické a logické operácie, spracováva a riadi inštrukcie a spolupracuje s RAM.",
            "Parametre CPU: frekvencia (GHz), počet jadier (cores), vlákien (threads), cache L1/L2/L3 a architektúra.",
            "ALU vykonáva výpočty a logiku; CU (riadiaca jednotka) dekóduje inštrukcie a riadi prenosy.",
            "Pamäťová hierarchia (od najrýchlejšej): Registre → L1 cache → L2 cache → L3 cache → RAM.",
            "Chipset: historicky Northbridge (RAM, grafika) a Southbridge (USB, SATA, I/O); dnes má väčšinu radičov a PCIe liniek priamo CPU a chipset (napr. AMD B650, Intel B760) rozširuje ďalšie I/O."
        ]
    },
    {
        id: "buses",
        name: "3. Zbernice počítača",
        bullets: [
            "Delenie zberníc: podľa funkcie (dátová, adresová, riadiaca), prenosu (paralelné vs. sériové) a umiestnenia (interné vs. externé).",
            "Pozor na jednotky: 1 bajt (B) = 8 bitov (b); Mb/s (megabity/s) vs. MB/s (megabajty/s).",
            "PCIe: vysokorýchlostná sériová zbernica (grafika, NVMe SSD); linky x1, x4, x8, x16; rýchlosť x16 (1 smer): 3.0 (~15,8 GB/s), 4.0 (~31,5 GB/s), 5.0 (~63 GB/s), 6.0 (~121 GB/s).",
            "SATA: sériová zbernica pre úložiská (nahradila PATA/IDE); SATA I: 150 MB/s, SATA II: 300 MB/s, SATA III: 600 MB/s (SATA SSD v praxi ~500–560 MB/s).",
            "USB: univerzálna sériová zbernica; konektory USB-A, USB-B, Micro-USB, USB-C (tvar konektora neurčuje rýchlosť!); rýchlosti od USB 2.0 (480 Mb/s) až po USB4 (80 Gbps); podporuje Plug and Play a hot plugging."
        ]
    },
    {
        id: "servers",
        name: "4. Servery a záložné zdroje (UPS)",
        bullets: [
            "Server vs. PC: obsluhuje viacerých klientov 24/7, má vyšší výkon, často rackové prevedenie, vzdialenú správu a redundantné súčasti (2 zdroje, RAID, ECC RAM).",
            "Typy serverov: webový, súborový, poštový, databázový, tlačový.",
            "OS serverov: Windows Server (s GUI) a Linux (Ubuntu Server, Debian, Red Hat – často bez GUI, stabilný, zvyčajne bezplatný).",
            "UPS: batéria + menič na 230 V; chráni pred výpadkom, kolísaním napätia a prepätím.",
            "Typy UPS: Offline (prepne na batériu pri výpadku), Line-interactive (navyše vyrovnáva kolísanie napätia bez batérie), Online / dvojitá premena (stály chod cez batériu a menič bez prepínania)."
        ]
    },
    {
        id: "wireless",
        name: "5. Bezdrôtové technológie",
        bullets: [
            "Princíp: elektromagnetické vlnenie (vysielač → vzduch → prijímač). Vyššia frekvencia = rýchlejší prenos, ale kratší dosah a horší priechod cez steny.",
            "Wi-Fi (WLAN, IEEE 802.11): dosah desiatky metrov, pásma 2,4 GHz, 5 GHz, 6 GHz; generácie Wi-Fi 4 až Wi-Fi 7.",
            "Bluetooth: dosah ~10 m, nízka–stredná rýchlosť, BLE (Low Energy) pre senzory a smart zariadenia.",
            "NFC: dosah pár cm (platby mobilom, preukazy), vyššia bezpečnosť vďaka krátkej vzdialenosti.",
            "Mobilné siete (kilometre): 2G (hovory, SMS), 3G (základný internet), 4G/LTE (rýchly internet, video), 5G (vysoká rýchlosť, nízke oneskorenie).",
            "RFID (cm až metre, identifikácia štítkami/čipmi v skladoch) a GPS (celá Zem zo satelitov: GPS, Galileo, GLONASS, BeiDou).",
            "Bezpečnosť: WPA2/WPA3, silné heslo, zmena hesla routera, aktualizácia firmvéru, na verejnej Wi-Fi nepoužívať citlivé údaje, zapnúť VPN a HTTPS, vypínať nepoužívané Bluetooth."
        ]
    }
];

const QUESTIONS = [
    {
        topic: "1. Komponenty PC",
        q: "Na aké jednosmerné napätia premieňa počítačový zdroj (PSU) sieťových 230 V?",
        choices: [
            { text: "12 V, 5 V a 3,3 V", ok: true },
            { text: "24 V, 15 V a 9 V", ok: false },
            { text: "48 V, 12 V a 1,5 V", ok: false },
            { text: "230 V, 110 V a 50 V", ok: false }
        ],
        explain: "Zdroj (PSU) mení striedavých 230 V na 12 V, 5 V a 3,3 V."
    },
    {
        topic: "1. Komponenty PC",
        q: "Ktoré z uvedených zariadení patrí medzi obojsmerné periférie?",
        choices: [
            { text: "Dotykový displej", ok: true },
            { text: "Skener", ok: false },
            { text: "Laserová tlačiareň", ok: false },
            { text: "Mikrofón", ok: false }
        ],
        explain: "Dotykový displej zároveň zobrazuje obraz (výstup) aj sníma dotyk (vstup)."
    },
    {
        topic: "2. Procesor a chipset",
        q: "Ktoré poradie pamäťovej hierarchie od najrýchlejšej po najpomalšiu je správne?",
        choices: [
            { text: "Registre → L1 cache → L2 cache → L3 cache → RAM", ok: true },
            { text: "L1 cache → Registre → RAM → L2 cache → L3 cache", ok: false },
            { text: "RAM → L3 cache → L2 cache → L1 cache → Registre", ok: false },
            { text: "Registre → RAM → L1 cache → L2 cache → L3 cache", ok: false }
        ],
        explain: "Najrýchlejšie sú registre priamo v jadre, nasledujú L1, L2, L3 cache a potom operačná pamäť RAM."
    },
    {
        topic: "2. Procesor a chipset",
        q: "Akú úlohu má v procesore jednotka CU (Control Unit)?",
        choices: [
            { text: "Dekóduje inštrukcie a riadi prenosy dát", ok: true },
            { text: "Vykonáva aritmetické sčítanie a logické operácie", ok: false },
            { text: "Ukladá trvalé súbory operačného systému", ok: false },
            { text: "Napája základnú dosku napätím 3,3 V", ok: false }
        ],
        explain: "ALU vykonáva výpočty a logiku, zatiaľ čo CU dekóduje inštrukcie a riadi prenosy."
    },
    {
        topic: "3. Zbernice počítača",
        q: "Aký je správny vzťah medzi bajtom a bitom?",
        choices: [
            { text: "1 bajt (B) = 8 bitov (b)", ok: true },
            { text: "1 bit (b) = 8 bajtov (B)", ok: false },
            { text: "1 bajt (B) = 10 bitov (b)", ok: false },
            { text: "1 MB/s = 1 Mb/s", ok: false }
        ],
        explain: "1 bajt má 8 bitov; preto sa rozlišuje Mb/s (megabity/s) a MB/s (megabajty/s)."
    },
    {
        topic: "3. Zbernice počítača",
        q: "Aká je teoretická priepustnosť zbernice SATA III (6 Gb/s) a reálna rýchlosť SATA SSD v praxi?",
        choices: [
            { text: "600 MB/s teoreticky, v praxi ~500–560 MB/s", ok: true },
            { text: "150 MB/s teoreticky, v praxi ~120 MB/s", ok: false },
            { text: "300 MB/s teoreticky, v praxi ~250 MB/s", ok: false },
            { text: "15,8 GB/s teoreticky, v praxi ~12 GB/s", ok: false }
        ],
        explain: "SATA I = 150 MB/s, SATA II = 300 MB/s, SATA III = 600 MB/s (v praxi ~500–560 MB/s)."
    },
    {
        topic: "3. Zbernice počítača",
        q: "Aká je jednosmerná priepustnosť zbernice PCIe 4.0 x16?",
        choices: [
            { text: "~31,5 GB/s", ok: true },
            { text: "~15,8 GB/s", ok: false },
            { text: "~63 GB/s", ok: false },
            { text: "~121 GB/s", ok: false }
        ],
        explain: "PCIe x16 (1 smer): 3.0 (~15,8 GB/s), 4.0 (~31,5 GB/s), 5.0 (~63 GB/s), 6.0 (~121 GB/s)."
    },
    {
        topic: "3. Zbernice počítača",
        q: "Čo platí o konektore USB-C a rýchlosti prenosu dát?",
        choices: [
            { text: "Typ konektora (napr. USB-C) sám o sebe neurčuje rýchlosť prenosu", ok: true },
            { text: "Každý kábel s USB-C automaticky prenáša dáta rýchlosťou 80 Gbps", ok: false },
            { text: "USB nepodporuje pripájanie za chodu (hot plugging)", ok: false },
            { text: "USB je paralelná interná zbernica len pre grafické karty", ok: false }
        ],
        explain: "USB-C je fyzický tvar konektora; rýchlosť závisí od štandardu (od USB 2.0 480 Mb/s až po USB4 80 Gbps)."
    },
    {
        topic: "4. Servery a UPS",
        q: "Čo patrí medzi typické redundantné prvky servera pre nepretržitú prevádzku 24/7?",
        choices: [
            { text: "2 napájacie zdroje, diskové pole RAID a pamäte ECC RAM", ok: true },
            { text: "RGB podsvietenie skrinky a herná zvuková karta", ok: false },
            { text: "Len jeden pevný disk bez zálohy a bez vzdialenej správy", ok: false },
            { text: "Výlučne grafické rozhranie GUI bez možnosti príkazového riadku", ok: false }
        ],
        explain: "Servery používajú redundantné zdroje, RAID, ECC RAM, rackové prevedenie a vzdialenú správu."
    },
    {
        topic: "4. Servery a UPS",
        q: "Ktorý typ UPS zabezpečuje stály chod cez batériu a menič bez prepínania (najvyššia ochrana pre serverovne)?",
        choices: [
            { text: "Online UPS (s dvojitou premenou)", ok: true },
            { text: "Offline UPS", ok: false },
            { text: "Line-interactive UPS", ok: false },
            { text: "Pasívna prepäťová predlžovačka", ok: false }
        ],
        explain: "Online (dvojitá premena) napája zariadenie neustále cez menič bez prepínacieho oneskorenia."
    },
    {
        topic: "4. Servery a UPS",
        q: "Aký je hlavný rozdiel medzi Offline UPS a Line-interactive UPS?",
        choices: [
            { text: "Line-interactive navyše vyrovnáva kolísanie napätia aj bez použitia batérie", ok: true },
            { text: "Offline UPS má dvojitú premenu a je určená pre veľké dátové centrá", ok: false },
            { text: "Line-interactive nemá batériu a funguje len ako predlžovací kábel", ok: false },
            { text: "Offline UPS pracuje s jednosmerným napätím 12 V bez meniča na 230 V", ok: false }
        ],
        explain: "Offline len prepne na batériu pri výpadku; Line-interactive navyše reguluje kolísanie napätia."
    },
    {
        topic: "5. Bezdrôtové technológie",
        q: "Ako ovplyvňuje vyššia frekvencia elektromagnetického vlnenia bezdrôtový prenos?",
        choices: [
            { text: "Umožňuje rýchlejší prenos, ale má kratší dosah a horší priechod cez steny", ok: true },
            { text: "Má oveľa dlhší dosah a ľahšie prechádza cez hrubé železobetónové steny", ok: false },
            { text: "Znižuje prenosovú rýchlosť na úroveň NFC", ok: false },
            { text: "Frekvencia nemá žiadny vplyv na dosah ani rýchlosť", ok: false }
        ],
        explain: "Vyššia frekvencia (napr. 5 GHz / 6 GHz oproti 2,4 GHz) nesie viac dát, no horšie preniká prekážkami."
    },
    {
        topic: "5. Bezdrôtové technológie",
        q: "Ktorá bezdrôtová technológia pracuje len na vzdialenosť pár centimetrov (napr. bezkontaktné platby mobilom)?",
        choices: [
            { text: "NFC", ok: true },
            { text: "GPS", ok: false },
            { text: "Wi-Fi (IEEE 802.11)", ok: false },
            { text: "4G / LTE", ok: false }
        ],
        explain: "NFC má dosah pár cm, čo zvyšuje bezpečnosť pri platbách mobilom a preukazoch."
    },
    {
        topic: "5. Bezdrôtové technológie",
        q: "Ktorý satelitný navigačný systém patrí Európskej únii (EÚ)?",
        choices: [
            { text: "Galileo", ok: true },
            { text: "GLONASS", ok: false },
            { text: "BeiDou", ok: false },
            { text: "IEEE 802.11", ok: false }
        ],
        explain: "GPS patrí USA, Galileo EÚ, GLONASS Rusku a BeiDou Číne."
    },
    {
        topic: "5. Bezdrôtové technológie",
        q: "Čo je správnym bezpečnostným opatrením pri používaní Wi-Fi?",
        choices: [
            { text: "Šifrovanie WPA2/WPA3, zmena hesla routera a zapnutie VPN/HTTPS na verejnej Wi-Fi", ok: true },
            { text: "Ponechať predvolené výrobné heslo routera a otvorené šifrovanie WEP", ok: false },
            { text: "Posielať heslá do banky cez nešifrovanú verejnú Wi-Fi bez VPN", ok: false },
            { text: "Mať neustále zapnutý viditeľný Bluetooth na verejných miestach", ok: false }
        ],
        explain: "Základom je WPA2/WPA3, silné heslo, aktualizovaný firmvér a na verejnej Wi-Fi VPN + HTTPS."
    }
];

const MATCH_PAIRS = [
    { left: "PCIe 5.0 x16 (1 smer)", right: "~63 GB/s" },
    { left: "SATA III", right: "600 MB/s (prax ~500–560 MB/s)" },
    { left: "USB 2.0", right: "480 Mb/s" },
    { left: "USB4", right: "80 Gbps" },
    { left: "NFC", right: "Dosah pár cm (platby, preukazy)" },
    { left: "Bluetooth (BLE)", right: "Dosah ~10 m, nízka spotreba" },
    { left: "Wi-Fi štandard", right: "WLAN (IEEE 802.11)" },
    { left: "Online UPS", right: "Dvojitá premena bez prepínania" },
    { left: "Galileo", right: "Satelitný navigačný systém EÚ" },
    { left: "1 bajt (B)", right: "8 bitov (b)" }
];

let soundOn = true;
let audioCtx = null;
let currentMode = "exam";
let activePool = [];
let wrongPool = [];
let idx = 0;
let score = 0;
let combo = 1;
let correctTotal = 0;
let history = [];
let timerId = null;
let timeLeft = 15;
let selectedTopicFilter = "all";

let matchState = {
    score: 0,
    lives: 3,
    round: 1,
    selectedLeft: null,
    solvedCount: 0,
    pairs: []
};

let saved = loadSave();

function loadSave() {
    try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return { bestDuel: 0, bestExam: 0, name: "" };
        const p = JSON.parse(raw);
        return {
            bestDuel: Number(p.bestDuel) || 0,
            bestExam: Number(p.bestExam) || 0,
            name: typeof p.name === "string" ? p.name : ""
        };
    } catch (e) {
        return { bestDuel: 0, bestExam: 0, name: "" };
    }
}

function writeSave() {
    try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(saved));
    } catch (e) {}
    updateBestBanner();
}

function savePlayerName(val) {
    saved.name = val.slice(0, 32);
    writeSave();
}

function resetProgress() {
    saved = { bestDuel: 0, bestExam: 0, name: saved.name };
    writeSave();
    beep(320, 0.08);
}

function updateBestBanner() {
    const el = document.getElementById("best-summary");
    if (el) {
        el.textContent = `Najlepšie skóre: ${saved.bestDuel} b. • Najlepšia písomka: ${saved.bestExam}%`;
    }
}

function beep(freq = 540, dur = 0.07) {
    if (!soundOn) return;
    try {
        if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) audioCtx = new Ctx();
        }
        if (!audioCtx) return;
        if (audioCtx.state === "suspended") audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + dur);
    } catch (e) {}
}

function toggleSound() {
    soundOn = !soundOn;
    const btn = document.getElementById("btn-sound");
    if (btn) {
        btn.classList.toggle("active", soundOn);
        btn.textContent = soundOn ? "Zvuk: ON" : "Zvuk: OFF";
    }
    if (soundOn) beep(640, 0.07);
}

function switchTab(tab) {
    beep(500, 0.05);
    ["notes", "duel", "exam", "match"].forEach(k => {
        document.getElementById(`tab-${k}`)?.classList.toggle("active", k === tab);
        document.getElementById(`panel-${k}`)?.classList.toggle("hidden", k !== tab);
    });
    if (tab === "match" && !matchState.pairs.length) {
        initMatchGame();
    }
}

function renderNotes() {
    const pills = document.getElementById("topic-pills");
    const cards = document.getElementById("notes-cards");
    if (!pills || !cards) return;

    pills.innerHTML = "";
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = `chip-btn ${selectedTopicFilter === "all" ? "active" : ""}`;
    allBtn.textContent = "Všetkých 5 okruhov";
    allBtn.onclick = () => { selectedTopicFilter = "all"; renderNotes(); };
    pills.appendChild(allBtn);

    TOPICS.forEach(tp => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = `chip-btn ${selectedTopicFilter === tp.id ? "active" : ""}`;
        b.textContent = tp.name;
        b.onclick = () => { selectedTopicFilter = tp.id; renderNotes(); };
        pills.appendChild(b);
    });

    cards.innerHTML = "";
    TOPICS.filter(tp => selectedTopicFilter === "all" || tp.id === selectedTopicFilter).forEach(tp => {
        const card = document.createElement("div");
        card.className = "note-card";
        card.innerHTML = `
            <h3>${tp.name}</h3>
            <ul>${tp.bullets.map(x => `<li>${x}</li>`).join("")}</ul>
        `;
        cards.appendChild(card);
    });
}

function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function startQuiz(mode, subset = null) {
    clearInterval(timerId);
    beep(660, 0.08);
    currentMode = mode;
    const source = Array.isArray(subset) && subset.length ? subset : QUESTIONS;
    activePool = shuffle(source).map(item => ({
        topic: item.topic,
        q: item.q,
        explain: item.explain,
        choices: shuffle(item.choices)
    }));

    idx = 0;
    score = 0;
    combo = 1;
    correctTotal = 0;
    history = [];

    document.getElementById("lobby-view")?.classList.add("hidden");
    document.getElementById("result-view")?.classList.add("hidden");
    document.getElementById("quiz-view")?.classList.remove("hidden");

    renderQuestion();
}

function renderQuestion() {
    clearInterval(timerId);
    if (idx >= activePool.length) {
        finishQuiz();
        return;
    }

    const item = activePool[idx];
    document.getElementById("q-topic").textContent = item.topic;
    document.getElementById("q-step").textContent = `${idx + 1} / ${activePool.length}`;
    document.getElementById("q-progress").style.width = `${((idx + 1) / activePool.length) * 100}%`;
    document.getElementById("q-title").textContent = item.q;

    const comboBadge = document.getElementById("q-combo");
    const timerBadge = document.getElementById("q-timer");
    if (currentMode === "duel") {
        comboBadge?.classList.remove("hidden");
        timerBadge?.classList.remove("hidden");
        comboBadge.textContent = `Kombo ${combo}x (${score} b.)`;
        timeLeft = 15;
        timerBadge.textContent = `${timeLeft}s`;
        timerId = setInterval(() => {
            timeLeft -= 1;
            timerBadge.textContent = `${Math.max(timeLeft, 0)}s`;
            if (timeLeft <= 5 && timeLeft > 0) beep(380, 0.05);
            if (timeLeft <= 0) {
                clearInterval(timerId);
                recordAnswer(null, true);
            }
        }, 1000);
    } else {
        comboBadge?.classList.add("hidden");
        timerBadge?.classList.add("hidden");
    }

    document.getElementById("q-feedback")?.classList.add("hidden");
    const box = document.getElementById("q-choices");
    box.classList.remove("hidden");
    box.innerHTML = "";

    item.choices.forEach((ch, cIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.innerHTML = `<span class="choice-num">${cIdx + 1}</span><span>${ch.text}</span>`;
        btn.onclick = () => recordAnswer(cIdx, false);
        box.appendChild(btn);
    });
}

function recordAnswer(choiceIdx, timedOut) {
    clearInterval(timerId);
    const item = activePool[idx];
    const picked = !timedOut && choiceIdx !== null ? item.choices[choiceIdx] : null;
    const isOk = Boolean(picked && picked.ok);
    const rightChoice = item.choices.find(c => c.ok);

    if (isOk) {
        correctTotal += 1;
        const gained = currentMode === "duel" ? 10 * combo : 10;
        score += gained;
        combo = Math.min(combo + 1, 3);
        beep(740, 0.07);
    } else {
        combo = 1;
        beep(240, 0.14);
    }

    history.push({
        item,
        pickedText: timedOut ? "Vypršal čas (15 s)" : (picked ? picked.text : ""),
        rightText: rightChoice ? rightChoice.text : "",
        ok: isOk
    });

    document.getElementById("q-choices")?.classList.add("hidden");
    const fb = document.getElementById("q-feedback");
    fb?.classList.remove("hidden");

    const st = document.getElementById("fb-status");
    st.textContent = isOk ? "Správne!" : `Nesprávne — správna odpoveď: ${rightChoice ? rightChoice.text : ""}`;
    st.style.color = isOk ? "var(--ok)" : "var(--bad)";
    document.getElementById("fb-explain").textContent = item.explain;
    document.getElementById("btn-next").textContent = idx + 1 >= activePool.length ? "Zobraziť výsledok" : "Ďalšia otázka";
}

function nextQuestion() {
    beep(600, 0.05);
    idx += 1;
    renderQuestion();
}

function finishQuiz() {
    clearInterval(timerId);
    beep(780, 0.12);
    const total = activePool.length;
    const acc = Math.round((correctTotal / Math.max(total, 1)) * 100);
    const playerName = (saved.name || "").trim() || "Anonym";

    let grade = "Potrebuje zopakovať";
    if (acc >= 85) grade = "Výborný (1)";
    else if (acc >= 70) grade = "Chválitebný (2)";
    else if (acc >= 50) grade = "Dobrý (3)";

    if (currentMode === "duel" && score > saved.bestDuel) saved.bestDuel = score;
    if (acc > saved.bestExam) saved.bestExam = acc;
    writeSave();

    wrongPool = history
        .filter(h => !h.ok)
        .map(h => ({
            topic: h.item.topic,
            q: h.item.q,
            explain: h.item.explain,
            choices: h.item.choices.slice()
        }));

    document.getElementById("quiz-view")?.classList.add("hidden");
    document.getElementById("result-view")?.classList.remove("hidden");

    document.getElementById("res-grade").textContent = `${grade} • ${acc}%`;
    document.getElementById("res-title").textContent =
        currentMode === "duel" ? `Skóre v súboji: ${score} bodov` : `Výsledok písomky: ${correctTotal} / ${total}`;
    document.getElementById("res-meta").textContent = `Hráč: ${playerName} • Úspešnosť: ${acc}%`;

    const wrongBox = document.getElementById("wrong-box");
    const wrongList = document.getElementById("wrong-list");
    const retryBtn = document.getElementById("btn-retry-wrong");
    wrongList.innerHTML = "";

    if (wrongPool.length) {
        wrongBox?.classList.remove("hidden");
        retryBtn?.classList.remove("hidden");
        history.filter(h => !h.ok).forEach(h => {
            const li = document.createElement("li");
            li.innerHTML = `<strong>${h.item.q}</strong><br><span style="color:var(--ok);">Správne: ${h.rightText}</span>`;
            wrongList.appendChild(li);
        });
    } else {
        wrongBox?.classList.add("hidden");
        retryBtn?.classList.add("hidden");
    }

    const allList = document.getElementById("all-history-list");
    allList.innerHTML = "";
    history.forEach((h, i) => {
        const li = document.createElement("li");
        const color = h.ok ? "var(--ok)" : "var(--bad)";
        li.innerHTML = `<strong>${i + 1}. ${h.item.q}</strong> — <span style="color:${color};">${h.pickedText}</span>`;
        allList.appendChild(li);
    });

    sendScore({
        player_name: playerName,
        mode: currentMode,
        title: grade,
        score: currentMode === "duel" ? score : correctTotal,
        accuracy: acc
    });
}

function retryWrong() {
    if (wrongPool.length) startQuiz("exam", wrongPool);
}

function restartQuiz() {
    startQuiz(currentMode);
}

function goLobby() {
    clearInterval(timerId);
    document.getElementById("quiz-view")?.classList.add("hidden");
    document.getElementById("result-view")?.classList.add("hidden");
    document.getElementById("lobby-view")?.classList.remove("hidden");
    loadServerScores();
}

/* PRIRADOVACKA */
function initMatchGame() {
    const subset = shuffle(MATCH_PAIRS).slice(0, 5);
    matchState = {
        score: 0,
        lives: 3,
        round: matchState.round || 1,
        selectedLeft: null,
        solvedCount: 0,
        pairs: subset
    };
    document.getElementById("match-status").textContent = "Vyber pojem vľavo a potom zodpovedajúcu hodnotu vpravo.";
    renderMatchBoard();
}

function renderMatchBoard() {
    document.getElementById("match-score").textContent = String(matchState.score);
    document.getElementById("match-lives").textContent = String(matchState.lives);
    document.getElementById("match-round").textContent = String(matchState.round);

    const leftCol = document.getElementById("match-left");
    const rightCol = document.getElementById("match-right");
    leftCol.innerHTML = "";
    rightCol.innerHTML = "";

    matchState.pairs.forEach((pair, pIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `match-item ${pair.done ? "done" : ""} ${matchState.selectedLeft === pIdx ? "selected" : ""}`;
        btn.textContent = pair.left;
        btn.disabled = Boolean(pair.done) || matchState.lives <= 0;
        btn.onclick = () => {
            beep(560, 0.05);
            matchState.selectedLeft = pIdx;
            renderMatchBoard();
        };
        leftCol.appendChild(btn);
    });

    if (!matchState.rightOrder) {
        matchState.rightOrder = shuffle(matchState.pairs.map((_, i) => i));
    }

    matchState.rightOrder.forEach(origIdx => {
        const pair = matchState.pairs[origIdx];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `match-item ${pair.done ? "done" : ""}`;
        btn.textContent = pair.right;
        btn.disabled = Boolean(pair.done) || matchState.lives <= 0;
        btn.onclick = () => handleRightPick(origIdx);
        rightCol.appendChild(btn);
    });
}

function handleRightPick(rightOrigIdx) {
    if (matchState.selectedLeft === null) {
        document.getElementById("match-status").textContent = "Najprv klikni na pojem v ľavom stĺpci.";
        return;
    }

    if (matchState.selectedLeft === rightOrigIdx) {
        matchState.pairs[rightOrigIdx].done = true;
        matchState.selectedLeft = null;
        matchState.score += 15;
        matchState.solvedCount += 1;
        beep(740, 0.07);
        document.getElementById("match-status").textContent = "Správna dvojica! +15 bodov.";

        if (matchState.solvedCount >= matchState.pairs.length) {
            matchState.round += 1;
            matchState.rightOrder = null;
            const nextSubset = shuffle(MATCH_PAIRS).slice(0, 5);
            matchState.pairs = nextSubset;
            matchState.solvedCount = 0;
            document.getElementById("match-status").textContent = "Výborne! Načítala sa ďalšia sada dvojíc.";
        }
    } else {
        matchState.lives -= 1;
        matchState.selectedLeft = null;
        beep(240, 0.14);
        document.getElementById("match-status").textContent =
            matchState.lives <= 0 ? "Došli životy! Klikni na „Nová sada“." : "Nesprávna dvojica — strácaš 1 život.";
    }

    renderMatchBoard();
}

async function sendScore(payload) {
    try {
        const res = await fetch("/api/scores", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        if (res.ok) {
            const data = await res.json();
            renderServerList(data.recent_runs || []);
        }
    } catch (e) {}
}

async function loadServerScores() {
    try {
        const res = await fetch("/api/scores");
        if (res.ok) {
            const data = await res.json();
            renderServerList(data.recent_runs || []);
        }
    } catch (e) {}
}

function renderServerList(runs) {
    const ul = document.getElementById("server-list");
    if (!ul) return;
    ul.innerHTML = "";
    if (!runs.length) {
        ul.innerHTML = "<li>Zatiaľ žiadne uložené výsledky.</li>";
        return;
    }
    runs.slice().reverse().slice(0, 6).forEach(r => {
        const li = document.createElement("li");
        const modeLabel = r.mode === "duel" ? `${r.score} b.` : `${r.accuracy}%`;
        li.textContent = `${r.player_name} — ${r.title} (${modeLabel})`;
        ul.appendChild(li);
    });
}

document.addEventListener("keydown", e => {
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    const quizOpen = !document.getElementById("quiz-view")?.classList.contains("hidden");
    if (!quizOpen) return;

    const choicesOpen = !document.getElementById("q-choices")?.classList.contains("hidden");
    const fbOpen = !document.getElementById("q-feedback")?.classList.contains("hidden");

    if (choicesOpen && ["1", "2", "3", "4"].includes(e.key)) {
        const pick = parseInt(e.key, 10) - 1;
        if (activePool[idx] && activePool[idx].choices[pick]) {
            e.preventDefault();
            recordAnswer(pick, false);
        }
    } else if (fbOpen && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        nextQuestion();
    }
});

const nameEl = document.getElementById("player-name");
if (nameEl) nameEl.value = saved.name;
updateBestBanner();
renderNotes();
loadServerScores();
