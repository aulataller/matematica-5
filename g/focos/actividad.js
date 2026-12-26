// Matemática 5, capítulo 9, sección 3.1: P está en la recta OB y en la mediatriz de FB. Con F adentro dibuja una elipse; afuera, una hipérbola.
const FOCOS = (() => {
  const R = 3, G = Math.PI / 180, O = { x: 0, y: 0 }, mod = a => ((a % 360) + 360) % 360, dir = a => ({ x: Math.cos(a * G), y: Math.sin(a * G) });
  const r2 = v => Math.round(v * 100) / 100, afuera = e => Math.hypot(e.F.x, e.F.y) > R;
  // Lugar de P sobre la recta OB, contado desde O hacia B; no existe si la mediatriz es paralela a esa recta.
  const t = (F, a) => { const u = dir(a), k = R - F.x * u.x - F.y * u.y; return Math.abs(k) < 1e-6 ? NaN : (R * R - F.x ** 2 - F.y ** 2) / 2 / k; };
  const P = (F, a) => { const s = t(F, a), u = dir(a); return { x: s * u.x, y: s * u.y }; };
  const cerca = p => Math.abs(p.x) < 9 && Math.abs(p.y) < 7;
  const curva = (g, F, c) => { let d = '', sigue = false, s0 = 0; for (let a = 0; a <= 360; a += .5) { const p = P(F, a), s = t(F, a); if (!isFinite(s) || !cerca(p) || s * s0 < 0) sigue = false; s0 = s; if (!isFinite(s) || !cerca(p)) continue; d += (sigue ? 'L' : 'M') + g.X(p.x).toFixed(2) + ' ' + g.Y(p.y).toFixed(2); sigue = true; } return `<path class="${c}" d="${d}"/>`; };
  return {
    libro: 5, cap: 9, bloque: 3, titulo: 'De la elipse a la hipérbola', ruta: '9/hiperbola', alto: 288, k: 30, ox: 138, oy: 144,
    inicio(e) { e.F = { x: 2, y: 0 }; e.b = 70; e.m = []; },
    entra(e, paso, g, ya) { if (paso < 2) e.F = { x: 2, y: 0 }; else if (paso === 2 && !ya) e.F = { x: 2, y: 0 }; else if (!afuera(e)) e.F = { x: 5, y: 0 }; e.m = []; },
    asas: {
      B: { nombre: 'Punto B de la circunferencia', salto: .2, en: e => ({ x: R * dir(e.b).x, y: R * dir(e.b).y }),
        mover(e, p) {
          if (Math.hypot(p.x, p.y) < .5) return;
          const a = e.b, b = mod(Math.round(Math.atan2(p.y, p.x) / G / 2) * 2), d = mod(b - a + 180) - 180; e.b = b;
          // El rastro no deja huecos aunque el dedo vaya rápido.
          for (let i = 0; i <= Math.abs(d); i += 2) { const c = mod(a + Math.sign(d) * i); if (!e.m.includes(c)) e.m.push(c); }
        } },
      F: { nombre: 'Punto F', pasos: [2, 3], salto: .3, en: e => e.F,
        mover(e, p, g, paso, tecla) {
          let q = { x: entre(p.x, -4, 6.4), y: entre(p.y, -4.2, 4.2) }; const d = Math.hypot(q.x, q.y) || 1;
          // Con el teclado, un paso hacia la circunferencia la cruza de un salto.
          const adentro = tecla ? (afuera(e) ? paso < 3 && d < 3.45 : d < 2.65) : d < R, de = adentro ? Math.min(d, 2.5) : Math.max(d, 3.6);
          if (paso === 3 && adentro) return; // en la última pregunta F queda afuera
          q = { x: Math.round(q.x * de / d * 10) / 10, y: Math.round(q.y * de / d * 10) / 10 };
          if (dist(q, e.F) > .01) { e.F = q; e.m = []; }
        } }
    },
    dibujo(e, g, paso, ya) {
      const F = e.F, B = { x: R * dir(e.b).x, y: R * dir(e.b).y }, p = P(F, e.b), hay = isFinite(p.x) && Math.abs(p.x) < 60 && Math.abs(p.y) < 60, u = dir(e.b);
      const l = dist(F, B) || 1, n = { x: -(B.y - F.y) / l, y: (B.x - F.x) / l }, M = { x: (B.x + F.x) / 2, y: (B.y + F.y) / 2 };
      const rot = (q, s, c) => { const d = Math.hypot(q.x, q.y) || 1; return g.txt(q, s, q.x / d * 18, -q.y / d * 18, c); };
      return g.circ(O, R, 'fino') + (ya ? curva(g, F, 'lc') : e.m.map(a => P(F, a)).filter(cerca).map(q => g.pto(q, 'pc', 3)).join(''))
        + g.seg({ x: -14 * u.x, y: -14 * u.y }, { x: 14 * u.x, y: 14 * u.y }, 'fino hilo') + g.seg(F, B, 'fino guion') + g.seg({ x: M.x - 14 * n.x, y: M.y - 14 * n.y }, { x: M.x + 14 * n.x, y: M.y + 14 * n.y }, 'fino')
        + (hay ? g.seg(O, p, 'la') + g.seg(p, F, 'lb') + g.pto(p, 'fijo', 6) : '') + g.pto(O) + g.pto(F) + g.txt(O, 'O', -u.x * 17, u.y * 17) + g.txt(F, 'F', 0, e.b > 180 ? -18 : 20) + rot(B, 'B')
        + (hay && cerca(p) ? g.txt(p, 'P', u.y * 17, u.x * 17) : '');
    },
    datos(e) {
      const s = t(e.F, e.b); if (!isFinite(s) || Math.abs(s) > 60) return '<p class="estado">La mediatriz y la recta OB casi no se cortan: P está muy lejos.</p>';
      // PF sale de PO y del radio, para que el redondeo no rompa la cuenta.
      const a = r2(Math.abs(s)), b = afuera(e) ? r2(s < 0 ? a + R : a - R) : r2(R - a);
      return `<div class="pares">${[['PO', a, 'pa'], ['PF', b, 'pb'], ['Suma', r2(a + b), ''], ['Dif.', r2(Math.abs(a - b)), '']].map(([n, v, c]) => `<span class="${c}">${n}<br>${num(v, 2)}</span>`).join('')}</div>`;
    },
    pasos: [
      { q: 'Mové B por toda la circunferencia. ¿Qué curva va marcando P?', ops: ['Una elipse', 'Una parábola', 'Una circunferencia'], ok: 0,
        no: { 1: 'Dale la vuelta completa: ¿la curva se cierra?', 2: 'Dale la vuelta completa: ¿mide lo mismo de ancho que de alto?' },
        si: 'Sí. Sus focos son O y F.' },
      { q: 'Mové B y mirá los números. ¿Qué queda fijo?', ops: ['PO', 'La diferencia entre PO y PF', 'La suma de PO y PF'], ok: 2,
        no: { 0: 'Mové B y mirá si cambia.', 1: 'Mové B y mirá si cambia.' },
        si: 'Sí. P está en la mediatriz: PF = PB. Entonces PO + PF = PO + PB, que es el radio.' },
      { q: 'Sacá F de la circunferencia y volvé a mover B. ¿Qué curva aparece?', cortas: true, ops: ['Elipse', 'Parábola', 'Hipérbola'], ok: 2,
        no: { 0: 'Llevá F afuera y dale a B la vuelta completa.', 1: 'Llevá F afuera y dale a B la vuelta completa: ¿cuántas ramas hay?' },
        si: 'Sí, con sus dos ramas. Los focos siguen siendo O y F.' },
      { q: 'Ahora F está afuera. ¿Qué queda fijo al mover B?', ops: ['La suma de PO y PF', 'La diferencia entre PO y PF', 'PF'], ok: 1,
        no: { 0: 'Mové B y mirá si cambia.', 2: 'Mové B y mirá si cambia.' },
        si: 'Sí. PF = PB otra vez, pero P ya no está entre O y B: la diferencia entre PO y PB es el radio.' }
    ],
    cierre: '¡Muy bien! Ahora pensá qué curva dibuja P si F está justo en O.'
  };
})();
