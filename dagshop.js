'use strict';
// =====================================================================
// 🎟️ TICKETS + 🛍️ DAILY SHOP (Arcade Guessing Game)
//   🎟️ Elke gewonnen ronde = 1 ticket (een baas = 3 tickets).
//   🛍️ Elke dag 3 boosts voor je VOLGENDE ronde (iedereen dezelfde) en soms (1 op de 5 dagen)
//   het ⏱️ 10-MIN ADMIN PANEL. Super duur! Zolang je admin-tijd loopt verdien je geen tickets.
// =====================================================================
const AG_ADMIN_PRIJS = 300, AG_ADMIN_MINUTEN = 10;
const AG_BOOSTS = {
    levens: { icoon: '❤️', naam: '+2 LIVES', uitleg: 'Next round: 2 extra lives', prijs: 25 },
    schild: { icoon: '🛡️', naam: 'SHIELD', uitleg: 'Next round: your first mistake is blocked', prijs: 20 },
    viewer: { icoon: '🔮', naam: 'FREE VIEWER', uitleg: 'Next round: you hear which half the number is in', prijs: 15 },
    combo: { icoon: '⚡', naam: 'x2 COMBO', uitleg: 'Next round: double points', prijs: 30 }
};
const agLees = (k, x) => { try { const v = localStorage.getItem(k); return v === null ? x : JSON.parse(v); } catch (e) { return x; } };
const agZet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* */ } };
let tickets = Number(agLees('ag_tickets', 0)) || 0;
const agAdminOver = () => Math.max(0, (Number(agLees('ag_admin_tot', 0)) || 0) - Date.now());
const agDagNr = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
const agDevShop = () => (typeof mmShopVandaag === 'function' ? mmShopVandaag('ag') : null);   // (heeft een dev de shop van vandaag gekozen in de Dev Hub?)
const agAdminVandaag = () => { const dev = agDevShop(); return dev ? dev.some(i => i.soort === 'admin') : ((agDagNr() * 2654435761 + 21) >>> 0) % 5 === 0; };
function agDagItems() {
    let x = agDagNr() * 9301 + 17; const r = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
    const dev = agDevShop();
    const lijst = (dev ? dev.filter(i => i.soort === 'boost' && AG_BOOSTS[i.id]).map(i => i.id) : Object.keys(AG_BOOSTS).sort(() => r() - 0.5).slice(0, 3)).map(id => ({ soort: 'boost', id, ...AG_BOOSTS[id] }));
    if (agAdminVandaag()) lijst.push({ soort: 'admin', id: 'admin10', icoon: '🛠️', naam: `${AG_ADMIN_MINUTEN}-MIN ADMIN PANEL`, uitleg: 'The dev cheat panel for 10 minutes', prijs: AG_ADMIN_PRIJS });
    return lijst;
}
const agEchteDev = () => { const k = document.getElementById('cheatKnop'); return !!(k && k.dataset.dev === '1'); };

