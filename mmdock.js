// =====================================================================
// 📱 M&M DOCK: op een TELEFOON liggen alle zwevende knoppen (shop, kist, trofeeën, Mega, vrienden...)
// niet meer over elkaar heen, maar zitten ze samen achter één menuknop (☰).
// Tik op ☰ → er schuift een paneel omhoog met alle knoppen netjes op een rij.
// Op een computer verandert er NIETS.
// Gedeeld bestand: identieke kopie in 6-spooky-nights/, ard/, blokkenland/, mm-city/, mm-world/js/
// (pas de versie in 6-spooky-nights/ aan en kopieer hem). Waar de ☰ staat: data-plek op de script-tag.
// =====================================================================
(() => {
    const me = document.currentScript;
    const PLEK = (me && me.dataset.plek) || 'right:10px;bottom:10px';
    // de knoppen die in het dock mogen (uit alle games; bestaat er een niet, dan slaan we hem over)
    const IDS = ['mmVriendKnop', 'agShopKnop', 'snShopKnop', 'blShopKnop', 'blOnlineKnop', 'duelKnop', 'locatieKnop', 'mmQuizKnop', 'mmwKnop', 'mmKistKnop', 'mmTrofeeKnop', 'mmNotitieKnop'];
    const isTelefoon = () => innerWidth <= 760 || (matchMedia('(pointer: coarse)').matches && Math.min(innerWidth, innerHeight) <= 760);
    let knop = null, paneel = null;

    function bouw() {
        const st = document.createElement('style');
        st.textContent = `
            #mmDockKnop { position: fixed; ${PLEK}; z-index: 2147483100; width: 46px !important; height: 46px !important; min-width: 0 !important; padding: 0 !important; border-radius: 50% !important; border: 2px solid #a78bfa;
                background: rgba(15,23,42,.92); color: #fff; font: 700 20px system-ui; box-shadow: 0 0 14px #7c3aed88; touch-action: manipulation; }
            #mmDockKnop b { position: absolute; top: -4px; right: -4px; min-width: 18px; height: 18px; border-radius: 9px; background: #ef4444; font-size: 11px; line-height: 18px; }
            #mmDock { position: fixed; left: 8px; right: 8px; bottom: calc(8px + env(safe-area-inset-bottom)); z-index: 2147483101; display: none; flex-wrap: wrap; gap: 8px;
                justify-content: center; padding: 14px 10px 12px; border-radius: 18px; background: rgba(2,6,23,.95); border: 2px solid #7c3aed; box-shadow: 0 0 30px #000a; }
            #mmDock.open { display: flex; }
            #mmDock .dockKop { flex: 0 0 100%; display: flex; justify-content: space-between; align-items: center; color: #c4b5fd; font: 700 13px system-ui; letter-spacing: 2px; margin-bottom: 2px; }
            #mmDock .dockKop button { background: none; border: 0; color: #fff; font-size: 22px; }
            /* de knoppen uit de game: niet meer zweven, maar gewoon in de rij */
            #mmThemaLabel { display: none !important; }   /* (het thema-label is alleen versiering: op een telefoon zit het in de weg) */
            #mmDock > :not(.dockKop) { position: static !important; inset: auto !important; transform: none !important; margin: 0 !important; flex: 0 0 auto; max-width: 100%; }
        `;
        document.head.appendChild(st);
        knop = document.createElement('button'); knop.id = 'mmDockKnop'; knop.textContent = '☰'; knop.title = 'Menu';
        paneel = document.createElement('div'); paneel.id = 'mmDock';
        paneel.innerHTML = '<div class="dockKop"><span>⭐ M&M MENU</span><button type="button" aria-label="close">✕</button></div>';
        knop.onclick = () => paneel.classList.toggle('open');
        paneel.querySelector('.dockKop button').onclick = () => paneel.classList.remove('open');
        // tik je op een knop in het dock, dan gaat het dock dicht (en opent die knop zijn eigen scherm)
        paneel.addEventListener('click', e => { if (e.target.closest('.dockKop')) return; if (e.target.closest('button, a')) setTimeout(() => paneel.classList.remove('open'), 50); });
        document.body.appendChild(knop); document.body.appendChild(paneel);
    }
    /** elke seconde kijken of er (nieuwe) zwevende knoppen zijn, en die in het dock zetten */
    function verzamel() {
        if (!isTelefoon()) return;
        if (!knop) bouw();
        let n = 0;
        IDS.forEach(id => {
            const el = document.getElementById(id); if (!el) return;
            if (el.parentNode !== paneel) paneel.appendChild(el);
            if (getComputedStyle(el).display !== 'none') n++;
        });
        knop.style.display = n ? '' : 'none';
        knop.innerHTML = '☰' + (n ? `<b>${n}</b>` : '');
    }
    const start = () => { verzamel(); setInterval(verzamel, 1000); };
    if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start); else start();
})();
