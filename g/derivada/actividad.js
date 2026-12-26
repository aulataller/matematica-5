// Matemática 5, capítulo 6, sección 4.1: x³ − 3x² − 9x + c y su derivada, 3x² − 6x − 9.
const DERIVADA = (() => {
  const V = { x0: -4, x1: 6, y0: -30, y1: 20 }, f = (e, x) => x ** 3 - 3 * x * x - 9 * x + e.c, d = x => Math.round((3 * x * x - 6 * x - 9) * 100) / 100;
  return {
    libro: 5, cap: 6, bloque: 2, titulo: 'Una función y su derivada', ruta: '6/signo', alto: 284, k: 33, ky: 5.2, ox: 147, oy: 116,
    inicio(e) { e.x = -2; e.c = 5; },
    entra(e, paso) { if (paso < 2) e.c = 5; if (paso === 0) e.x = -2; if (paso === 2) e.x = 2; },
    asas: {
      X: { nombre: 'Entrada x', pasos: [0, 1], salto: .1, en: e => ({ x: e.x, y: 0 }), mover(e, p) { e.x = Math.round(entre(p.x, -3.4, 5.4) * 10) / 10 + 0; } },
      K: { nombre: 'Término independiente', pasos: [2], salto: 1, en: e => ({ x: 0, y: e.c }), mover(e, p) { e.c = Math.round(entre(p.y, -5, 14)) + 0; } }
    },
    dibujo(e, g, paso) {
      const y = f(e, e.x), m = d(e.x), h = Math.min(1.1, 9 / Math.max(Math.abs(m), 1e-6)), p = { x: e.x, y };
      return g.ejes({ ...V, py: 5 }) + (paso >= 2 ? g.curva(x => x ** 3 - 3 * x * x - 9 * x + 5, V.x0, V.x1, 'gris') : '') + g.curva(d, V.x0, V.x1, 'lb') + g.curva(x => f(e, x), V.x0, V.x1, 'lc')
        + (paso < 2 ? g.seg({ x: e.x, y: V.y0 }, { x: e.x, y: V.y1 }, 'fino guion') + g.seg({ x: e.x - h, y: y - h * m }, { x: e.x + h, y: y + h * m }, 'la') + g.pto(p, 'fijo', 5.5) + g.pto({ x: e.x, y: m }, 'pb', 5.5) : '');
    },
    datos(e, paso) {
      if (paso >= 2) return `<p class="formula" style="font-size:18px"><span class="tc">${Y_} = ${X_}<sup>3</sup> − 3${X_}<sup>2</sup> − 9${X_}${mas(e.c)}</span></p><p class="formula" style="font-size:18px"><span class="tb">${Y_} = 3${X_}<sup>2</sup> − 6${X_} − 9</span></p>`;
      const m = d(e.x);
      return `<p class="formula"><span class="tc">Función</span> y <span class="tb">derivada</span></p><p class="estado">En ${X_} = ${neg(e.x)}, <span class="tb">la derivada vale ${neg(m, 2)}</span></p>`;
    },
    pasos: [
      { q: 'Llevá el punto adonde la derivada vale 0. ¿Qué tiene ahí la función?', ops: ['Un cero', 'Un máximo o un mínimo', 'Un punto de inflexión'], ok: 1,
        no: { 0: 'Mirá la curva rosa, no la naranja.', 2: 'Buscá dónde la naranja corta el eje y mirá la rosa.' },
        si: 'Sí. En −1 hay un máximo y en 3, un mínimo: la tangente es horizontal y la derivada cambia de signo.' },
      { q: 'Llevá el punto al vértice de la derivada. ¿Qué pasa ahí con la función?', ops: ['Tiene un mínimo', 'Deja de decrecer', 'Cambia su curvatura'], ok: 2,
        no: { 0: 'El mínimo es el de la derivada. Mirá la curva rosa.', 1: 'La derivada vale −12: la función sigue decreciendo.' },
        si: 'Sí. En 1 está su punto de inflexión: es donde decrece más rápido.' },
      { q: 'Mové el punto y cambiá el término independiente. ¿Qué curva se mueve?', cortas: true, ops: ['La función', 'La derivada', 'Las dos'], ok: 0,
        no: { 1: 'Mirá la curva naranja mientras movés el punto.', 2: 'Mirá la curva naranja mientras movés el punto.' },
        si: 'Sí. Todo el gráfico sube o baja, pero las tangentes tienen la misma pendiente: la derivada no cambia.' }
    ],
    cierre: '¡Muy bien! Ahora dibujá otra función que tenga esta misma derivada.'
  };
})();