setTimeout(() => {
    // 🎟️ tickets voor een gewonnen ronde (niet tijdens gekochte admin-tijd)
    const oudWin = game.gewonnen.bind(game);
    game.gewonnen = function () {
        const baas = game.baas;
        oudWin();
        if (agAdminOver() > 0 && !agEchteDev()) return;
        const erbij = baas ? 3 : 1;
        tickets += erbij; agZet('ag_tickets', tickets); agTekenKnop();
        game.screen.log(`🎟️ +${erbij} ticket${erbij > 1 ? 's' : ''} for the 🛍️ daily shop!`, 'log-success');
    };
    // 🚀 boosts: bij het begin van de volgende ronde gebruiken we ze
    const oudReset = game.resetRonde.bind(game);
    game.resetRonde = function () {
        oudReset.apply(game, arguments);
        const klaar = agLees('ag_boosts', []); if (!klaar.length) return;
        agZet('ag_boosts', []);
        if (klaar.includes('levens')) { game.levens += 2; game.maxLevens += 2; }
        if (klaar.includes('schild')) game.schild = true;
        if (klaar.includes('combo')) game.combo = Math.max(game.combo, 2);
        setTimeout(() => {
            if (klaar.includes('viewer') && game.geheim) { const h = Math.floor(game.maxGetal / 2); game.screen.log(game.geheim <= h ? `🔮 Free viewer: the number is between 1 and ${h}!` : `🔮 Free viewer: the number is between ${h + 1} and ${game.maxGetal}!`, 'log-success'); }
            game.screen.log(`🚀 Boosts active: ${klaar.map(id => AG_BOOSTS[id].icoon + ' ' + AG_BOOSTS[id].naam).join(', ')}`, 'log-success');
            game.render();
        }, 50);
    };
    // ⏱️ gekochte admin-tijd: het 🛠️ paneel (hetzelfde als voor devs)
    if (agAdminOver() > 0 && typeof agDevCheck === 'function') agDevCheck('', true);
    setInterval(() => {
        const k = document.getElementById('cheatKnop'); if (!k || k.dataset.dev === '1') return;
        const aan = agAdminOver() > 0;
        k.style.display = aan ? '' : 'none';
        if (!aan) { const v = document.getElementById('cheatVak'); if (v) v.hidden = true; if (agGod) { agGod = false; agMelding('⏱️ ADMIN TIME IS OVER!'); } if (mmDev) mmDev = false; }
    }, 1000);
}, 0);

