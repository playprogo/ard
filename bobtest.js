// 🤖 BOB TEST: Arcade Guessing Game (wordt alleen geladen door de 🧪 test-alles-knop in de Dev Hub)
// Bob speelt een paar rondes: goed raden, fout raden, iets kopen in de shop en de highscore bewaren.
window.mmBobTest = async check => {
    const g = game;
    const gewoneRonde = () => { for (let i = 0; i < 20; i++) { g.nieuweRonde(); if (!g.belasting && !g.mindswap && !g.baas && !g.blind && !g.tijdreis && !g.lava) return true; } return false; };
    await check('🎮 New round', () => { g.nieuweRonde(); return (g.geheim >= 1 && g.geheim <= g.maxGetal) || 'no secret number'; });
    await check('✅ Guess right', () => { if (!gewoneRonde()) return 'no normal round'; const s0 = g.score; g.command(String(g.geheim)); return g.score > s0 || 'no points for a right guess'; });
    await check('❌ Guess wrong', () => { if (!gewoneRonde()) return 'no normal round'; g.schild = false; const l0 = g.levens; g.command(String(g.geheim === 1 ? 2 : 1)); return g.levens < l0 || 'no life lost'; });
    await check('🛒 Shop: buy a life', () => { g.score = 50; const l0 = g.levens; g.shop.buy(1); return g.levens === l0 + 1 || 'life not added'; });
    await check('🏆 Tournament exists', () => typeof Toernooi === 'function' || 'no tournament');
    await check('💾 Highscore', () => { g.highscore = Math.max(g.highscore, 1); g.bewaarHigh(); return localStorage.getItem('ag_high') !== null || 'not saved'; });
    await check('🌍 M&M Mega', () => { if (!window.mmWereld) return 'mmwereld.js not loaded'; const p0 = mmWereld.W.p; mmWereld.punten(5, 'test'); document.querySelectorAll('.mmwToast').forEach(t => t.remove()); return mmWereld.W.p === p0 + 5 || 'no points'; });
};
