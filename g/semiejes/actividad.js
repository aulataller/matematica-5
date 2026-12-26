// Matemática 5, capítulo 9, sección 4: x²/a² ± y²/b² = 1.
const SEMIEJES = (() => {
  const V = { x0: -5, x1: 5, y0: -4, y1: 4 }, medio = (x, m) => Math.round(entre(x, .5, m) * 2) / 2, fr = (a, b) => `<span class="fr"><span>${a}<sup>2</sup></span><span>${b}<sup>2</sup></span></span>`;
  const linea = (g, fx, fy, a, b, c) => { let d = ''; for (let i = 0; i <= 120; i++) { const t = a + (b - a) * i / 120; d += (d ? 'L' : 'M') + g.X(fx(t)).toFixed(2) + ' ' + g.Y(fy(t)).toFixed(2); } return `<path class="${c}" d="${d}"/>`; };
  const focos = e => { const c = Math.sqrt(e.s > 0 ? Math.abs(e.a ** 2 - e.b ** 2) : e.a ** 2 + e.b ** 2); return e.s > 0 && e.b > e.a ? [{ x: 0, y: c }, { x: 0, y: -c }] : [{ x: c, y: 0 }, { x: -c, y: 0 }]; };
  return {
    libro: 5, cap: 9, bloque: 3, titulo: 'Mover los semiejes', ruta: '9/conicas', alto: 272, k: 33, ox: 180, oy: 136,
    inicio(e) { e.a = 3; e.b = 2; e.s = 1; },
    entra(e, paso) { e.s = paso < 2 ? 1 : -1; if (paso === 0) { e.a = 3; e.b = 2; } if (paso === 1) { e.a = 3; e.b = 2; } if (paso === 2) { e.a = 2; e.b = 1.5; } },
    controles: [{ id: 's', nombre: 'Signo de la ecuación', pasos: [2, 3], valores: [1, -1], botones: ['Con +', 'Con −'] }],
    asas: {
      A: { nombre: 'Semieje a', salto: .5, en: e => ({ x: e.a, y: 0 }), mover(e, p) { e.a = medio(p.x, 4.5); } },
      B: { nombre: 'Semieje b', salto: .5, en: e => ({ x: 0, y: e.b }), mover(e, p) { e.b = medio(p.y, 3.5); } }
    },
    dibujo(e, g) {
      const { a, b } = e;
      let s = g.ejes(V);
      if (e.s > 0) s += linea(g, t => a * Math.cos(t), t => b * Math.sin(t), 0, 2 * Math.PI, 'lc');
      else {
        const T = Math.asinh(9 / b); // hasta salir de la ventana
        s += g.pol([{ x: a, y: b }, { x: -a, y: b }, { x: -a, y: -b }, { x: a, y: -b }], 'fino guion') + [1, -1].map(m => g.seg({ x: -9, y: -9 * m * b / a }, { x: 9, y: 9 * m * b / a }, 'lb fina cortada')).join('')
          + [1, -1].map(m => linea(g, t => m * a * Math.cosh(t), t => b * Math.sinh(t), -T, T, 'lc')).join('') + g.pto({ x: -a, y: 0 });
      }
      return s + focos(e).map(p => g.pto(p, 'pa', 5.5)).join('');
    },
    datos(e) {
      const { a, b } = e, t = e.s < 0 ? `<span class="tb">Asíntotas</span> en naranja · <span class="ta">Focos</span> en azul` : a === b ? '<span class="ta">Los dos focos</span> están en el centro' : '<span class="ta">Focos</span> en azul';
      return `<p class="formula">${fr(X_, neg(a))} ${e.s > 0 ? '+' : '−'} ${fr(Y_, neg(b))} = 1</p><p class="estado">${t}</p>`;
    },
    pasos: [
      { q: 'Mové los dos puntos. ¿Qué curva queda cuando _a_ y _b_ son iguales?', ops: ['Una hipérbola', 'Una circunferencia', 'Una parábola'], ok: 1,
        no: { 0: 'Poné los dos en 3 y mirá la curva.', 2: 'Poné los dos en 3 y mirá la curva.' },
        si: 'Sí, de radio _a_. Los dos focos se juntan en el centro.' },
      { q: 'Poné _b_ mayor que _a_. ¿Dónde quedan los focos?', ops: ['En el eje horizontal', 'En el eje vertical', 'En el centro'], ok: 1,
        no: { 0: 'Subí el punto de arriba hasta que la elipse quede más alta que ancha.', 2: 'Eso pasa si _a_ y _b_ son iguales.' },
        si: 'Sí. Los focos están siempre en el eje mayor, que ahora es el vertical.' },
      { q: 'Con un signo − queda una hipérbola. Cambiá solo _b_. ¿Qué puntos no se mueven?', cortas: true, ops: ['Los focos', 'Los vértices', 'Ninguno'], ok: 1,
        no: { 0: 'Mirá los puntos azules mientras cambiás _b_.', 2: 'Mirá dónde corta la curva al eje horizontal.' },
        si: `Sí. Con ${Y_} = 0 queda ${X_}<sup>2</sup> = _a_<sup>2</sup>: los vértices, (_a_; 0) y (−_a_; 0), no dependen de _b_.` },
      { q: 'Seguí cambiando _b_. ¿Qué rectas se mueven?', ops: ['Los ejes de simetría', 'Las asíntotas', 'Ninguna'], ok: 1,
        no: { 0: 'La curva sigue siendo simétrica respecto de los mismos ejes.', 2: 'Mirá las rectas punteadas naranjas.' },
        si: `Sí. Son ${Y_} = (_b_/_a_)${X_} e ${Y_} = −(_b_/_a_)${X_}, las diagonales del rectángulo: con _b_ más grande se empinan.` }
    ],
    cierre: '¡Muy bien! Ahora escribí la ecuación de una hipérbola con asíntotas perpendiculares.'
  };
})();