// ---------------------------------------------------------------------
// 🛍️ de shop zelf: een knop linksonder en een venster
// ---------------------------------------------------------------------
const agKnop = document.createElement('button'); agKnop.id = 'agShopKnop';
const agVak = document.createElement('div'); agVak.id = 'agShopVak'; agVak.hidden = true;
function agTekenKnop() { agKnop.textContent = `🛍️ DAILY SHOP • ${tickets} 🎟️`; }
function agMelding(t) { const m = document.createElement('div'); m.className = 'agMelding'; m.textContent = t; document.body.appendChild(m); setTimeout(() => m.remove(), 2600); }
function agTekenShop() {
    const tot = new Date(); tot.setHours(24, 0, 0, 0); const over = tot - Date.now();
    agVak.innerHTML = '';
    const kop = document.createElement('div'); kop.className = 'agKop'; kop.textContent = `🛍️ DAILY SHOP • ${tickets} 🎟️`;
    const sub = document.createElement('div'); sub.className = 'agSub'; sub.textContent = `New items in ${Math.floor(over / 3600000)}h ${Math.floor(over / 60000) % 60}m • boosts work in your NEXT round • 🎟️ = win rounds`;
    const raster = document.createElement('div'); raster.className = 'agRaster';
    agDagItems().forEach(it => {
        const heb = it.soort === 'admin' ? (agAdminOver() > 0 || agEchteDev()) : agLees('ag_boosts', []).includes(it.id);
        const k = document.createElement('div'); k.className = 'agKaart' + (it.soort === 'admin' ? ' zeldzaam' : '');
        const ic = document.createElement('div'); ic.className = 'agIcoon'; ic.textContent = it.icoon;
        const n = document.createElement('b'); n.textContent = (it.soort === 'admin' ? '⏱️ RARE! ' : '') + it.naam;
        const u = document.createElement('small'); u.textContent = it.uitleg;
        const b = document.createElement('button'); b.textContent = heb ? (it.soort === 'admin' ? '✅ ACTIVE' : '✅ READY') : `${it.prijs} 🎟️`;
        b.disabled = heb || tickets < it.prijs;
        b.addEventListener('click', () => agKoop(it));
        k.append(ic, n, u, b); raster.appendChild(k);
    });
    const dicht = document.createElement('button'); dicht.className = 'agDicht'; dicht.textContent = '✕ CLOSE'; dicht.addEventListener('click', () => { agVak.hidden = true; });
    agVak.append(kop, sub, raster, dicht);
}
function agKoop(it) {
    if (!agDagItems().some(x => x.id === it.id) || tickets < it.prijs) return;
    if (it.soort === 'admin') {
        if (agAdminOver() > 0 || agEchteDev()) return;
        tickets -= it.prijs; agZet('ag_admin_tot', Date.now() + AG_ADMIN_MINUTEN * 60 * 1000);
        if (typeof agDevCheck === 'function') agDevCheck('', true);
        agMelding(`🛠️ ADMIN PANEL UNLOCKED for ${AG_ADMIN_MINUTEN} minutes! (no tickets while you use it)`);
    } else {
        const lijst = agLees('ag_boosts', []); if (lijst.includes(it.id)) return;
        tickets -= it.prijs; lijst.push(it.id); agZet('ag_boosts', lijst);
        agMelding(`${it.icoon} ${it.naam} is ready for your next round!`);
    }
    agZet('ag_tickets', tickets); agTekenKnop(); agTekenShop();
}
agKnop.addEventListener('click', () => { agVak.hidden = !agVak.hidden; if (!agVak.hidden) agTekenShop(); });
agTekenKnop();
document.body.append(agKnop, agVak);
(() => {
    const st = document.createElement('style');
    st.textContent = `#agShopKnop{position:fixed;left:10px;bottom:10px;z-index:9990;padding:8px 12px;border-radius:12px;border:2px solid #facc15;background:rgba(20,16,4,.92);color:#fef08a;font:700 13px monospace;cursor:pointer}
        #agShopVak{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9995;width:min(560px,calc(100vw - 24px));max-height:85vh;overflow:auto;box-sizing:border-box;padding:16px;border-radius:16px;background:rgba(10,10,18,.97);border:2px solid #facc15;color:#fef9c3;font-family:monospace;box-shadow:0 0 40px rgba(250,204,21,.35)}
        #agShopVak[hidden]{display:none} .agKop{font:800 18px monospace;color:#fde047} .agSub{font-size:12px;color:#d6d3d1;margin:4px 0 12px}
        .agRaster{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
        .agKaart{padding:12px;border-radius:12px;background:#1c1917;border:1px solid #78716c;text-align:center;display:grid;gap:4px} .agKaart.zeldzaam{border:2px solid #f472b6;box-shadow:0 0 14px rgba(244,114,182,.45)}
        .agIcoon{font-size:30px} .agKaart small{color:#d6d3d1} .agKaart button,.agDicht{margin-top:4px;padding:8px;border:0;border-radius:10px;font-weight:800;cursor:pointer;background:#facc15;color:#1c1917;font-family:monospace}
        .agKaart button:disabled{opacity:.5;cursor:default} .agDicht{width:100%;margin-top:12px;background:#44403c;color:#fff}
        .agMelding{position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:9999;padding:10px 16px;border-radius:12px;background:#1c1917;border:2px solid #facc15;color:#fde68a;font:800 15px monospace}`;
    document.head.appendChild(st);
})();

// =====================================================================
// 🏆 TROFEEËNPAD (trofeepad.js): een ronde winnen = +1 🏆 (een baas = +3). Beloningen: tickets en gratis boosts
// =====================================================================
const agTrofeeTickets = n => ({ icoon: '🎟️', tekst: `${n} tickets`, geef() { tickets += n; agZet('ag_tickets', tickets); agTekenKnop(); } });
const agTrofeeBoost = id => ({ icoon: AG_BOOSTS[id].icoon, tekst: `Free ${AG_BOOSTS[id].naam} (next round)`, geef() { const l = agLees('ag_boosts', []); if (!l.includes(id)) l.push(id); agZet('ag_boosts', l); } });
window.MM_TROFEE_PAD = [
    agTrofeeTickets(5), agTrofeeTickets(6), agTrofeeTickets(7), agTrofeeTickets(8), agTrofeeBoost('levens'),
    agTrofeeTickets(9), agTrofeeTickets(10), agTrofeeTickets(11), agTrofeeTickets(12), agTrofeeTickets(30),
    agTrofeeTickets(13), agTrofeeTickets(14), agTrofeeTickets(15), agTrofeeTickets(16), agTrofeeBoost('combo'),
    agTrofeeTickets(18), agTrofeeTickets(20), agTrofeeTickets(22), agTrofeeTickets(24), agTrofeeTickets(100)
];
window.MM_TROFEE_BONUS = agTrofeeTickets(10);
window.MM_TROFEE_MAG = () => agEchteDev() || !(agAdminOver() > 0);
setTimeout(() => {
    const oud = game.gewonnen.bind(game);
    game.gewonnen = function () { const baas = game.baas; oud(); if (typeof mmTrofee === 'function') mmTrofee(baas ? 3 : 1, baas ? 'boss defeated' : 'round won'); };
}, 0);

