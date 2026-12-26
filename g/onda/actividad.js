// Matemática 5, capítulo 3, sección 3: y = A sen(B(x − C)) + D. En la última pregunta cambian los ejes, para buscar una frecuencia.
const ONDA = (() => {
  const PI = Math.PI, VISTAS = [
    { V: { x0: 0, x1: 4 * PI, y0: -4, y1: 4, px: PI / 2 }, k: 25.4, ox: 24, oy: 128, d: [-2, 2], paso: PI / 4, cs: [0, 2 * PI], bs: [.5, 1, 2, 3] },
    { V: { x0: 0, x1: 3, y0: 0, y1: 8, px: .5 }, k: 106, ox: 24, oy: 239, d: [1, 6], paso: .125, cs: [0, 1], bs: [PI, 2 * PI, 3 * PI, 4 * PI, 6 * PI] }];
  const vista = e => VISTAS[e.v], casi = (a, b) => Math.abs(a - b) < 1e-9;
  // Múltiplo de π como texto: π/4, π, 3π/2.
  const pi = v => { const c = Math.round(v / PI * 8), m = (a, b) => { while (b) [a, b] = [b, a % b]; return a; }; if (!c) return '0'; const d = m(c, 8), a = c / d, b = 8 / d; return (a === 1 ? '' : a) + 'π' + (b === 1 ? '' : '/' + b); };
  const enB = b => b < 3.1 ? neg(b) : pi(b), enC = (e, c) => e.v ? num(c, 3) : pi(c);
  const arg = e => { const c = casi(e.c, 0) ? X_ : `(${X_} − ${enC(e, e.c)})`, b = casi(e.b, 1) ? '' : enB(e.b); return casi(e.c, 0) ? b + X_ : b ? b + c : c.slice(1, -1); };
  const maximo = e => ({ x: e.c + PI / 2 / e.b, y: e.d + e.a });
  const O = {
    libro: 5, cap: 3, bloque: 1, titulo: 'Mover una onda', ruta: '3/onda', alto: 256, k: 25.4, ky: 29, ox: 24, oy: 128,
    inicio(e) { e.v = 0; e.a = 1; e.b = 1; e.c = 0; e.d = 0; },
    entra(e, paso) {
      const v = paso >= 2 ? 1 : 0;
      if (v !== e.v) { e.v = v; e.a = 1; e.c = 0; [e.b, e.d] = v ? [2 * PI, 2] : [1, 0]; }
      O.k = vista(e).k; O.ox = vista(e).ox; O.oy = vista(e).oy;
    },
    controles: [0, 1].map(v => ({ id: 'b', nombre: 'Número B', pasos: v ? [2] : [0, 1], rotulo: b => `<i class="v">B</i> = ${enB(b)}`, valores: VISTAS[v].bs })),
    asas: {
      T: { nombre: 'Máximo, que cambia A', salto: .5, en: maximo, mover(e, p) { const { V } = vista(e), t = Math.min(3, V.y1 - e.d, e.d - V.y0); e.a = Math.round(entre(p.y - e.d, .5, t) * 2) / 2; } },
      M: { nombre: 'Arranque de la onda, que cambia C y D', salto: .5, en: e => ({ x: e.c, y: e.d }),
        mover(e, p, g, paso, tecla) {
          const { V, paso: s, cs, d: ds } = vista(e), i = e.c / s + (tecla ? Math.sign(Math.round((p.x - e.c) * 1e6)) : 0);
          e.c = entre(Math.round(tecla ? i : p.x / s) * s, ...cs); e.d = Math.round(entre(p.y, Math.max(ds[0], V.y0 + e.a), Math.min(ds[1], V.y1 - e.a)) * 2) / 2 + 0;
        } }
    },
    dibujo(e, g) {
      const { V } = vista(e), m = maximo(e);
      return g.ejes({ ...V, rx: e.v ? undefined : pi }) + g.seg({ x: 0, y: e.d }, { x: V.x1, y: e.d }, 'fino guion') + g.curva(x => e.a * Math.sin(e.b * (x - e.c)) + e.d, V.x0, V.x1, 'lc', 600)
        + g.seg({ x: m.x, y: e.d }, m, 'lb') + g.txt({ x: m.x, y: e.d + e.a / 2 }, 'A', 13, 0, 'pb ch');
    },
    datos: e => `<p class="formula" style="font-size:19px">${Y_} = ${veces(e.a)}${e.a === 1 ? '' : NB}sen(${arg(e)})${mas(e.d)}</p><p class="estado">${e.v ? '' : `Período: ${{ .5: '4π', 1: '2π', 2: 'π', 3: '2π/3' }[e.b]} · `}Mínimo: ${neg(e.d - e.a)} · Máximo: ${neg(e.d + e.a)}</p>`,
    pasos: [
      { q: 'Mové los puntos y cambiá _B_. ¿Qué número cambia el período?', cortas: true, ops: ['_A_', '_B_', '_C_'], ok: 1,
        no: { 0: 'Subí el punto del máximo y mirá el período.', 2: 'Corré el arranque hacia la derecha y mirá el período.' },
        si: 'Sí. El período es 2π/_B_: si _B_ es más grande, la onda se repite antes.' },
      { q: '¿De qué números depende el máximo?', cortas: true, ops: ['De _A_', 'De _D_', 'De _A_ y _D_'], ok: 2,
        no: { 0: 'Subí el arranque de la onda y mirá el máximo.', 1: 'Mové solo el punto del máximo.' },
        si: 'Sí. La onda sube _A_ por encima de la línea media: el máximo es _D_ + _A_ y el mínimo, _D_ − _A_.' },
      { q: 'Buscá una onda de frecuencia 2, con mínimo 3 y máximo 7.', logro(e) { return casi(e.b, 4 * PI) && e.a === 2 && e.d === 5 ? this.si : null; },
        avance: e => e.d !== 5 ? 'La línea media está a mitad de camino entre 3 y 7.' : e.a !== 2 ? 'La línea media está bien. Falta la amplitud.' : 'La altura está bien. Tienen que entrar dos ondas entre 0 y 1.',
        si: '¡Eso! _D_ = 5, _A_ = 2 y _B_ = 4π, porque 4π/(2π) = 2: entran dos ondas en cada unidad.' }
    ],
    cierre: '¡Muy bien! Ahora escribí una onda de frecuencia 3, con mínimo −1 y máximo 5.'
  };
  return O;
})();
