// Capítulo 10. Números complejos
CAPS[10] = (() => {
const f = fr, y = '<i>y</i>', i_ = '<i>i</i>', z_ = '<i>z</i>', w_ = '<i>w</i>', M = m, x2 = pot(x, 2);
const im = b => (Math.abs(b) === 1 ? '' : abs(b)) + i_;
const cx = (a, b) => !b ? n(a) : (a ? n(a) + (b < 0 ? ' − ' : ' + ') : b < 0 ? '−' : '') + im(b);   // 3 − 2i
const pc = (a, b) => a && b || b < 0 || a < 0 ? `(${cx(a, b)})` : cx(a, b);
const TER = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [12, 5, 13], [9, 12, 15], [15, 8, 17], [8, 15, 17], [12, 16, 20], [24, 7, 25]];
const P2 = ['Parte real', 'Parte imaginaria'];
return {
  num: 10, titulo: 'Números complejos: operaciones y ecuaciones', corto: 'números complejos', neg: true,
  mapa: [['operar'], ['plano', 'ecuaciones'], ['producto'], ['raices']],
  fuera: 'Quedan fuera la prueba del producto con las fórmulas del seno y del coseno de una suma (sección 3, página 130) y el teorema fundamental del álgebra (sección 4, página 132): si entran, estudialos del libro.',
  previo: 'Este capítulo usa el <a href="#7/vector">módulo de un vector</a> (capítulo 7), el seno y el coseno de cualquier ángulo (capítulo 3) y la fórmula resolvente (Matemática 3, capítulo 7).',
  pregunta: '¿se puede girar un punto un cuarto de vuelta con una sola multiplicación?',

  temas: [
    {
      id: 'operar', t: 'Números complejos y operaciones', sec: 'Sección 1', pag: '126 y 127', antes: [],
      meta: `Sumar, multiplicar y dividir números complejos.`,
      esencial: [
        [`${i_} es un número que cumple ${M(`${pot(i_, 2)} = −1`)}.`, 'Las demás reglas de la suma y del producto siguen valiendo.'],
        [`Un complejo es ${M(`${A} + ${B}${i_}`)}, con ${A} y ${B} reales.`, `${A} es la parte real y ${B}, la parte imaginaria.`],
        ['Se opera como con expresiones algebraicas.', `Donde aparece ${M(pot(i_, 2))} se pone −1.`],
        [`El conjugado cambia el signo de la parte imaginaria.`, `El de ${M(cx(3, 2))} es ${M(cx(3, -2))}. Su producto es real: ${M('9 + 4 = 13')}.`],
        ['Para dividir, multiplicá arriba y abajo por el conjugado del denominador.', 'Abajo queda un número real.']
      ],
      ejemplo: {
        t: `Calculá ${f(cx(14, 5), cx(3, 2))}`,
        pasos: [
          [f(`(${cx(14, 5)})(${cx(3, -2)})`, `(${cx(3, 2)})(${cx(3, -2)})`), 'Multiplicamos arriba y abajo por el conjugado.'],
          [`42 − 28${i_} + 15${i_} − 10${pot(i_, 2)}`, 'Arriba, propiedad distributiva.'],
          [`52 − 13${i_}`, `${M(`−10${pot(i_, 2)}`)} es 10.`],
          [`${f(`52 − 13${i_}`, 13)} = ${cx(4, -1)}`, 'Abajo, 9 + 4. Dividimos las dos partes.'],
          [`(${cx(4, -1)})(${cx(3, 2)}) = ${cx(14, 5)}`, 'Control.']
        ]
      },
      cuidado: `La parte imaginaria es el número que acompaña a ${i_}, sin la ${i_}. En ${M(cx(4, -7))} es −7.`,
      videos: [['multiplicar-con-i', 'Un número nuevo']],
      ej: [
        {
          tipo: 'num', ini: [4, -6, -1, 3], rnd: () => { let l; do l = Array.from({ length: 4 }, () => azar(-9, 9)); while (l.includes(0) || (l[0] === 5 && l[1] === -3)); return l; },
          make: (a, b, c, d) => ({
            q: `Calculá ${M(`(${cx(a, b)}) − (${cx(c, d)})`)}.`, r: [a - c, b - d], rot: P2,
            pistas: ['Las partes reales por un lado y las imaginarias por otro.', 'El signo menos cambia las dos partes del segundo.'],
            err: [[[a - c, b + d], 'El menos también cambia la parte imaginaria.'], [[a + c, b + d], 'Sumaste. Hay que restar.']],
            por: M(cx(a - c, b - d)) + '.'
          })
        },
        {
          tipo: 'num', ini: [2, 3, 4, -1], rnd: () => { let l; do l = Array.from({ length: 4 }, () => azar(-5, 6)); while (l.includes(0) || (l[0] === 3 && l[1] === 2 && l[2] === 1) || (Math.abs(l[0]) === 1 && Math.abs(l[1]) === 1)); return l; },
          make: (a, b, c, d) => ({
            q: `Calculá ${M(`(${cx(a, b)})(${cx(c, d)})`)}.`, r: [a * c - b * d, a * d + b * c], rot: P2,
            pistas: ['Propiedad distributiva: son cuatro productos.', `El último es ${M(`${n(b * d)}${pot(i_, 2)}`)}, o sea, ${n(-b * d)}.`],
            err: [[[a * c + b * d, a * d + b * c], `Revisá el término con ${M(pot(i_, 2))}: vale −1.`], [[a * c, b * d], 'No se multiplica parte por parte. Faltan los productos cruzados.']],
            por: M(`${n(a * c)}${mas(-b * d)} + (${n(a * d)}${mas(b * c)})${i_} = ${cx(a * c - b * d, a * d + b * c)}`) + '.'
          })
        },
        {
          tipo: 'op', ini: [23], rnd: () => { let k; do k = azar(6, 99); while (k === 102); return [k]; },
          make: k => { const o = [`1`, i_, '−1', `−${i_}`], ok = k % 4, G = `${k} dividido por 4 da resto ${ok}: es ${M(ok ? pot(i_, ok) : pot(i_, 4))}, que vale ${o[ok]}.`; return {
            q: `¿Cuánto es ${M(pot(i_, k))}?`, ok, ops: o,
            pistas: [`Calculá ${M(pot(i_, 2))}, ${M(pot(i_, 3))} y ${M(pot(i_, 4))}. ¿Qué se repite?`, `Se repite cada 4. ¿Qué resto deja ${k}?`],
            err: [0, 1, 2, 3].filter(j => j !== ok).map(j => [j, G]), por: G
          }; }
        },
        {
          tipo: 'num', ini: [2, 5, 1, -2], rnd: () => { let l; do l = [azar(-5, 5), azar(-5, 5), azar(1, 4), azar(-4, 4)]; while (l.includes(0) || (l[2] === 2 && l[3] === 1)); return l; },
          make: (a, b, c, d) => { const u = a * c - b * d, v = a * d + b * c, D = c * c + d * d; return {
            q: `Calculá ${M(f(cx(u, v), cx(c, d)))}.`, r: [a, b], rot: P2,
            pistas: [`¿Cuál es el conjugado de ${M(cx(c, d))}?`, `Multiplicá arriba y abajo por ${M(cx(c, -d))}. Abajo queda ${D}.`],
            err: [[[a * D, b * D], `Ahora hay que dividir por ${D}.`]].filter(() => D > 1),
            por: `${M(`${f(cx(a * D, b * D), D)} = ${cx(a, b)}`)}. Control: ${M(`(${cx(a, b)})(${cx(c, d)}) = ${cx(u, v)}`)}.`
          }; }
        },
        {
          tipo: 'num', ini: [7, -2], rnd: () => { let a, b; do { a = azar(-9, 9); b = azar(-9, 9); } while (!a || !b || a === 2 && b === 1); return [a, b]; },
          make: (a, b) => ({
            q: `Multiplicá ${M(cx(a, b))} por su conjugado. ¿Qué número da?`, r: a * a + b * b,
            pistas: [`El conjugado es ${M(cx(a, -b))}.`, `Los términos con ${i_} se cancelan.`],
            err: [[a * a - b * b, `${M(`−${pot(i_, 2)}`)} es 1: los cuadrados se suman.`]].filter(z => z[0] !== a * a + b * b),
            por: M(`${a * a} + ${b * b} = ${a * a + b * b}`) + '.'
          })
        },
        {
          tipo: 'txt', q: `Alguien hizo ${M(`${pot(`(${cx(3, 1)})`, 2)} = 9 + ${pot(i_, 2)} = 8`)}. ¿Dónde se confundió?`,
          modelo: 'Se olvidó de los productos cruzados. (3 + i)(3 + i) es 9 + 3i + 3i + i², o sea, 8 + 6i. El cuadrado de una suma no es la suma de los cuadrados.',
          mirar: ['Nombra los términos que faltan.', 'Llega a 8 + 6i.']
        }
      ]
    },
    {
      id: 'plano', t: 'Los complejos en el plano', sec: 'Sección 2', pag: '127 a 129', antes: ['operar'],
      meta: 'Ubicar un complejo en el plano y encontrar su módulo y su argumento.',
      esencial: [
        [`El complejo ${M(`${A} + ${B}${i_}`)} va en el punto ${M(par(A, B))}.`, 'Los reales ocupan el eje horizontal.'],
        ['El módulo es la distancia al origen.', M(`|${z_}| = ${raiz(`${A}² + ${B}²`)}`)],
        ['El argumento es el ángulo de la flecha.', 'Se mide desde el semieje real positivo, en contra de las agujas del reloj.'],
        ['El conjugado es el reflejo en el eje horizontal.', 'Tiene el mismo módulo.'],
        ['Con el módulo y el argumento se obtienen las dos partes.', M(`${z_} = <i>r</i>(cos θ + ${i_} sen θ)`)]
      ],
      fig: () => ejes({ ex: [-6, 2, 1], ey: [-5, 5, 1], igual: 1, rectas: [[0, 0, -4, -3, 'gr', 1], [0, 0, -4, 3, 'eje']], curvas: [[Array.from({ length: 40 }, (_, j) => { const g = j / 39 * 216.87 * Math.PI / 180; return [1.2 * Math.cos(g), 1.2 * Math.sin(g)]; }), 'nada']], puntos: [[-4, -3, 'z = −4 − 3i', 0, 18], [-4, 3, 'conjugado', 0, -9]], textos: [[1.1, 1.5, '217°'], [-1.7, -2.1, '5']], rot: 'El complejo −4 − 3i en el plano, con módulo 5 y argumento 217 grados, y su conjugado reflejado en el eje horizontal' }),
      ejemplo: {
        t: `Módulo y argumento de ${cx(-5, -12)}`,
        pasos: [
          [`${raiz('25 + 144')} = 13`, 'El módulo, con Pitágoras.'],
          [`cos θ = −${f(5, 13)}`, 'Parte real sobre módulo.'],
          ['≈ 113°', 'Lo que da la calculadora con ese coseno.'],
          ['está debajo del eje', 'La parte imaginaria es negativa: 113° no puede ser.'],
          ['360° − 113° = 247°', 'El argumento, aproximado.']
        ]
      },
      cuidado: 'La calculadora da un ángulo entre 0° y 180°. Mirá siempre si el punto está arriba o abajo del eje.',
      videos: [['modulo-y-argumento', 'Módulo y argumento']],
      ej: [
        {
          tipo: 'num', ini: [-6, 8, 10], rnd: () => { const [a, b, c] = elegir(...TER); return [a * elegir(1, -1), b * elegir(1, -1), c]; },
          make: (a, b, c) => ({
            q: `Calculá el módulo de ${M(cx(a, b))}.`, r: c,
            pistas: ['¿A qué distancia del origen está el punto?', `${M(`${a * a} + ${b * b} = ${c * c}`)}.`],
            err: [[c * c, 'Ahora sacá la raíz.'], [Math.abs(a) + Math.abs(b), 'No se suman las partes: son catetos.'], [Math.abs(a + b), 'No se suman las partes: son catetos.']],
            por: M(`${raiz(c * c)} = ${c}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [-2, 2, 135], rnd: () => { const k = azar(1, 9), l = elegir([1, 1, 45], [-1, 1, 135], [-1, -1, 225], [1, -1, 315], [0, 1, 90], [0, -1, 270], [-1, 0, 180]); return k === 3 && l[2] === 135 || k === 2 && l[2] === 270 ? [-5, -5, 225] : [k * l[0], k * l[1], l[2]]; },
          make: (a, b, g) => ({
            q: `¿Cuál es el argumento de ${M(cx(a, b))}? Entre 0° y 360°.`, r: g, u: '°',
            pistas: ['Ubicá el punto y dibujá la flecha.', 'Medí desde el semieje real positivo, en contra de las agujas del reloj.'],
            err: [[360 - g, 'Ese es el del conjugado: mediste para el otro lado.'], [45, 'Ese ángulo está en el triángulo. Ahora hay que contar desde el semieje real positivo.']].filter(z => z[0] !== g && (z[0] !== 45 || g % 90)),
            por: `El punto está en ${M(par(a, b))}: el argumento es ${g}°.`
          })
        },
        {
          tipo: 'num', ini: [10, 60], rnd: () => { let r, g; do { r = 2 * azar(1, 9); g = elegir(60, 120, 180, 240, 300); } while (r === 4 && g === 120); return [r, g]; },
          make: (r, g) => { const v = { 60: .5, 120: -.5, 180: -1, 240: -.5, 300: .5 }[g] * r; return {
            q: `Un complejo tiene módulo ${r} y argumento ${g}°. ¿Cuál es su parte real?`, r: v,
            pistas: ['Hacé un dibujo: ¿queda a la derecha o a la izquierda del origen?', `La parte real es ${M(`${r} · cos ${g}°`)}.`],
            err: [[-v, 'Revisá el signo con un dibujo.'], [Math.sign(v) * .5, 'Ahora hay que multiplicar por el módulo.']].filter(z => z[0] !== v && (g !== 180 || z[0] === -v)),
            por: `${M(`cos ${g}° = ${n(v / r)}`)}, así que es ${n(v)}.`
          }; }
        },
        {
          tipo: 'num', ini: [7, 1, 3, 4, 5], rnd: () => { const [a, b, c] = elegir(...TER.slice(0, 6)); return [azar(-5, 7), azar(-5, 7), a * elegir(1, -1), b * elegir(1, -1), c]; },
          make: (a, b, u, v, c) => ({
            q: `¿A qué distancia están ${M(cx(a, b))} y ${M(cx(a + u, b + v))} en el plano?`, r: c,
            pistas: ['Es el módulo de la diferencia.', `La diferencia es ${M(cx(u, v))}.`],
            err: [[c * c, 'Ahora sacá la raíz.']],
            por: M(`${raiz(`${u * u} + ${v * v}`)} = ${c}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [70], rnd: () => [azar(5, 175)],
          make: g => ({
            q: `${M(z_)} tiene argumento ${g}°. ¿Cuál es el argumento de su conjugado? ¿Y el de su opuesto? Entre 0° y 360°.`, r: [360 - g, 180 + g], rot: ['Conjugado', 'Opuesto'], u: '°',
            pistas: ['El conjugado se refleja en el eje horizontal. El opuesto queda del otro lado del origen.', `El opuesto es media vuelta más que ${g}°.`],
            err: [[[180 - g, 180 + g], 'Ese es el reflejo en el eje vertical. El conjugado se refleja en el horizontal.'], [[180 + g, 360 - g], 'Están al revés.']].filter(z => z[0][0] !== 360 - g),
            por: `${M(`360° − ${g}° = ${360 - g}°`)} y ${M(`180° + ${g}° = ${180 + g}°`)}.`
          })
        },
        {
          tipo: 'txt', q: `¿Qué puntos del plano cumplen ${M(`|${z_}| = 6`)}? ¿Y ${M(`|${z_} − 4| = 6`)}?`,
          modelo: 'Los primeros están a distancia 6 del origen: es la circunferencia de centro 0 y radio 6. En la segunda, la distancia se mide hasta el 4: es la circunferencia de radio 6 con centro en (4; 0).',
          mirar: ['Lee el módulo como una distancia.', 'Ubica el segundo centro en 4, no en −4.']
        }
      ]
    },
    {
      id: 'ecuaciones', t: 'Ecuaciones con soluciones complejas', sec: 'Sección 4', pag: '131 y 132', antes: ['operar'],
      meta: 'Resolver ecuaciones cuadráticas con discriminante negativo.',
      esencial: [
        ['Un número negativo tiene dos raíces cuadradas complejas.', `Las de −16 son ${M(`4${i_}`)} y ${M(`−4${i_}`)}.`],
        ['La fórmula resolvente sirve siempre.', 'Con discriminante negativo da dos soluciones complejas.'],
        ['Esas dos soluciones son conjugadas.', 'Vale si los coeficientes son reales.'],
        ['En el gráfico, la parábola no corta al eje.', `En ${M(`${x2} + <i>bx</i> + <i>c</i>`)}, la parte real es la ${x} del vértice y la altura es el cuadrado de la parte imaginaria.`]
      ],
      fig: () => ejes({ ex: [-9, 1, 1], ey: [0, 12, 2], alto: 180, curvas: [[u => (u + 4) ** 2 + 4]], puntos: [[-4, 4, 'vértice (−4; 4)', 0, 18]], nx: 'x', rot: 'La parábola x² + 8x + 20 queda toda por encima del eje, con vértice (−4; 4)' }),
      ejemplo: {
        t: `Resolvé ${x2} + 8${x} + 20 = 0`,
        pasos: [
          ['64 − 80 = −16', 'Discriminante negativo: no hay soluciones reales.'],
          [`4${i_} y −4${i_}`, 'Las raíces cuadradas de −16.'],
          [`${x} = ${f(`−8 ± 4${i_}`, 2)}`, 'Fórmula resolvente.'],
          [`${cx(-4, 2)} y ${cx(-4, -2)}`, 'Dos soluciones conjugadas.'],
          ['suman −8<br>multiplican 16 + 4 = 20', 'Control con los coeficientes.']
        ]
      },
      cuidado: `El 2 del denominador divide a las dos partes: también a la que tiene ${i_}.`,
      videos: [['soluciones-complejas', 'Soluciones que no están en el eje']],
      ej: [
        {
          tipo: 'num', ini: [8], rnd: () => { let k; do k = azar(2, 15); while (k === 7); return [k]; },
          make: k => ({
            q: `Las soluciones de ${M(`${x2} + ${k * k} = 0`)} son ${M(`<i>k</i>${i_}`)} y ${M(`−<i>k</i>${i_}`)}, con <i>k</i> positivo. ¿Cuánto vale <i>k</i>?`, r: k,
            pistas: [`${M(`${x2} = −${k * k}`)}.`, `¿Qué número al cuadrado da ${k * k}? La ${i_} se ocupa del signo.`],
            err: [[k * k, 'Ahora sacá la raíz.'], [-k, 'Es la otra. Se pide el positivo.']],
            por: `${M(`${pot(`(${k}${i_})`, 2)} = ${k * k} · (−1) = −${k * k}`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 13], rnd: () => { const h = azar(-7, 7) || 2; return [2 * h, h * h + elegir(0, azar(1, 12), -azar(1, 12))]; },
          make: (b, c) => { const D = b * b - 4 * c, ok = D < 0 ? 1 : D ? 0 : 2, G = `El discriminante es ${M(`${b * b}${mas(-4 * c)} = ${n(D)}`)}.`; return {
            q: `¿Qué soluciones tiene ${M(`${poli(1, b, c)} = 0`)}?`, ok, ops: ['Dos reales', 'Dos complejas conjugadas', 'Una real'],
            pistas: ['No hace falta resolverla.', 'Mirá el signo del discriminante.'],
            err: [0, 1, 2].filter(j => j !== ok).map(j => [j, G]), por: G
          }; }
        },
        {
          tipo: 'num', ini: [3, 2], rnd: () => { let p1, q1; do { p1 = azar(-6, 7); q1 = azar(1, 8); } while (!p1 || (p1 === 2 && q1 === 5) || (p1 === -1 && q1 === 3) || (p1 === 5 && q1 === 3) || (p1 === 3 && q1 <= 2 && false)); return p1 === 3 && q1 === 2 ? [3, 4] : [p1, q1]; },
          make: (p1, q1) => ({
            q: `Las soluciones de ${M(`${poli(1, -2 * p1, p1 * p1 + q1 * q1)} = 0`)} se escriben ${M(`<i>p</i> + <i>q</i>${i_}`)} y ${M(`<i>p</i> − <i>q</i>${i_}`)}, con <i>q</i> positivo. ¿Cuánto valen?`, r: [p1, q1], rot: ['<i>p</i>', '<i>q</i>'],
            pistas: ['Calculá el discriminante.', `Da ${n(-4 * q1 * q1)}, y sus raíces son ${M(`${2 * q1}${i_}`)} y ${M(`−${2 * q1}${i_}`)}. Ahora hay que dividir por 2.`],
            err: [[[p1, 2 * q1], 'El 2 del denominador también divide a la parte imaginaria.'], [[-p1, q1], 'Revisá el signo de la parte real.'], [[2 * p1, 2 * q1], 'Ahora hay que dividir por 2.']],
            por: `${M(`${f(`${n(2 * p1)} ± ${2 * q1}${i_}`, 2)}`)}: ${M(cx(p1, q1))} y ${M(cx(p1, -q1))}.`
          })
        },
        {
          tipo: 'num', ini: [6, 1], rnd: () => { let p1, q1; do { p1 = azar(-6, 7); q1 = azar(1, 8); } while (!p1 || (p1 === 4 && q1 === 3)); return [p1, q1]; },
          make: (p1, q1) => ({
            q: `Una ecuación ${M(`${x2} + <i>bx</i> + <i>c</i> = 0`)} con coeficientes reales tiene la solución ${M(cx(p1, q1))}. ¿Cuánto valen <i>b</i> y <i>c</i>?`, r: [-2 * p1, p1 * p1 + q1 * q1], rot: ['<i>b</i>', '<i>c</i>'],
            pistas: ['¿Cuál es la otra solución?', `La otra es ${M(cx(p1, -q1))}. La suma es ${M('−<i>b</i>')} y el producto, <i>c</i>.`],
            err: [[[2 * p1, p1 * p1 + q1 * q1], 'La suma de las soluciones es −<i>b</i>: revisá el signo.'], [[-2 * p1, p1 * p1 - q1 * q1], `${M(`−${pot(i_, 2)}`)} es 1: los cuadrados se suman.`]],
            por: M(`${poli(1, -2 * p1, p1 * p1 + q1 * q1)} = 0`) + '.'
          })
        },
        {
          tipo: 'num', ini: [3, 16], rnd: () => { let h, q1; do { h = azar(-6, 7); q1 = azar(1, 7); } while (h === 5 && q1 === 3 || h === 2 && q1 === 5); return [h, q1 * q1]; },
          make: (h, k) => ({
            q: `La parábola ${M(`${y} = ${x2} + <i>bx</i> + <i>c</i>`)} tiene vértice ${M(par(h, k))}. ¿Qué soluciones tiene ${M(`${x2} + <i>bx</i> + <i>c</i> = 0`)}? Escribí la parte real y la imaginaria positiva.`, r: [h, Math.sqrt(k)], rot: ['Real', 'Imaginaria'],
            pistas: [`Escribila en forma canónica.`, `${M(`${h ? pot(`(${x}${mas(-h)})`, 2) : x2} = −${k}`)}.`],
            err: [[[h, k], 'La altura es el cuadrado de la parte imaginaria. Ahora sacá la raíz.']].filter(() => k > 1),
            por: `${M(cx(h, Math.sqrt(k)))} y ${M(cx(h, -Math.sqrt(k)))}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien dice: "si el discriminante es negativo, la ecuación no tiene solución". ¿Qué le agregarías?`,
          modelo: 'Que no tiene soluciones reales. En los complejos tiene dos, y son conjugadas si los coeficientes son reales. La parábola no corta al eje porque ahí solo están los números reales.',
          mirar: ['Distingue reales de complejos.', 'Dice que son dos y conjugadas.']
        }
      ]
    },
    {
      id: 'producto', t: 'Multiplicar es girar y estirar', sec: 'Sección 3', pag: '129 a 131', antes: ['plano'],
      meta: 'Interpretar un producto en el plano y usarlo para calcular potencias.',
      esencial: [
        [`Multiplicar por ${i_} es girar 90° alrededor del origen, en contra de las agujas del reloj.`, `${M(par(A, B))} pasa a ${M(par('−<i>b</i>', A))}.`],
        ['Al multiplicar dos complejos, los módulos se multiplican y los argumentos se suman.', ''],
        ['Multiplicar por un complejo es girar y estirar.', 'Gira lo que dice su argumento y estira lo que dice su módulo.'],
        ['En una potencia, el módulo se eleva y el argumento se multiplica por el exponente.', '']
      ],
      fig: () => ejes({ ex: [-4, 4, 1], ey: [-4, 4, 1], igual: 1, rectas: [[0, 0, 3, 2, 'gr', 1], [0, 0, -2, 3, 'gr', 1], [0, 0, -3, -2, 'eje'], [0, 0, 2, -3, 'eje']], puntos: [[3, 2, '3 + 2i', 0, -9], [-2, 3, '−2 + 3i', 0, -9], [-3, -2, '−3 − 2i', 0, 18], [2, -3, '2 − 3i', 0, 18]], rot: 'El punto 3 + 2i y los que salen de multiplicarlo por i una, dos y tres veces: cada uno está girado un cuarto de vuelta' }),
      ejemplo: {
        t: `¿Dónde queda ${cx(2, 1)} al multiplicarlo por ${cx(3, 1)}?`,
        pasos: [
          [`(${cx(2, 1)})(${cx(3, 1)}) = ${cx(5, 5)}`, `${M(`6 + 2${i_} + 3${i_} − 1`)}.`],
          [`${raiz(5)} · ${raiz(10)} = ${raiz(50)}`, 'Los módulos se multiplican.'],
          [`${raiz('25 + 25')} = ${raiz(50)}`, `Es el módulo de ${M(cx(5, 5))}.`],
          ['26,6° + 18,4° = 45°', 'Los argumentos se suman.'],
          ['gira 18,4° y se aleja', `Es lo que hace ${M(cx(3, 1))}, de módulo ${M(raiz(10))}.`]
        ]
      },
      cuidado: 'Los argumentos se suman, no se multiplican. Los módulos se multiplican, no se suman.',
      videos: [['multiplicar-por-i', 'Un número que gira'], ['girar-y-estirar', 'Girar y estirar']],
      ej: [
        {
          tipo: 'num', ini: [5, -2, 0], rnd: () => { let a, b; do { a = azar(-8, 8); b = azar(-8, 8); } while (!a || !b || (a === 4 && b === 1) || (a === 3 && b === 1)); return [a, b, azar(0, 1)]; },
          make: (a, b, s) => ({
            q: `Girá ${M(cx(a, b))} un cuarto de vuelta alrededor del origen, ${s ? 'en el sentido de las agujas del reloj' : 'en contra de las agujas del reloj'}. ¿Qué complejo queda?`, r: s ? [b, -a] : [-b, a], rot: P2,
            pistas: [`¿Por qué número hay que multiplicar?`, `Multiplicá por ${M(s ? `−${i_}` : i_)}.`],
            err: [[s ? [-b, a] : [b, -a], 'Ese es el giro para el otro lado.'], [[b, a], 'Falta un signo: eso es un reflejo.'], [[-a, -b], 'Eso es media vuelta.']],
            por: M(`${s ? '−' : ''}${i_}(${cx(a, b)}) = ${s ? cx(b, -a) : cx(-b, a)}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [3, 40, 5, 110], rnd: () => [azar(2, 9), 5 * azar(2, 35), azar(2, 9), 5 * azar(2, 35)],
          make: (r, g, s, k) => ({
            q: `${M(z_)} tiene módulo ${r} y argumento ${g}°. ${M(w_)} tiene módulo ${s} y argumento ${k}°. ¿Qué módulo y qué argumento tiene ${M(`${z_} · ${w_}`)}?`, r: [r * s, g + k], rot: ['Módulo', 'Argumento'],
            pistas: ['¿Qué pasa con los módulos? ¿Y con los argumentos?', 'Uno se multiplica y el otro se suma.'],
            err: [[[r + s, g + k], 'Los módulos se multiplican.'], [[r * s, g * k], 'Los argumentos se suman.']].filter(z => z[0][0] !== r * s || z[0][1] !== g + k),
            por: `${M(`${r} · ${s} = ${r * s}`)} y ${M(`${g}° + ${k}° = ${g + k}°`)}.`
          })
        },
        {
          tipo: 'op', ini: [0, 3], rnd: () => [azar(0, 2), azar(3, 9)],
          make: (k, c) => { const G = [`El módulo es ${c} y el argumento, 90°.`, `Es un real negativo: módulo ${c} y argumento 180°.`, `El módulo es 1 y el argumento, 270°.`][k]; return {
            q: `¿Qué le hace al plano multiplicar por ${M([`${c}${i_}`, `−${c}`, `−${i_}`][k])}?`, ok: k, ops: [`Gira 90° y estira por ${c}`, `Da media vuelta y estira por ${c}`, 'Gira 270° sin estirar'],
            pistas: ['¿Dónde está ese número en el plano?', 'El módulo dice cuánto estira. El argumento, cuánto gira.'],
            err: [0, 1, 2].filter(j => j !== k).map(j => [j, G]), por: G
          }; }
        },
        {
          tipo: 'num', ini: [2, 50, 6], rnd: () => { const k = azar(3, 6); return [azar(2, k > 4 ? 2 : 3), 5 * azar(2, 30), k]; },
          make: (r, g, k) => { const t = r ** k, a = g * k % 360; return {
            q: `${M(z_)} tiene módulo ${r} y argumento ${g}°. ¿Qué módulo y qué argumento, menor que 360°, tiene ${M(pot(z_, k))}?`, r: [t, a], rot: ['Módulo', 'Argumento'],
            pistas: [`Es multiplicar ${k} veces.`, `El argumento es ${M(`${k} · ${g}°`)}. Sacale las vueltas enteras.`],
            err: [[[t, g * k], 'Ahora hay que sacar las vueltas enteras: tiene que quedar menor que 360°.'], [[r * k, a], `El módulo se eleva a la ${k}, no se multiplica por ${k}.`], [[t, g], `El argumento también cambia: se multiplica por ${k}.`]].filter(z => z[0][0] !== t || z[0][1] !== a),
            por: `${M(`${pot(r, k)} = ${t}`)} y ${M(`${k} · ${g}° = ${n(g * k)}°`)}${g * k >= 360 ? `, que es ${a}°` : ''}.`
          }; }
        },
        {
          tipo: 'txt', q: `¿Por qué ${M(`${i_} · ${i_} = −1`)} se puede leer como "dos cuartos de vuelta son media vuelta"?`,
          modelo: 'Porque multiplicar por i es girar 90°. Hacerlo dos veces es girar 180°, y media vuelta lleva cada número a su opuesto. Eso es multiplicar por −1.',
          mirar: [`Dice qué hace multiplicar por ${i_}.`, 'Relaciona media vuelta con el opuesto.']
        }
      ]
    },
    {
      id: 'raices', t: 'Las raíces de la unidad', sec: 'Sección 4.1', pag: '132 y 133', antes: ['producto'],
      meta: `Encontrar y dibujar todas las soluciones de ${M(`${z_}<sup><i>n</i></sup> = 1`)}.`,
      esencial: [
        ['El módulo de cada solución es 1.', 'Es un número positivo que elevado a <i>n</i> da 1.'],
        [`El argumento, multiplicado por <i>n</i>, da vueltas enteras.`, 'Por eso los argumentos avanzan 360° dividido por <i>n</i>.'],
        ['Hay <i>n</i> soluciones, contando el 1.', 'Las vueltas siguientes repiten las mismas.'],
        ['Si <i>n</i> es 3 o más, son los vértices de un polígono regular con un vértice en 1.', '']
      ],
      fig: () => { const q = Array.from({ length: 5 }, (_, j) => [Math.cos(j * .4 * Math.PI), Math.sin(j * .4 * Math.PI)]); return ejes({ ex: [-1.3, 1.3, 0], ey: [-1.2, 1.2, 0], igual: 1, sinCua: 1, curvas: [[Array.from({ length: 73 }, (_, j) => [Math.cos(j * Math.PI / 36), Math.sin(j * Math.PI / 36)]), 'eje'], [[...q, q[0]], 'gr']], puntos: q.map(([u, v], j) => [u, v, ['1', '72°', '144°', '216°', '288°'][j], u > 0 ? 9 : -9, j ? (v > 0 ? -6 : 14) : -8]), rot: 'Las cinco soluciones de z a la quinta igual a 1 forman un pentágono regular en la circunferencia de radio 1' }); },
      ejemplo: {
        t: `Todas las soluciones de ${pot(z_, 6)} = 1`,
        pasos: [
          ['módulo 1', 'El único positivo que a la sexta da 1.'],
          ['360° / 6 = 60°'.replace('360° / 6', f('360°', 6)), 'Lo que avanza el argumento.'],
          ['0°, 60°, 120°, 180°, 240° y 300°', 'Seis argumentos. El siguiente, 360°, repite el primero.'],
          [`180° es −1`, `Control: ${M(`${pot(-1, 6)} = 1`)}.`],
          [`60° es ${f(1, 2)} + ${f(raiz(3), 2)}${i_}`, 'Con el coseno y el seno de 60°.']
        ]
      },
      cuidado: 'En los reales hay una o dos soluciones. En los complejos hay tantas como el exponente.',
      videos: [['raices-de-la-unidad', 'Las tres raíces de 1']],
      ej: [
        {
          tipo: 'num', ini: [9], rnd: () => [elegir(4, 5, 8, 9, 10, 12, 15, 18, 20, 24)],
          make: k => ({
            q: `¿Cuántos grados hay entre los argumentos de dos soluciones seguidas de ${M(`${pot(z_, k)} = 1`)}?`, r: 360 / k, u: '°',
            pistas: ['Las soluciones se reparten en toda la vuelta.', `Son ${k} soluciones.`],
            err: [[180 / k, 'Es una vuelta entera, no media.'], [360 / (k - 1), `El 1 también cuenta: son ${k} soluciones.`]],
            por: M(`${f('360°', k)} = ${360 / k}°`) + '.'
          })
        },
        {
          tipo: 'op', ini: [72, 10], rnd: () => { const k = elegir(4, 6, 8, 9, 10, 12), d = 360 / k, j = azar(1, k - 1); return [Math.random() < .5 ? d * j : d * j + elegir(d / 2, d / 3 === (d / 3 | 0) ? d / 3 : d / 2), k]; },
          make: (g, k) => { const ok = g * k % 360 ? 1 : 0, G = `${M(`${k} · ${n(g)}° = ${n(g * k)}°`)}: ${ok ? 'no son vueltas enteras' : `son ${g * k / 360} vueltas enteras`}.`; return {
            q: `Un complejo tiene módulo 1 y argumento ${n(g)}°. ¿Es solución de ${M(`${pot(z_, k)} = 1`)}?`, ok, ops: ['Sí', 'No'],
            pistas: [`¿Qué argumento tiene ${M(pot(z_, k))}?`, 'Tiene que dar una cantidad entera de vueltas.'],
            err: [[1 - ok, G]], por: G
          }; }
        },
        {
          tipo: 'num', ini: [5, 3], rnd: () => { let r, k; do { r = azar(2, 10); k = azar(3, r > 5 ? 3 : 4); } while (r === 2); return [r, k]; },
          make: (r, k) => ({
            q: `¿Qué módulo tienen las soluciones de ${M(`${pot(z_, k)} = ${n(r ** k)}`)}? ¿Cuántas son?`, r: [r, k], rot: ['Módulo', 'Cuántas'],
            pistas: [`Un número positivo a la ${k} tiene que dar ${n(r ** k)}.`, 'Las soluciones se reparten en una vuelta, igual que las de 1.'],
            err: [[[r, 1], 'Esa es la cantidad de soluciones positivas. Hay que contar todas las complejas.'], [[r, 2], 'Eso cuenta solo las reales.'], [[1, k], `Módulo 1 es para ${M(`${pot(z_, k)} = 1`)}.`]],
            por: `${M(`${pot(r, k)} = ${n(r ** k)}`)}. Son ${k}, en una circunferencia de radio ${r}.`
          })
        },
        {
          tipo: 'num', ini: [80], rnd: () => { let g; do g = 10 * azar(2, 35); while (g === 40 || g === 360 || 360 / mcd(360, g) > 18 && false); return [g]; },
          make: g => { const k = 360 / mcd(360, g); return {
            q: `¿Cuál es el menor <i>n</i> para que un complejo de módulo 1 y argumento ${g}° cumpla ${M(`${z_}<sup><i>n</i></sup> = 1`)}?`, r: k,
            pistas: [`${M(`<i>n</i> · ${g}°`)} tiene que ser una cantidad entera de vueltas.`, `Buscá el menor múltiplo de ${g} que también sea múltiplo de 360.`],
            err: [[360 / g, 'Tiene que ser un número entero.'], [360, `Sirve, pero hay uno más chico.`]].filter(z => z[0] !== k),
            por: `${M(`${k} · ${g}° = ${n(k * g)}°`)}, que ${k * g === 360 ? 'es una vuelta' : `son ${k * g / 360} vueltas`}.`
          }; }
        },
        {
          tipo: 'txt', q: `¿Por qué ${M(`${pot(z_, 4)} = 1`)} tiene cuatro soluciones y en los reales se ven solo dos?`,
          modelo: 'Los argumentos avanzan de a 90°: 0°, 90°, 180° y 270°. Son 1, i, −1 y −i. Solo 1 y −1 están en el eje horizontal, donde están los reales.',
          mirar: ['Nombra las cuatro.', 'Explica cuáles están en el eje real.']
        }
      ]
    }
  ],

  diag: [
    { t: 'operar', q: `¿Cuánto es ${M(`(2 + ${i_})(5 + 3${i_})`)}?`, ok: 1, ops: [M(cx(13, 11)), M(cx(7, 11)), M(cx(10, 3))], err: { 0: `${M(pot(i_, 2))} es −1: el 3 se resta.`, 2: 'Faltan los productos cruzados.' } },
    { t: 'operar', q: `¿Cuál es el conjugado de ${M(cx(-6, 4))}?`, ok: 2, ops: [M(cx(6, -4)), M(cx(6, 4)), M(cx(-6, -4))], err: { 0: 'Ese es el opuesto. El conjugado cambia solo la parte imaginaria.', 1: 'Cambiaste la parte real. Cambia la imaginaria.' } },
    { t: 'plano', q: `¿Cuál es el módulo de ${M(cx(8, -15))}?`, ok: 0, ops: ['17', '−7', '23'], err: { 1: 'El módulo es una distancia: no es negativo ni se suman las partes.', 2: 'No se suman los catetos: es Pitágoras.' } },
    { t: 'plano', q: `¿Cuál es el argumento de ${M(cx(0, 7))}?`, ok: 1, ops: ['0°', '90°', '7°'], err: { 0: 'Ese es el de los reales positivos.', 2: '7 es el módulo.' } },
    { t: 'ecuaciones', q: `¿Qué soluciones tiene ${M(`${x2} + 25 = 0`)}?`, ok: 2, ops: ['5 y −5', 'Ninguna, tampoco compleja', M(`5${i_} y −5${i_}`)], err: { 0: `${M('25 + 25')} no da 0.`, 1: 'En los complejos, −25 tiene dos raíces cuadradas.' } },
    { t: 'ecuaciones', q: `Una cuadrática de coeficientes reales tiene la solución ${M(cx(1, 9))}. ¿Cuál es la otra?`, ok: 0, ops: [M(cx(1, -9)), M(cx(-1, 9)), M(cx(-1, -9))], err: { 1: 'Comparten la parte real y cambia la imaginaria.', 2: 'Ese es el opuesto. La otra es el conjugado.' } },
    { t: 'producto', q: `¿Qué le hace a un punto multiplicarlo por ${i_}?`, ok: 1, ops: ['Lo refleja en el eje horizontal', 'Lo gira 90° en contra de las agujas del reloj', 'Lo gira 180°'], err: { 0: 'Eso hace el conjugado.', 2: 'Eso es multiplicar por −1, o dos veces por <i>i</i>.' } },
    { t: 'producto', q: 'Dos complejos tienen argumentos 20° y 30°. ¿Qué argumento tiene su producto?', ok: 2, ops: ['600°', '25°', '50°'], err: { 0: 'Los argumentos se suman. Los que se multiplican son los módulos.', 1: 'No se promedian: se suman.' } },
    { t: 'raices', q: `¿Cuántas soluciones complejas tiene ${M(`${pot(z_, 7)} = 1`)}?`, ok: 0, ops: ['7', '1', '2'], err: { 1: 'Una sola es real. Hay seis más.', 2: 'Hay tantas como el exponente.' } },
    { t: 'raices', q: `¿Qué dibujan las soluciones de ${M(`${pot(z_, 10)} = 1`)}?`, ok: 1, ops: ['Diez puntos alineados', 'Un polígono regular de 10 lados', 'Una circunferencia de radio 10'], err: { 0: 'Tienen todas módulo 1 y argumentos distintos.', 2: 'Son diez puntos, sobre la circunferencia de radio 1.' } }
  ],

  examen: [
    {
      temas: ['operar'], q: ['Calculá y escribí cada resultado con parte real y parte imaginaria.', [M(`(1 − 3${i_})(2 + ${i_})`), M(f(cx(5, -5), cx(2, 1))), M(pot(i_, 31))]],
      res: [`<b>a)</b> ${M(`2 + ${i_} − 6${i_} + 3 = 5 − 5${i_}`)}.`, `<b>b)</b> ${M(`${f(`(5 − 5${i_})(2 − ${i_})`, 5)} = ${f(`5 − 15${i_}`, 5)} = 1 − 3${i_}`)}. Se controla con el inciso anterior.`, `<b>c)</b> 31 deja resto 3 al dividir por 4: ${M(`−${i_}`)}.`],
      si: `Reemplaza ${M(pot(i_, 2))} por −1 y usa el conjugado.`, no: 'Dividir parte por parte.'
    },
    {
      temas: ['plano'], q: [`Con ${M(`${z_} = ${cx(-6, 8)}`)}:`, ['Calculá módulo y argumento.', 'Decí el argumento del conjugado y el del opuesto.']],
      res: [`<b>a)</b> Módulo 10. ${M('cos θ = −0,6')}: unos 127°. Está arriba del eje, así que ese es.`, `<b>b)</b> Conjugado: ${M('360° − 127° = 233°')}. Opuesto: ${M('127° + 180° = 307°')}.`],
      si: 'Controla con un dibujo de qué lado del eje está.', no: 'Dar un módulo negativo.'
    },
    {
      temas: ['ecuaciones'], q: ['Resolvé en los complejos.', [M(`${x2} + 10${x} + 41 = 0`), M(`2${x2} − 4${x} + 10 = 0`)]],
      res: [`<b>a)</b> Discriminante −64: ${M(`${f(`−10 ± 8${i_}`, 2)}`)}. Son ${M(cx(-5, 4))} y ${M(cx(-5, -4))}.`, `<b>b)</b> Discriminante ${M('16 − 80 = −64')}: ${M(f(`4 ± 8${i_}`, 4))}. Son ${M(cx(1, 2))} y ${M(cx(1, -2))}.`],
      si: 'Divide las dos partes por el denominador.', no: 'Contestar "no tiene solución".'
    },
    {
      temas: ['producto'], q: [`${M(z_)} tiene módulo 3 y argumento 50°. ${M(w_)} tiene módulo 2 y argumento 130°.`, [`¿Qué número es ${M(`${z_} · ${w_}`)}?`, `¿Qué módulo y argumento tiene ${M(pot(z_, 4))}?`]],
      res: ['<b>a)</b> Módulo 6 y argumento 180°: es −6.', '<b>b)</b> Módulo 81 y argumento 200°.'],
      si: 'Multiplica módulos y suma argumentos.', no: 'Multiplicar los argumentos.'
    },
    {
      temas: ['producto'], q: [`Un triángulo tiene vértices ${M(cx(2, 1))}, ${M(cx(5, 1))} y ${M(cx(5, 5))}. Giralo 90° alrededor del origen, en el sentido de las agujas del reloj.`],
      res: [`Hay que multiplicar por ${M(`−${i_}`)}.`, `Quedan ${M(cx(1, -2))}, ${M(cx(1, -5))} y ${M(cx(5, -5))}.`],
      si: 'Elige el número correcto y lo aplica a los tres vértices.', no: `Multiplicar por ${i_}, que gira para el otro lado.`
    },
    {
      temas: ['raices'], q: [`Con ${M(`${pot(z_, 8)} = 1`)}:`, ['¿Cuántas soluciones hay y qué argumentos tienen?', '¿Qué figura forman?', '¿Cuáles son reales?']],
      res: ['<b>a)</b> Ocho: 0°, 45°, 90°, 135°, 180°, 225°, 270° y 315°, con módulo 1.', '<b>b)</b> Un octógono regular con un vértice en 1.', '<b>c)</b> 1 y −1, las de argumentos 0° y 180°.'],
      si: 'Reparte 360° en ocho partes.', no: 'Dar solo 1 y −1.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[10].resumen = {
  operar: [
    ['El número nuevo', 'Se inventa un número cuyo cuadrado es −1. Todo lo demás se calcula como siempre.', '(2 + 3{i})(4 − {i}) = 8 − 2{i} + 12{i} + 3 = 11 + 10{i}', '{i^2 = −1}', 'La parte real es el número suelto. La imaginaria, el que acompaña a {i}.'],
    ['Dividir', 'Multiplicá arriba y abajo por el conjugado del denominador: abajo queda un número real.', '{[14 + 5i/3 + 2i]} da {4 − i}.', 'El conjugado de {a + bi} es {a − bi}. Su producto es {a^2 + b^2}.', '']
  ],
  plano: [
    ['Un punto del plano', 'La parte real dice cuánto a la derecha y la imaginaria, cuánto hacia arriba.', '{−4 − 3i} va en (−4; −3).', '', 'El conjugado es el reflejo en el eje horizontal.'],
    ['Módulo y argumento', 'El módulo es la distancia al origen. El argumento, el ángulo desde el semieje real positivo.', '{−4 − 3i}: módulo {√(16 + 9) = 5} y argumento 217°, aproximado.', '{|a + bi| = √(a^2 + b^2)}', 'Mirá si el punto está arriba o abajo del eje.']
  ],
  ecuaciones: [
    ['Discriminante negativo', 'La fórmula resolvente sirve igual. Da dos soluciones conjugadas.', '{x^2 + 8x + 20 = 0}: {[−8 ± 4i/2]}, o sea, {−4 + 2i} y {−4 − 2i}.', '', 'En el gráfico, la parábola no corta al eje.']
  ],
  producto: [
    ['Multiplicar por {i}', 'Gira un cuarto de vuelta alrededor del origen, en contra de las agujas del reloj.', '{3 + 2i} pasa a {−2 + 3i}.', '{i(a + bi) = −b + ai}', ''],
    ['Girar y estirar', 'Los módulos se multiplican y los argumentos se suman.', 'Módulos 3 y 5, argumentos 40° y 110°: el producto tiene módulo 15 y argumento 150°.', '', 'En una potencia, el módulo se eleva y el argumento se multiplica por el exponente.']
  ],
  raices: [
    ['Repartir la vuelta', 'Las soluciones tienen módulo 1 y reparten la vuelta en partes iguales, empezando en 1.', 'Con exponente 5: 0°, 72°, 144°, 216° y 288°. Es un pentágono regular.', 'En {z^{n} = 1} los argumentos avanzan {[360°/n]}.', 'Hay tantas soluciones como el exponente.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[10].figs = { plano: 1, ecuaciones: 0, producto: 0, raices: 0 };