// 🎁 WEKELIJKSE KIST (weekkist.js): 15 tickets + een gratis boost voor je volgende ronde
window.MM_KIST = { tekst: '🎟️ 15 tickets + a free boost for your next round', geef() { tickets += 15; agZet('ag_tickets', tickets); agTekenKnop(); const ids = Object.keys(AG_BOOSTS), l = agLees('ag_boosts', []), id = ids[Math.floor(Math.random() * ids.length)]; if (!l.includes(id)) l.push(id); agZet('ag_boosts', l); } };

// =====================================================================
// 👥 DUEL: raadspel tegen een vriend (om de beurt op hetzelfde toetsenbord). Wie het getal het eerst raadt, wint!
// =====================================================================
const DUEL_MAX = 50;
let duel = null;
const duelKnop = document.createElement('button'); duelKnop.id = 'duelKnop'; duelKnop.textContent = '👥 DUEL';
const duelVak = document.createElement('div'); duelVak.id = 'duelVak'; duelVak.hidden = true;
function duelStart() {
    duel = { geheim: 1 + Math.floor(Math.random() * DUEL_MAX), beurt: 0, pogingen: [0, 0], laag: 1, hoog: DUEL_MAX, klaar: false, log: [] };
    duelTeken('🎲 New secret number between 1 and ' + DUEL_MAX + '! Player 1 starts.');
}
function duelTeken(bericht) {
    if (bericht) duel.log.unshift(bericht);
    const kleur = ['#22d3ee', '#f472b6'][duel.beurt];
    duelVak.innerHTML = '';
    const kop = document.createElement('div'); kop.className = 'duelKop'; kop.textContent = '👥 GUESS DUEL';
    const stand = document.createElement('div'); stand.className = 'duelStand';
    stand.innerHTML = `<span style="color:#22d3ee">🔵 PLAYER 1 • ${duel.pogingen[0]} tries</span><span style="color:#f472b6">🩷 PLAYER 2 • ${duel.pogingen[1]} tries</span>`;
    const hint = document.createElement('div'); hint.className = 'duelHint'; hint.textContent = duel.klaar ? '' : `The number is between ${duel.laag} and ${duel.hoog}`;
    const beurt = document.createElement('div'); beurt.className = 'duelBeurt'; beurt.style.color = kleur;
    beurt.textContent = duel.klaar ? '🏆 GAME OVER' : `${duel.beurt === 0 ? '🔵 PLAYER 1' : '🩷 PLAYER 2'}: your turn!`;
    duelVak.append(kop, stand, hint, beurt);
    if (!duel.klaar) {
        const rij = document.createElement('div'); rij.className = 'duelRij';
        const inp = document.createElement('input'); inp.type = 'number'; inp.min = 1; inp.max = DUEL_MAX; inp.placeholder = '?'; inp.style.borderColor = kleur;
        const b = document.createElement('button'); b.textContent = 'GUESS'; b.style.background = kleur;
        const gok = () => duelGok(parseInt(inp.value, 10));
        b.addEventListener('click', gok); inp.addEventListener('keyup', e => { e.stopPropagation(); if (e.key === 'Enter') gok(); });
        rij.append(inp, b); duelVak.appendChild(rij); setTimeout(() => inp.focus(), 0);
    }
    const log = document.createElement('div'); log.className = 'duelLog'; duel.log.slice(0, 6).forEach(t => { const r = document.createElement('div'); r.textContent = t; log.appendChild(r); });
    const onder = document.createElement('div'); onder.className = 'duelRij';
    const opnieuw = document.createElement('button'); opnieuw.textContent = '🔄 NEW DUEL'; opnieuw.addEventListener('click', duelStart);
    const dicht = document.createElement('button'); dicht.textContent = '✕ CLOSE'; dicht.style.background = '#44403c'; dicht.style.color = '#fff'; dicht.addEventListener('click', () => { duelVak.hidden = true; });
    onder.append(opnieuw, dicht);
    duelVak.append(log, onder);
}
function duelGok(g) {
    if (!duel || duel.klaar) return;
    if (!(g >= 1 && g <= DUEL_MAX)) return duelTeken(`⚠️ Type a number from 1 to ${DUEL_MAX}`);
    const wie = duel.beurt === 0 ? '🔵 Player 1' : '🩷 Player 2';
    duel.pogingen[duel.beurt]++;
    if (g === duel.geheim) {
        duel.klaar = true;
        if (game.sound) game.sound.play('winst');
        tickets += 2; agZet('ag_tickets', tickets); agTekenKnop();
        return duelTeken(`🏆 ${wie} WINS! The number was ${duel.geheim} (${duel.pogingen[duel.beurt]} tries). +2 🎟️`);
    }
    if (g < duel.geheim) duel.laag = Math.max(duel.laag, g + 1); else duel.hoog = Math.min(duel.hoog, g - 1);
    if (game.sound) game.sound.play('fout');
    const tekst = `${wie} guessed ${g}: ${g < duel.geheim ? '⬆️ HIGHER' : '⬇️ LOWER'}`;
    duel.beurt = 1 - duel.beurt;
    duelTeken(tekst);
}
duelKnop.addEventListener('click', () => { duelVak.hidden = !duelVak.hidden; if (!duelVak.hidden) { if (!duel || duel.klaar) duelStart(); else duelTeken(); } });
duelVak.addEventListener('keydown', e => e.stopPropagation());
document.body.append(duelKnop, duelVak);
(() => {
    const st = document.createElement('style');
    st.textContent = `#duelKnop{position:fixed;left:10px;bottom:52px;z-index:9990;padding:8px 12px;border-radius:12px;border:2px solid #f472b6;background:rgba(30,6,20,.92);color:#fbcfe8;font:700 13px monospace;cursor:pointer}
        #duelVak{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:9995;width:min(440px,calc(100vw - 24px));box-sizing:border-box;padding:16px;border-radius:16px;background:rgba(10,10,18,.97);border:2px solid #f472b6;color:#fdf2f8;font-family:monospace;box-shadow:0 0 40px rgba(244,114,182,.35);display:grid;gap:8px}
        #duelVak[hidden]{display:none} .duelKop{font:900 20px monospace;color:#f9a8d4;text-align:center} .duelStand{display:flex;justify-content:space-between;font-weight:700;font-size:13px}
        .duelHint{text-align:center;color:#d6d3d1} .duelBeurt{text-align:center;font:900 18px monospace} .duelRij{display:flex;gap:8px}
        .duelRij input{flex:1;padding:10px;border-radius:10px;border:2px solid;background:#0c0a09;color:#fff;font:700 20px monospace;text-align:center}
        .duelRij button{flex:1;padding:10px;border:0;border-radius:10px;font:800 14px monospace;cursor:pointer;background:#facc15;color:#1c1917}
        .duelLog{min-height:90px;font-size:13px;color:#e7e5e4;display:grid;gap:2px;align-content:start} .duelLog div:first-child{color:#fde047;font-weight:700}`;
    document.head.appendChild(st);
})();
