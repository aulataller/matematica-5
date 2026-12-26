// Matemática 5, capítulo 2, sección 3: x³ + x y x³ − x, con sus reflejos en y = x.
const INVERSA = (() => {
  const V = { x0: -5, x1: 5, y0: -4, y1: 4 }, F = [x => x ** 3 + x, x => x ** 3 - x], cual = paso => paso ? 1 : 0;
  const curva = (g, f, c, vuelta) => { let d = ''; for (let i = -180; i <= 180; i++) { const t = i / 100, y = f(t), p = vuelta ? { x: y, y: t } : { x: t, y }; d += (d ? 'L' : 'M') + g.X(p.x).toFixed(2) + ' ' + g.Y(p.y).toFixed(2); } return `<path class="${c}" d="${d}"/>`; };
  // Soluciones de x³ − x = v, ordenadas; los dos valores donde se juntan cuentan una vez.
  const cortes = v => { const r = [], f = x => x ** 3 - x - v; for (let i = -400; i < 400; i++) { let a = i / 200 + .0013, b = a + .005; if (f(a) * f(b) > 0) continue; for (let k = 0; k < 40; k++) { const c = (a + b) / 2; if (f(a) * f(c) <= 0) b = c; else a = c; } r.push(a); } return r; };
  const valor = v => (Math.abs(v * 100 - Math.round(v * 100)) < 1e-7 ? '=' : '≈');
  return {
    libro: 5, cap: 2, bloque: 1, titulo: 'Una función y su espejo', ruta: '2/grafico', alto: 272, k: 33, ox: 180, oy: 136,
    inicio(e) { e.p = 1; e.v = 1.5; },
    entra(e, paso) { if (paso === 1 || paso === 2) e.v = 1.5; },
    asas: {
      P: { nombre: 'Punto P de la función', pasos: [0], salto: .1, en: e => ({ x: e.p, y: F[0](e.p) }),
        // Sigue la curva: el lugar más cercano, de a décimos.
        mover(e, p, g, paso, tecla) { e.p = tecla ? Math.round(entre(e.p + Math.sign((p.x - e.p) + (p.y - F[0](e.p))) / 10, -1.3, 1.3) * 10) / 10 + 0 : Array.from({ length: 27 }, (_, i) => (i - 13) / 10).sort((a, b) => dist(p, { x: a, y: F[0](a) }) - dist(p, { x: b, y: F[0](b) }))[0]; } },
      R: { nombre: 'Recta vertical', pasos: [1], salto: .1, en: e => ({ x: e.v, y: -3.3 }), mover(e, p) { e.v = Math.round(entre(p.x, -3, 3) * 10) / 10 + 0; } },
      S: { nombre: 'Recta horizontal', pasos: [2], salto: .1, en: e => ({ x: -4.2, y: e.v }), mover(e, p) { e.v = Math.round(entre(p.y, -3, 3) * 10) / 10 + 0; } }
    },
    dibujo(e, g, paso) {
      const f = F[cual(paso)];
      let s = g.ejes(V) + g.seg({ x: -4, y: -4 }, { x: 4, y: 4 }, 'fino guion') + curva(g, f, 'lc') + curva(g, f, 'lb', true);
      if (paso === 0) { const p = { x: e.p, y: f(e.p) }, q = { x: p.y, y: p.x }, s1 = e.p < 0 ? -1 : 1; s += g.seg(p, q, 'fino') + g.pto(q, 'pb', 6.5) + (Math.abs(e.p) < .25 ? '' : g.txt(p, 'P', -17, s1 * -10) + g.txt(q, 'Q', 6 * s1, 18 * s1, 'pb')); }
      else if (paso === 1) s += g.seg({ x: e.v, y: V.y0 }, { x: e.v, y: V.y1 }, 'fino') + cortes(e.v).map(y => g.pto({ x: e.v, y }, 'pb', 5.5)).join('');
      else s += g.seg({ x: V.x0, y: e.v }, { x: V.x1, y: e.v }, 'fino') + cortes(e.v).map(x => g.pto({ x, y: e.v }, 'pc', 5.5)).join('');
      return s;
    },
    datos(e, paso) {
      if (paso === 0) { const a = neg(e.p), b = neg(F[0](e.p), 2), s = valor(F[0](e.p)); return `<p class="formula"><span class="tc">${Y_} = ${X_}<sup>3</sup> + ${X_}</span> · <span class="tb">${X_} = ${Y_}<sup>3</sup> + ${Y_}</span></p><p class="estado"><span class="tc">P ${s} (${a};${NB}${b})</span> · <span class="tb">Q ${s} (${b};${NB}${a})</span></p>`; }
      const n = cortes(e.v).length, t = n === 1 ? 'un punto' : n + ' puntos';
      return `<p class="formula"><span class="tc">${Y_} = ${X_}<sup>3</sup> − ${X_}</span> · <span class="tb">${X_} = ${Y_}<sup>3</sup> − ${Y_}</span></p><p class="estado">${paso === 1 ? `${X_} = ${neg(e.v)} corta al reflejo en <span class="tb">${t}</span>` : `${Y_} = ${neg(e.v)} corta a la función en <span class="tc">${t}</span>`}</p>`;
    },
    pasos: [
      { q: 'Mové P por la función. ¿Qué coordenadas tiene Q, su reflejo?', ops: ['Las de P cambiadas de lugar', 'Las mismas que P', 'Las de P con el signo cambiado'], ok: 0,
        no: { 1: 'Llevá P a (1; 2) y leé Q.', 2: 'Llevá P a (1; 2) y leé Q.' },
        si: `Sí. La inversa vuelve de la salida a la entrada: por eso ${X_} = ${Y_}<sup>3</sup> + ${Y_} es su gráfico.` },
      { q: `Ahora es ${Y_} = ${X_}<sup>3</sup> − ${X_}. Mové la recta vertical. ¿El reflejo, en naranja, es una función?`, ops: ['Sí', 'No: a algunas entradas les faltan salidas', 'No: algunas entradas tienen tres salidas'], ok: 2,
        no: { 0: 'Llevá la recta cerca del origen y contá los puntos.', 1: 'La recta siempre lo corta. ¿En cuántos puntos?' },
        si: 'Sí. Una función da una sola salida por entrada, y cerca del 0 el reflejo da tres.' },
      { q: `¿Cómo se ve lo mismo en ${Y_} = ${X_}<sup>3</sup> − ${X_}, sin dibujar el reflejo?`, ops: ['Una vertical la corta más de una vez', 'Una horizontal la corta más de una vez', `Corta a la recta ${Y_} = ${X_}`], ok: 1,
        no: { 0: 'Entonces no sería una función. Mové la recta horizontal.', 2: `${X_}<sup>3</sup> + ${X_} también la corta, y tiene inversa.` },
        si: 'Sí. Esas entradas tienen la misma salida, y desde ahí no se sabe a cuál volver.' }
    ],
    cierre: `¡Muy bien! Ahora elegí una parte de ${Y_} = ${X_}<sup>3</sup> − ${X_} que sí tenga inversa.`
  };
})();
