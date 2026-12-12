// 🧠 DE EVIL BOB-QUIZ: vragen over het hele M&M-universum (Arcade Guessing Game én de M&M Studios-website)
// 10 willekeurige vragen, 4 antwoorden, 15 seconden per vraag. Snel antwoorden = meer punten!
(() => {
    const VRAGEN = [   // [vraag, goed antwoord, fout, fout, fout]
        ['Who escaped into the M&M servers as a virus?', 'Evil Bob', 'Bob', 'The Trojan King', 'Glitchy'],
        ['What do you put in your laptop in M&M World to start the antivirus?', 'The datastick', 'A floppy disk', 'A coin', 'A key'],
        ['How many levels does M&M World have?', '25', '10', '50', '7'],
        ['Which boss guards level 5 of M&M World?', 'The Trojan King', 'The Worm Mother', 'Evil Bob', 'The Ransomware Knight'],
        ['What is the name of the very first M&M season?', 'THE RIFT', 'THE FROZEN CORE', 'GLITCH CITY', 'OMEGA BOB'],
        ['How long does one M&M season last?', '3.5 weeks', '1 week', '1 month', '1 year'],
        ['What color is the Virus Hunter suit?', 'Green', 'Red', 'Purple', 'Gold'],
        ['In Kingdom Defense, what do you build to stop the blobs?', 'Towers', 'Walls', 'Cars', 'Boats'],
        ['In Blokkenland, what must be near a door before a villager moves in?', 'A bed', 'A torch', 'A chest', 'A flower'],
        ['In 6 Spooky Nights, what runs out if you keep the barriers closed too long?', 'The battery', 'Your health', 'The clock', 'Your score'],
        ['Which M&M game is a robot city on an island?', 'M&M City', 'Robot Arena', 'Blokkenland', 'M&M World'],
        ['What do you look for in every game to free Bob?', 'A hidden 💾 chip', 'A golden key', 'A red button', 'A treasure map'],
        ['Which color is the new ghost in the secret night 7?', 'Green', 'Blue', 'Purple', 'Red'],
        ['Which weapon do you unlock after level 2 in M&M World?', 'The Firewall Sword', 'The Format Bomb', 'Freeze.exe', 'The Reboot Hammer'],
        ['What does the 🌍 button in every M&M game show?', 'M&M Mega', 'The settings', 'The shop', 'A map'],
        ['In M&M City, what can you drive on the sea?', 'A speedboat', 'A train', 'A tank', 'A bus'],
        ['Which key opens your laptop in M&M World?', 'L', 'E', 'F', 'Q'],
        ['What happens to your games when Evil Bob becomes a virus?', 'They glitch', 'They get faster', 'They turn off', 'Nothing'],
        ['What is the name of the M&M Studios test robot?', 'Bob', 'Robo', 'Beep', 'Max'],
        ['What is the currency in Bob\'s shop in Kingdom Defense?', 'BobC', 'Bolts', 'Gems', 'Tickets'],
        ['Who is the final boss of M&M World?', 'Evil Bob', 'The Spam Mothership', 'The Worm Mother', 'The Trojan King'],
        ['What is the winter mini game on the M&M Studios website?', 'Present Catch', 'Egg Hunt', 'Beach Ball', 'Leaf Catch'],
        ['In Arcade Guessing Game, what shows up every 5th round?', 'A boss', 'A shop', 'A tax audit', 'A rainbow'],
        ['How many weapons can you unlock in M&M World?', '7', '3', '12', '25'],
        ['What does the Format Bomb do in M&M World?', 'It explodes in a big circle', 'It freezes enemies', 'It heals you', 'It opens firewalls'],
        ['In M&M World, how do you open a firewall?', 'Hack it with your laptop', 'Jump over it', 'Wait 10 seconds', 'Shoot it'],
        ['What do Trojans do in M&M World when you destroy them?', 'Split into two glitches', 'Explode', 'Run away', 'Turn into a databit'],
        ['What do you get for beating M&M World?', 'An exclusive Virus Hunter reward', 'Nothing', 'A real trophy', '1 bolt']
    ];
    const meng = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const css = document.createElement('style');
    css.textContent = `.mmQuiz{position:fixed;inset:0;z-index:99990;background:radial-gradient(#3b0764ee,#020617f5);display:grid;place-items:center;font-family:system-ui;color:#fff;padding:14px;box-sizing:border-box}
        .mmQuiz .doos{width:min(620px,94vw);background:#0f172a;border:2px solid #ef4444;border-radius:18px;padding:20px;box-shadow:0 0 40px #ef444455;text-align:center}
        .mmQuiz h2{margin:0 0 4px;color:#f87171;letter-spacing:2px}.mmQuiz .vraag{font-size:20px;font-weight:700;margin:14px 0}
        .mmQuiz .antw{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mmQuiz button{padding:12px;border-radius:12px;border:2px solid #334155;background:#1e293b;color:#fff;font-size:16px;cursor:pointer;font-weight:700}
        .mmQuiz button:hover{border-color:#22d3ee}.mmQuiz .goed{background:#166534!important;border-color:#4ade80!important}.mmQuiz .fout{background:#7f1d1d!important;border-color:#ef4444!important}
        .mmQuiz .balk{height:8px;border-radius:4px;background:#1e293b;overflow:hidden;margin-top:12px}.mmQuiz .balk i{display:block;height:100%;background:linear-gradient(90deg,#4ade80,#facc15,#ef4444);transition:width .1s linear}
        @media(max-width:500px){.mmQuiz .antw{grid-template-columns:1fr}}`;
    document.head.appendChild(css);
    /** start de quiz: klaar(goed, punten) wordt aangeroepen aan het eind */
    function start(opties = {}) {
        const lijst = meng(VRAGEN).slice(0, 10), laag = document.createElement('div'); laag.className = 'mmQuiz'; document.body.appendChild(laag);
        let nr = 0, goed = 0, punten = 0, tik = null;
        const sleutel = 'mm_quiz_best';
        function vraag() {
            const [v, juist, ...fout] = lijst[nr], keuzes = meng([juist, ...fout]); let tijd = 15, klaar = false;
            laag.innerHTML = `<div class="doos"><h2>🧠 EVIL BOB QUIZ</h2><div style="opacity:.7">Question ${nr + 1}/10 • ✅ ${goed} • ⭐ ${punten}</div>
                <div class="vraag">${v}</div><div class="antw">${keuzes.map(k => `<button>${k}</button>`).join('')}</div><div class="balk"><i style="width:100%"></i></div></div>`;
            const balk = laag.querySelector('.balk i'), knoppen = [...laag.querySelectorAll('.antw button')];
            const kies = b => {
                if (klaar) return; klaar = true; clearInterval(tik);
                const isGoed = b && b.textContent === juist;
                knoppen.forEach(k => { if (k.textContent === juist) k.classList.add('goed'); else if (k === b) k.classList.add('fout'); });
                if (isGoed) { goed++; punten += 10 + Math.ceil(tijd); }
                setTimeout(() => { nr++; if (nr < lijst.length) vraag(); else eind(); }, 1100);
            };
            knoppen.forEach(k => { k.onclick = () => kies(k); });
            tik = setInterval(() => { tijd -= 0.1; balk.style.width = Math.max(0, tijd / 15 * 100) + '%'; if (tijd <= 0) kies(null); }, 100);
        }
        function eind() {
            let best = 0; try { best = Number(localStorage.getItem(sleutel)) || 0; } catch (e) { /* */ }
            const record = punten > best; if (record) try { localStorage.setItem(sleutel, String(punten)); } catch (e) { /* */ }
            const titel = goed === 10 ? '👑 M&M GRANDMASTER!' : goed >= 8 ? '🏆 Virus Expert!' : goed >= 5 ? '🙂 Not bad!' : '😈 Evil Bob laughs at you...';
            laag.innerHTML = `<div class="doos"><h2>🧠 QUIZ OVER</h2><div class="vraag">${titel}</div><p>✅ ${goed}/10 correct • ⭐ <b>${punten}</b> points${record ? ' • 🎉 NEW RECORD!' : ` • best: ${best}`}</p>${opties.beloning ? `<p style="color:#4ade80">${opties.beloning(goed, punten)}</p>` : ''}
                <div style="display:flex;gap:10px;justify-content:center;margin-top:12px"><button data-q="opnieuw">🔁 AGAIN</button><button data-q="dicht">✕ CLOSE</button></div></div>`;
            laag.querySelector('[data-q="opnieuw"]').onclick = () => { laag.remove(); start(opties); };
            laag.querySelector('[data-q="dicht"]').onclick = () => { laag.remove(); if (opties.dicht) opties.dicht(); };
        }
        vraag();
    }
    window.mmQuiz = { start, VRAGEN };
})();
