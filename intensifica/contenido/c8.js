// Capítulo 8. Circunferencia y parábola
CAPS[8] = (() => {
const f = fr, y = '<i>y</i>', M = m, x2 = pot(x, 2), y2 = pot(y, 2), k_ = '<i>k</i>';
const TER = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25]];
const q = (l, a) => a ? pot(`(${l}${mas(-a)})`, 2) : pot(l, 2);                                  // (x − 3)²
const canon = (a, b, r) => `${q(x, a)} + ${q(y, b)} = ${n(r)}`;
const des = (D, E, G) => `${x2} + ${y2}` + [[D, x], [E, y], [G, '']].map(([k, l]) => k ? (k < 0 ? ' − ' : ' + ') + (Math.abs(k) === 1 && l ? '' : abs(k)) + l : '').join('');
const aro = (a, b, r) => Array.from({ length: 73 }, (_, i) => [a + r * Math.cos(i * Math.PI / 36), b + r * Math.sin(i * Math.PI / 36)]);
const arco = (a, b, r, g1, g2) => Array.from({ length: 41 }, (_, i) => { const g = (g1 + (g2 - g1) * i / 40) * Math.PI / 180; return [a + r * Math.cos(g), b + r * Math.sin(g)]; });
return {
  num: 8, titulo: 'Circunferencia y parábola: ecuaciones e intersecciones', corto: 'circunferencia y parábola', neg: true,
  mapa: [['circ'], ['recta', 'faros'], ['foco'], ['tangente'], ['mixta']],
  fuera: 'Quedan fuera los puntos que están al doble de distancia de uno que de otro (sección 1.1, página 121): si entran, estudialos del libro. En el primer tema tenés el video.',
  previo: 'Este capítulo usa <a href="#7/distancia">la distancia de un punto a una recta</a> (capítulo 7). También completar cuadrados y el discriminante (Matemática 3, capítulo 7).',
  pregunta: 'si una antena da señal hasta 10 km, ¿cuántos kilómetros de una ruta recta tienen señal?',

  temas: [
    {
      id: 'circ', t: 'Ecuación de la circunferencia', sec: 'Sección 1', pag: '120 y 121', antes: [],
      meta: 'Encontrar el centro y el radio en una ecuación desarrollada.',
      esencial: [
        [`${M(`(${x} − ${A})<sup>2</sup> + (${y} − ${B})<sup>2</sup> = <i>r</i><sup>2</sup>`)} es la circunferencia de centro ${M(par(A, B))} y radio <i>r</i>.`, 'Es Pitágoras: todos los puntos a distancia <i>r</i> del centro.'],
        ['Si está desarrollada, completá los dos cuadrados.', 'Agrupá por letra y sumá de los dos lados el cuadrado de la mitad.'],
        ['A la derecha queda el radio al cuadrado.', 'Ahora hay que sacar la raíz.'],
        ['No siempre es una circunferencia.', 'Si a la derecha queda 0, es un solo punto. Si queda un número negativo, ningún punto.']
      ],
      fig: () => ejes({ ex: [-7, 3, 1], ey: [0, 10, 1], igual: 1, curvas: [[aro(-2, 5, 4)]], rectas: [[-2, 5, 2, 5]], puntos: [[-2, 5, '(−2; 5)', -9, -8]], textos: [[1, 5.4, '4']], rot: 'Circunferencia de centro (−2; 5) y radio 4' }),
      ejemplo: {
        t: `Centro y radio de ${des(4, -10, 13)} = 0`,
        pasos: [
          [`(${x2} + 4${x}) + (${y2} − 10${y}) = −13`, 'Agrupamos por letra.'],
          [`(${x2} + 4${x} + 4) + (${y2} − 10${y} + 25) = −13 + 4 + 25`, 'Sumamos lo que falta, de los dos lados.'],
          [`${pot(`(${x} + 2)`, 2)} + ${pot(`(${y} − 5)`, 2)} = 16`, 'Cuadrados de binomios.'],
          [`centro ${par(-2, 5)}, radio 4`, `${M(`${x} + 2`)} es ${M(`${x} − (−2)`)}. Y ${M(`${raiz(16)} = 4`)}.`]
        ]
      },
      cuidado: `El centro lleva el signo contrario al que se ve en los paréntesis. En ${M(pot(`(${x} + 2)`, 2))}, es −2.`,
      videos: [['circunferencia-que-desaparece', 'La circunferencia que desaparece'], ['doble-de-distancia', 'Al doble de distancia']],
      ej: [
        {
          tipo: 'num', ini: [5, -2, 7], rnd: () => [azar(-7, 7), azar(-7, 7), azar(2, 9)],
          make: (a, b, r) => ({
            q: `¿Qué centro y qué radio tiene ${M(canon(a, b, r * r))}?`, r: [a, b, r], rot: ['Centro, primera', 'Centro, segunda', 'Radio'],
            pistas: [`¿Qué número hay que poner en ${x} para que su paréntesis dé 0?`, 'A la derecha está el radio al cuadrado.'],
            err: [[[a, b, r * r], 'Ahora sacá la raíz: ese es el radio al cuadrado.'], [[-a, -b, r], 'Revisá los signos del centro.']].filter((z, i) => i === 0 || a || b),
            por: `Centro ${M(par(a, b))} y radio ${M(`${raiz(r * r)} = ${r}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 1, 2], rnd: () => { let a, b, r; do { a = azar(-6, 6); b = azar(-6, 6); r = azar(1, 8); } while (!a || !b || (a === -4 && b === 1) || (a === 2 && b === -1) || (a === 5 && b === 12)); return [a, b, r]; },
          make: (a, b, r) => ({
            q: `Encontrá el centro y el radio de ${M(`${des(-2 * a, -2 * b, a * a + b * b - r * r)} = 0`)}.`, r: [a, b, r], rot: ['Centro, primera', 'Centro, segunda', 'Radio'],
            pistas: ['Agrupá por letra y completá cada cuadrado.', `Hay que sumar ${a * a} y ${b * b} de los dos lados. Queda ${M(canon(a, b, r * r))}.`],
            err: [[[-a, -b, r], 'Revisá los signos del centro.'], [[a, b, r * r], 'Ahora sacá la raíz: ese es el radio al cuadrado.'], [[-2 * a, -2 * b, r], 'El centro no son los coeficientes: hay que tomar la mitad y cambiar el signo.']].filter((z, i) => i !== 1 || r > 1),
            por: M(canon(a, b, r * r)) + '.'
          })
        },
        {
          tipo: 'op', ini: [2, 5, -4], rnd: () => [azar(1, 6) * elegir(1, -1), azar(1, 6) * elegir(1, -1), elegir(0, azar(1, 20), -azar(1, 20))],
          make: (a, b, v) => { const ok = v > 0 ? 2 : v ? 1 : 0, G = `Queda ${M(canon(a, b, v))}: ${['solo el centro lo cumple', 'una suma de cuadrados no puede ser negativa', 'el radio es la raíz de un número positivo'][ok]}.`; return {
            q: `¿Qué puntos cumplen ${M(`${des(-2 * a, -2 * b, a * a + b * b - v)} = 0`)}?`, ok, ops: ['Un solo punto', 'Ninguno', 'Una circunferencia'],
            pistas: ['Completá los cuadrados.', 'Mirá qué número queda a la derecha.'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'num', ini: [-3, 1, 3, 4], rnd: () => { const [a, b] = elegir(...TER.slice(0, 5)), z = Math.random() < .5; return [azar(-8, 3), azar(-8, 3), z ? a : b, z ? b : a]; },
          make: (a, b, c, d) => { const r = Math.sqrt(c * c + d * d); return {
            q: `Un diámetro va de ${M(par(a, b))} a ${M(par(a + 2 * c, b + 2 * d))}. Encontrá el centro y el radio.`, r: [a + c, b + d, r], rot: ['Centro, primera', 'Centro, segunda', 'Radio'],
            pistas: ['¿Dónde está el centro de un diámetro?', `El centro es ${M(par(a + c, b + d))}. ¿A qué distancia está de un extremo?`],
            err: [[[a + c, b + d, 2 * r], 'Ese es el diámetro. El radio es la mitad.']],
            por: `El centro es el punto medio. El radio: ${M(`${raiz(`${c}² + ${d}²`)} = ${r}`)}.`
          }; }
        },
        {
          tipo: 'txt', q: `Alguien dice que ${M(`${x2} + ${y2} + 2${x} + 9 = 0`)} es una circunferencia de radio 3. ¿Qué le contestás?`,
          modelo: 'Que complete el cuadrado. Queda (x + 1)² + y² = −8. Una suma de cuadrados no puede ser negativa, así que ningún punto cumple la ecuación.',
          mirar: ['Completa el cuadrado.', 'Dice que no hay puntos y por qué.']
        }
      ]
    },
    {
      id: 'recta', t: 'Rectas y circunferencias', sec: 'Sección 2', pag: '122 y 123', antes: ['circ'],
      meta: 'Decir cuántos puntos comunes hay, encontrarlos y calcular una cuerda.',
      esencial: [
        ['Compará la distancia del centro a la recta con el radio.', 'Menor: dos puntos. Igual: uno, es tangente. Mayor: ninguno.'],
        ['Para encontrar los puntos, sustituí la recta en la circunferencia.', 'Queda una ecuación cuadrática.'],
        ['La mitad de la cuerda, la distancia y el radio forman un triángulo rectángulo.', `La cuerda mide ${M(`2${raiz('<i>r</i>² − <i>d</i>²')}`)}.`],
        ['La tangente es perpendicular al radio en el punto de contacto.', 'Los coeficientes de la recta son el vector del radio.']
      ],
      fig: () => svg(340, 150, C(170, 78, 66) + L(60, 118, 290, 118, 'gr') + L(170, 78, 170, 118) + L(170, 78, 222.5, 118) + recto(170, 118) + C(170, 78, 3.5, 'n') + T(160, 103, 'd', 'f') + T(205, 94, 'r', 'f') + T(196, 135, 'media cuerda', 'f'), 'Circunferencia cortada por una recta. La distancia d, la mitad de la cuerda y el radio r forman un triángulo rectángulo'),
      ejemplo: {
        t: `Puntos comunes de ${x2} + ${y2} = 10 y ${y} = ${x} − 2`,
        pasos: [
          [`${x2} + ${pot(`(${x} − 2)`, 2)} = 10`, `Sustituimos ${y}.`],
          [`2${x2} − 4${x} − 6 = 0`, 'Desarrollamos.'],
          [`${x} = 3 o ${x} = −1`, 'Fórmula resolvente.'],
          [`${par(3, 1)} y ${par(-1, -3)}`, `Calculamos ${y} con la recta.`],
          ['9 + 1 = 10 y 1 + 9 = 10', 'Control en la circunferencia.']
        ]
      },
      cuidado: `${M(`${raiz('<i>r</i>² − <i>d</i>²')}`)} es la mitad de la cuerda. No te olvides de duplicarla.`,
      videos: [['de-dos-cortes-a-uno', 'De dos cortes a uno']],
      ej: [
        {
          tipo: 'op', ini: [3, 4, 5, 1, 2, 6, 0], rnd: () => { let l; do { const [a, b, h] = elegir(...TER.slice(0, 3)), r = azar(2, 8), z = azar(0, 2), d = z === 1 ? r : z ? r - azar(1, Math.min(r, 3)) : r + azar(1, 4); l = [a, elegir(1, -1) * b, h, azar(-5, 5), azar(-5, 5), r, d]; } while (l[3] === 1 && l[4] === -2); return l; },
          make: (a, b, h, p1, p2, r, d) => { const c = a * p1 + b * p2 - h * d, ok = d > r ? 0 : d === r ? 1 : 2, G = `La distancia es ${M(`${f(h * d, h)} = ${d}`)} y el radio, ${r}: ${['no se tocan', 'es tangente', 'la corta en dos puntos'][ok]}.`; return {
            q: `La circunferencia tiene centro ${M(par(p1, p2))} y radio ${r}. ¿Cuántos puntos comunes tiene con ${M(`${rec(a, b)} = ${n(c)}`)}?`, ok, ops: ['Ninguno', 'Uno', 'Dos'],
            pistas: ['No hace falta encontrar los puntos. ¿Qué distancia alcanza?', `Reemplazá el centro en la recta y dividí por ${h}.`],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'num', ini: [10, 6], rnd: () => elegir([10, 8], [15, 9], [15, 12], [25, 7], [25, 24], [20, 12], [20, 16], [26, 10], [26, 24], [13, 12], [17, 15]),
          make: (r, d) => { const s = Math.sqrt(r * r - d * d); return {
            q: `Una recta está a ${d} cm del centro de una circunferencia de ${r} cm de radio. ¿Cuánto mide la cuerda?`, r: 2 * s, u: 'cm',
            pistas: ['Dibujá el triángulo con el radio, la distancia y media cuerda.', `Media cuerda es ${M(raiz(`${r}² − ${d}²`))}.`],
            err: [[s, 'Esa es la mitad de la cuerda.'], [2 * (r - d), 'No se restan las medidas: es Pitágoras.']].filter(z => z[0] !== 2 * s),
            por: M(`2 · ${raiz(r * r - d * d)} = ${2 * s}`) + ' cm.'
          }; }
        },
        {
          tipo: 'num', ini: [2, 6], rnd: () => { let a, b; do { a = azar(-6, 7); b = azar(-6, 7); } while (a + b === 0 || !a && !b || a === b || (a === 3 && b === 4) || (a === -4 && b === -3) || (a === 3 && b === 1) || (a === -1 && b === -3)); return [a, b]; },
          make: (a, b) => { const l = [a, -b].sort((u, v) => u - v); return {
            q: `¿En qué valores de ${x} se cortan ${M(`${x2} + ${y2} = ${a * a + b * b}`)} y ${M(`${y} = ${x}${mas(b - a)}`)}? Poné primero el menor.`, r: l, rot: ['Menor', 'Mayor'],
            pistas: [`Reemplazá ${y} en la circunferencia.`, `Desarrollá y dividí por 2: ${M(`${poli(1, b - a, -a * b)} = 0`)}.`],
            err: [[[l[1], l[0]], 'Son esos. Poné primero el menor.']],
            por: `${M(`${x} = ${n(l[0])}`)} y ${M(`${x} = ${n(l[1])}`)}. Los puntos son ${M(par(l[0], l[0] + b - a))} y ${M(par(l[1], l[1] + b - a))}.`
          }; }
        },
        {
          tipo: 'num', ini: [2, 1, 4, 3], rnd: () => { let l; do l = [azar(-5, 5), azar(-5, 5), azar(1, 6), azar(-6, 6)]; while (!l[3] || (l[0] === 1 && l[1] === 2) || (!l[0] && !l[1])); return l; },
          make: (h, k, a, b) => { const X = h + a, Y = k + b; return {
            q: `La tangente a ${M(canon(h, k, a * a + b * b))} en el punto ${M(par(X, Y))} se escribe ${M(`${rec(a, b)} = <i>c</i>`)}. ¿Cuánto vale <i>c</i>?`, r: a * X + b * Y,
            pistas: [`¿De dónde salen el ${a} y el ${n(b)}? Mirá el vector del centro al punto.`, `La recta pasa por ${M(par(X, Y))}. Reemplazá.`],
            err: [[a * a + b * b, 'Eso vale si el centro es el origen. Reemplazá el punto de contacto.'], [a * h + b * k, 'Ahí reemplazaste el centro. La tangente pasa por el punto de contacto.']].filter(z => z[0] !== a * X + b * Y),
            por: `El radio es ${M(par(a, b))}, perpendicular a la tangente. ${M(`${a} · ${p(X)} + ${p(b)} · ${p(Y)} = ${n(a * X + b * Y)}`)}.`
          }; }
        },
        {
          tipo: 'txt', q: '¿Por qué alcanza con una sola distancia para saber si una recta toca a una circunferencia?',
          modelo: 'Porque la distancia del centro a la recta es el camino más corto. Si es mayor que el radio, todos los puntos de la recta quedan afuera. Si es igual, solo uno está en la circunferencia. Si es menor, ese punto queda adentro y hay uno a cada lado.',
          mirar: ['Dice que es la menor de las distancias.', 'Compara con el radio.']
        }
      ]
    },
    {
      id: 'faros', t: 'Intersección de circunferencias', sec: 'Sección 3', pag: '123 a 126', antes: ['circ'],
      meta: 'Encontrar un punto a partir de sus distancias a otros tres.',
      esencial: [
        ['Cada distancia da una circunferencia.', 'El punto está en todas a la vez.'],
        ['Al restar dos ecuaciones, los cuadrados se cancelan.', 'Si los centros son distintos, queda una recta.'],
        ['Con dos restas quedan dos rectas, y se cruzan en un solo lugar.', ''],
        ['Hay que controlar el punto en una de las ecuaciones.', 'Las rectas existen aunque las circunferencias no se toquen.']
      ],
      fig: () => ejes({ ex: [-4, 24, 4], ey: [-4, 20, 4], igual: 1, curvas: [[arco(0, 0, 10, -20, 113)], [arco(21, 0, 17, 95, 193)], [arco(0, 16, 10, -113, 20)]], rectas: [[6, -4, 6, 20, 'eje'], [-4, 8, 24, 8, 'eje']], puntos: [[0, 0, 'A', 8, -6], [21, 0, 'B', -9, -6], [0, 16, 'C', 9, 4], [6, 8, '(6; 8)', 14, -8]], rot: 'Tres arcos de centros A, B y C que pasan por el punto (6; 8). Ahí se cruzan también dos rectas punteadas' }),
      ejemplo: {
        t: `Un punto está a 10 de ${par(0, 0)}, a 17 de ${par(21, 0)} y a 10 de ${par(0, 16)}`,
        pasos: [
          [`${x2} + ${y2} = 100<br>${pot(`(${x} − 21)`, 2)} + ${y2} = 289<br>${x2} + ${pot(`(${y} − 16)`, 2)} = 100`, 'Una ecuación por distancia.'],
          [`−42${x} + 441 = 189`, 'Segunda menos primera: los cuadrados se cancelan.'],
          [`${x} = 6`, 'Una recta vertical.'],
          [`−32${y} + 256 = 0`, `Tercera menos primera: ${M(`${y} = 8`)}.`],
          ['36 + 64 = 100', `El punto es ${M(par(6, 8))}. Control en la primera.`]
        ]
      },
      cuidado: 'No te saltees el control. Si una distancia está mal medida, las restas igual dan un punto, pero no cumple las ecuaciones.',
      videos: [['tres-faros', 'Tres faros y un barco']],
      ej: [
        {
          tipo: 'num', ini: [10, 4, 3], rnd: () => [azar(3, 15), azar(-6, 9), azar(1, 9)],
          make: (d, X, Y) => ({
            q: `Restá las ecuaciones ${M(`${x2} + ${y2} = ${X * X + Y * Y}`)} y ${M(`${q(x, d)} + ${y2} = ${(X - d) ** 2 + Y * Y}`)}. ¿Cuánto vale ${x} en los puntos comunes?`, r: X,
            pistas: [`Al restar se cancelan ${M(x2)} y ${M(y2)}. ¿Qué queda?`, `Segunda menos primera: ${M(`${n(-2 * d)}${x} + ${d * d} = ${n((X - d) ** 2 - X * X)}`)}.`],
            err: [[-X, 'Revisá el signo al despejar.']].filter(() => X),
            por: `${M(`${n(-2 * d)}${x} = ${n(-2 * d * X)}`)}, así que ${M(`${x} = ${n(X)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [9, 4, 15], rnd: () => { let a, b; do { a = azar(4, 15); b = azar(1, a - 1); } while (a === 7 && b === 3); const z = azar(0, 2); return [a, b, z === 0 ? a + b : z === 1 ? a + b + azar(1, 5) : azar(a - b + 1, a + b - 1)]; },
          make: (a, b, D) => { const ok = D === a + b ? 0 : D > a + b ? 1 : 2, G = `La suma de los radios es ${a + b}, y la diferencia, ${a - b}. La distancia ${D} ${['es igual a la suma: se tocan en un punto', 'es mayor que la suma: no se alcanzan', 'está entre las dos: se cortan en dos puntos'][ok]}.`; return {
            q: `Dos circunferencias tienen radios ${a} y ${b}. Sus centros están a ${D}. ¿Cuántos puntos comunes tienen?`, ok, ops: ['Uno', 'Ninguno', 'Dos'],
            pistas: ['Imaginá los centros en una recta. ¿Llegan a tocarse?', 'Compará la distancia con la suma y con la diferencia de los radios.'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'num', ini: [8, 6, 3, -2], rnd: () => { let l; do l = [2 * azar(2, 8), 2 * azar(2, 8), azar(-6, 9), azar(-6, 9)]; while (l[0] === 14 || l[1] === 12 || !l[2] || !l[3]); return l; },
          make: (a, b, X, Y) => ({
            q: `¿Qué punto cumple las tres ecuaciones?<br>${M(`${x2} + ${y2} = ${X * X + Y * Y}`)}<br>${M(`${q(x, a)} + ${y2} = ${(X - a) ** 2 + Y * Y}`)}<br>${M(`${x2} + ${q(y, b)} = ${X * X + (Y - b) ** 2}`)}`, r: [X, Y], rot: [x, y],
            pistas: ['Restale la primera a la segunda. Después, la primera a la tercera.', `La primera resta da ${M(`${n(-2 * a)}${x} + ${a * a} = ${n((X - a) ** 2 - X * X)}`)}.`],
            err: [[[Y, X], 'Están al revés.'], [[-X, -Y], 'Revisá los signos al despejar.']].filter(z => z[0][0] !== X),
            por: `${M(par(X, Y))}. Control: ${M(`${X * X} + ${Y * Y} = ${X * X + Y * Y}`)}.`
          })
        },
        {
          tipo: 'op', ini: [1, 2, 7, 3, 4, 5, 6], rnd: () => { const [a, b, h] = elegir(...TER.slice(0, 5)); return [azar(0, 1), azar(-5, 5), azar(-5, 5), a, b * elegir(1, -1), h, h + elegir(-1, 1, 2)]; },
          make: (z, X, Y, a, b, h, e) => { const d = z ? e : h, G = `La distancia es ${M(`${raiz(`${a}² + ${p(b)}²`)} = ${h}`)}. ${z ? `No coincide con ${d}.` : 'Coincide.'}`; return {
            q: `Con dos restas salió ${M(par(X, Y))}. Ahora hay que controlar: el punto tiene que estar a ${d} de ${M(par(X + a, Y + b))}. ¿Se cumple?`, ok: z, ops: ['Sí', 'No: las medidas no son compatibles'],
            pistas: ['Calculá la distancia entre los dos puntos.', `Las diferencias son ${a} y ${n(b)}. Usá Pitágoras.`],
            err: [[1 - z, G]], por: G
          }; }
        },
        {
          tipo: 'txt', q: 'Con las distancias a dos antenas quedan dos lugares posibles. ¿Qué tiene que pasar con la tercera antena para que decida?',
          modelo: 'Tiene que estar a distancias distintas de los dos lugares. Si está en la recta que une a las otras dos antenas, queda igual de lejos de los dos y no decide.',
          mirar: ['Compara las distancias a los dos lugares.', 'Reconoce que no sirve en la misma recta.']
        }
      ]
    },
    {
      id: 'foco', t: 'Foco y directriz de una parábola movida', sec: 'Sección 4', pag: '126 y 127', antes: [],
      meta: 'Encontrar vértice, foco y directriz de una parábola de eje vertical u horizontal.',
      esencial: [
        ['Los puntos de una parábola están a igual distancia del foco y de la directriz.', ''],
        [`En ${M(`${y} = <i>a</i>${x2}`)}, del vértice al foco hay ${M(f(1, '4<i>a</i>'))}.`, 'Lleva signo: si <i>a</i> es negativo, el foco queda abajo del vértice.'],
        ['Si la parábola se traslada, el foco y la directriz se trasladan con ella.', 'Primero llevá la ecuación a la forma con vértice.'],
        [`Con ${x} e ${y} intercambiadas, la parábola queda acostada.`, 'El foco está a un costado del vértice y la directriz es vertical.']
      ],
      fig: () => ejes({ ex: [-14, 2, 2], ey: [-4, 8, 2], igual: 1, curvas: [[u => (u + 6) ** 2 / 12 + 1]], rectas: [[-14, -2, 2, -2, 'eje'], [0, 4, 0, -2], [0, 4, -6, 4]], puntos: [[-6, 1, 'vértice', 0, -9], [-6, 4, 'foco', 0, -9], [0, 4, '', 9, 0]], textos: [[-10.5, -2.9, 'directriz']], rot: 'Parábola de vértice (−6; 1), foco (−6; 4) y directriz y = −2. El punto (0; 4) está a 6 unidades de los dos' }),
      ejemplo: {
        t: `Foco y directriz de ${y} = ${f(1, 12)}${x2} + ${x} + 4`,
        pasos: [
          [`${y} = ${f(1, 12)}(${x2} + 12${x}) + 4`, `Sacamos un doceavo de los términos con ${x}.`],
          [`${y} = ${f(1, 12)}(${x2} + 12${x} + 36) − 3 + 4`, 'Sumamos 36 adentro, que son 3 afuera, y los restamos.'],
          [`${y} = ${f(1, 12)}${pot(`(${x} + 6)`, 2)} + 1`, `Vértice ${M(par(-6, 1))}.`],
          [`${f(1, '4<i>a</i>')} = 3`, `Con ${M(`<i>a</i> = ${f(1, 12)}`)}: ${M(`4<i>a</i> = ${f(1, 3)}`)}.`],
          [`foco ${par(-6, 4)}, directriz ${y} = −2`, '3 hacia arriba y 3 hacia abajo del vértice.']
        ]
      },
      cuidado: 'La directriz no pasa por el vértice. Está a la misma distancia que el foco, del otro lado.',
      videos: [['foco-que-se-muda', 'El foco se muda con la parábola']],
      ej: [
        {
          tipo: 'num', ini: [3, -2, 5], rnd: () => [azar(-6, 6), azar(-6, 6), azar(1, 6)],
          make: (h, k, c) => ({
            q: `¿Dónde está el foco de ${M(`${y} = ${f(1, 4 * c)}${q(x, h)}${k ? mas(k) : ''}`)}?`, r: [h, k + c], rot: ['Primera', 'Segunda'],
            pistas: ['¿Dónde está el vértice?', `Del vértice al foco hay ${M(f(1, '4<i>a</i>'))}, que acá es ${c}.`],
            err: [[[h, k], 'Ese es el vértice. Ahora hay que subir hasta el foco.'], [[-h, k + c], 'Revisá el signo de la primera coordenada.'], [[h, k + 4 * c], `Es la cuarta parte de ${4 * c}.`]].filter(z => z[0][0] !== h || z[0][1] !== k + c),
            por: `Vértice ${M(par(h, k))}, y ${c} más arriba: ${M(par(h, k + c))}.`
          })
        },
        {
          tipo: 'num', ini: [2, 7, 3], rnd: () => [azar(-6, 6), azar(-6, 8), azar(1, 6)],
          make: (h, k, c) => ({
            q: `La directriz de ${M(`${y} = −${f(1, 4 * c)}${q(x, h)}${k ? mas(k) : ''}`)} es una recta horizontal. ¿A qué altura está?`, r: k + c, rot: [y],
            pistas: ['¿Hacia dónde se abre esta parábola?', `Se abre hacia abajo: el foco queda abajo del vértice y la directriz, arriba. La distancia es ${c}.`],
            err: [[k - c, 'Esa es la altura del foco. La directriz está del otro lado del vértice.'], [k, 'Esa es la altura del vértice.']],
            por: `El vértice está a altura ${n(k)} y la directriz, ${c} más arriba: ${M(`${y} = ${n(k + c)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [-4, 3], rnd: () => { let h, k; do { h = azar(-7, 7); k = azar(-8, 8); } while (!h || (h === 3 && k === 2)); return [h, k]; },
          make: (h, k) => ({
            q: `Completá el cuadrado y encontrá el vértice de ${M(`${y} = ${poli(1, -2 * h, h * h + k)}`)}.`, r: [h, k], rot: ['Primera', 'Segunda'],
            pistas: [`¿Qué le falta a ${M(poli(1, -2 * h, 0))} para ser un cuadrado?`, `Sumá y restá ${h * h}.`],
            err: [[[-h, k], 'Revisá el signo: el paréntesis tiene que dar 0 en el vértice.'], [[h, h * h + k], 'Ahora hay que restar lo que sumaste para completar.']],
            por: M(`${y} = ${q(x, h)}${k ? mas(k) : ''}`) + `: vértice ${M(par(h, k))}.`
          })
        },
        {
          tipo: 'op', ini: [4, 1, 3], rnd: () => { let l; do l = [azar(-6, 6), azar(-6, 6), azar(1, 5)]; while (l[0] === 3 && l[1] === 1); return l; },
          make: (h, k, c) => ({
            q: `¿Dónde está el foco de ${M(`${x} = ${f(1, 4 * c)}${q(y, k)}${h ? mas(h) : ''}`)}?`, ok: 1, ops: [`En ${M(par(h, k + c))}`, `En ${M(par(h + c, k))}`, `En ${M(par(h - c, k))}`],
            pistas: ['¿Qué letra está al cuadrado? ¿Hacia dónde se abre?', `Está acostada, con vértice ${M(par(h, k))}, y se abre a la derecha.`],
            err: [[0, 'Eso sería con eje vertical. Esta está acostada: el foco queda a un costado.'], [2, `Se abre hacia la derecha: el foco está del lado de los ${x} mayores.`]],
            por: `Vértice ${M(par(h, k))}, y ${c} a la derecha.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué el foco de ${M(`${y} = ${q(x, 5)} + 2`)} se puede encontrar a partir del de ${M(`${y} = ${x2}`)}, sin hacer otra cuenta?`,
          modelo: 'Porque es la misma parábola movida 5 a la derecha y 2 hacia arriba. Al trasladar todo, las distancias no cambian: cada punto sigue igual de lejos del foco y de la directriz. El foco pasa de (0; 0,25) a (5; 2,25).',
          mirar: ['Dice que es una traslación.', 'Explica que las distancias se conservan.']
        }
      ]
    },
    {
      id: 'tangente', t: 'Hasta que toque una sola vez', sec: 'Sección 4.1', pag: '128', antes: ['foco'],
      meta: 'Encontrar los puntos comunes de una recta y una parábola, y la recta tangente con una pendiente dada.',
      esencial: [
        ['Igualá la recta y la parábola.', 'Queda una ecuación cuadrática: sus soluciones son los puntos comunes.'],
        ['El discriminante cuenta los puntos.', 'Positivo, dos. Cero, uno. Negativo, ninguno.'],
        ['Para que una recta no vertical sea tangente, pedí discriminante 0.', 'También se llega con la derivada: tiene que dar la pendiente de la recta.'],
        ['Una recta vertical corta en un solo punto y no es tangente.', '']
      ],
      fig: () => ejes({ ex: [-3, 9, 1], ey: [-4, 10, 2], alto: 220, curvas: [[u => u * u / 4]], rectas: [[-3, -3, 3.5, 10, 'eje'], [0, -4, 7, 10, 'gr'], [2.5, -4, 9, 9, 'eje']], puntos: [[4, 4, '(4; 4)', 9, 14]], rot: 'Parábola y tres rectas paralelas de pendiente 2. Una la corta, otra la toca solo en (4; 4) y la última no la toca' }),
      ejemplo: {
        t: `Recta de pendiente 2 tangente a ${y} = ${f(1, 4)}${x2}`,
        pasos: [
          [`${f(1, 4)}${x2} = 2${x} + ${N}`, `Buscamos la altura ${N}.`],
          [`${x2} − 8${x} − 4${N} = 0`, 'Multiplicamos por 4 y pasamos todo a un miembro.'],
          [`64 + 16${N} = 0`, 'Una sola solución: discriminante 0.'],
          [`${N} = −4`, `La recta es ${M(`${y} = 2${x} − 4`)}.`],
          [`${pot(x, 2)} − 8${x} + 16 = 0`, `La única solución es ${M(`${x} = 4`)}. Toca en ${M(par(4, 4))}.`]
        ]
      },
      cuidado: `Antes de calcular el discriminante, pasá todo a un miembro. Los coeficientes son los de la ecuación igualada a 0.`,
      videos: [['recta-que-toca', 'Hasta que toque una sola vez']],
      ej: [
        {
          tipo: 'num', ini: [-1, 5], rnd: () => { const a = azar(-6, 4); return [a, a + azar(1, 7)]; },
          make: (a, b) => ({
            q: `¿En qué valores de ${x} se cortan ${M(`${y} = ${x2}`)} y ${M(`${y} = ${poli(a + b, -a * b)}`)}? Poné primero el menor.`, r: [a, b], rot: ['Menor', 'Mayor'],
            pistas: ['Igualá y pasá todo a un miembro.', `${M(`${poli(1, -a - b, a * b)} = 0`)}.`],
            err: [[[b, a], 'Son esos. Poné primero el menor.'], [[-b, -a], 'Revisá los signos al pasar de miembro.']].filter(z => z[0][0] !== a),
            por: `${M(`${x} = ${n(a)}`)} y ${M(`${x} = ${n(b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [4, 5, 1], rnd: () => { const a = azar(-3, 3), v = elegir(0, azar(1, 8), -azar(1, 8)), k = azar(1, 5); return [2 * a + k, a * a - v, k]; },
          make: (b, c, k) => { const B = b - k, D = B * B - 4 * c, ok = D < 0 ? 0 : D ? 1 : 2, G = `Queda ${M(`${poli(1, B, c)} = 0`)}. El discriminante es ${M(`${B * B}${mas(-4 * c)} = ${n(D)}`)}: ${['ninguna solución', 'dos soluciones', 'una sola solución'][ok]}.`; return {
            q: `¿Cuántos puntos comunes tienen ${M(`${y} = ${poli(1, b, c)}`)} y ${M(`${y} = ${poli(k, 0)}`)}?`, ok, ops: ['Ninguno', 'Dos', 'Uno'],
            pistas: ['Igualá y pasá todo a un miembro.', 'Mirá el signo del discriminante.'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'num', ini: [6], rnd: () => [2 * azar(1, 7) * elegir(1, -1)],
          make: k => ({
            q: `¿Para qué valor de <i>n</i> es ${M(`${y} = ${poli(k, 0)} + <i>n</i>`)} tangente a ${M(`${y} = ${x2}`)}?`, r: -k * k / 4,
            pistas: ['Tiene que haber una sola solución.', `En ${M(`${poli(1, -k, 0)} − <i>n</i> = 0`)}, el discriminante es ${M(`${k * k} + 4<i>n</i>`)}.`],
            err: [[k * k / 4, 'Revisá el signo.'], [k / 2, `Ese es el valor de ${x} donde toca. Se pregunta por <i>n</i>.`]],
            por: `${M(`${k * k} + 4<i>n</i> = 0`)}, así que ${M(`<i>n</i> = ${n(-k * k / 4)}`)}. Toca en ${M(par(k / 2, k * k / 4))}.`
          })
        },
        {
          tipo: 'num', ini: [3], rnd: () => [elegir(1, 4, 5, 6, 7, 8, 9, 10)],
          make: c => ({
            q: `¿Qué valor positivo de <i>m</i> hace que ${M(`${y} = <i>m</i>${x} − ${c * c}`)} sea tangente a ${M(`${y} = ${x2}`)}?`, r: 2 * c,
            pistas: [`Igualá: ${M(`${x2} − <i>m</i>${x} + ${c * c} = 0`)}.`, `Pedí ${M(`<i>m</i><sup>2</sup> − ${4 * c * c} = 0`)}.`],
            err: [[4 * c * c, 'Ahora sacá la raíz.'], [c, `Ese es el valor de ${x} donde toca.`]],
            por: `${M(`<i>m</i><sup>2</sup> = ${4 * c * c}`)}: el positivo es ${2 * c}. Con ${n(-2 * c)} también es tangente.`
          })
        },
        {
          tipo: 'txt', q: `La recta ${M(`${x} = 3`)} corta a ${M(`${y} = ${x2}`)} en un solo punto. ¿Es tangente?`,
          modelo: 'No. Pasa por (3; 9), pero cruza la parábola: de un lado queda arriba y del otro, abajo. La tangente ahí tiene pendiente 6, la derivada en 3. Una recta vertical corta en un punto porque a cada x le corresponde una sola altura.',
          mirar: ['Compara con la pendiente de la tangente.', 'Explica por qué hay un solo punto.']
        }
      ]
    },
    {
      id: 'mixta', t: 'Parábola y circunferencia', sec: 'Sección 4.2', pag: '128 y 129', antes: ['tangente'],
      meta: 'Encontrar los puntos comunes de una circunferencia y una parábola.',
      esencial: [
        ['Los puntos comunes cumplen las dos ecuaciones a la vez.', 'Es un sistema.'],
        [`Conviene reemplazar ${m(x2)}, no ${y}.`, `De ${m(`${y} = ${x2} − 1`)} sale ${m(`${x2} = ${y} + 1`)}. Así queda una ecuación de segundo grado en ${y}.`],
        [`Con cada ${y} hay que volver a la parábola.`, `Si ${m(x2)} da positivo, son dos puntos; si da 0, uno; si da negativo, ninguno.`],
        ['Puede haber de 0 a 4 puntos comunes.', 'Depende de la altura de la parábola.']
      ],
      fig: () => ejes({ ex: [-4, 4, 1], ey: [-4, 4, 1], igual: 1, curvas: [[aro(0, 0, Math.sqrt(13)), ''], [u => u * u - 1]], puntos: [[2, 3, '(2; 3)', 9, 2], [-2, 3, '(−2; 3)', -9, 2]], nx: 'x', rot: 'Una circunferencia con centro en el origen y una parábola que la corta en los puntos (−2; 3) y (2; 3)' }),
      ejemplo: {
        t: `Puntos comunes de ${x2} + ${y2} = 13 e ${y} = ${x2} − 1`,
        pasos: [
          [`${x2} = ${y} + 1`, `De la parábola, despejamos ${m(x2)}.`],
          [`${y} + 1 + ${y2} = 13`, 'Reemplazamos en la circunferencia.'],
          [`${y2} + ${y} − 12 = 0`, 'Pasamos todo a un miembro.'],
          [`${y} = 3 o ${y} = −4`, 'Suman −1 y multiplicados dan −12.'],
          [`${x2} = 4 o ${x2} = −3`, `Volvemos a ${m(`${x2} = ${y} + 1`)}. El −4 se descarta: ningún cuadrado es negativo.`],
          ['(2; 3) y (−2; 3)', 'Dos puntos.']
        ]
      },
      cuidado: `Los valores de ${y} son alturas, no puntos. Cada altura puede dar dos puntos, uno o ninguno.`,
      videos: [['parabola-que-sube', 'De ninguno a cuatro']],
      ej: [
        {
          tipo: 'num', ini: [4, 3], rnd: () => { let p, c; do { p = azar(1, 5); c = azar(1, 9); } while ((c === 1 && p === 3) || (c === 2 && p === 1) || (c === 13) || (c === 0)); return [p, c]; },
          make: (p, c) => ({
            q: `En ${m(`${x2} + ${y2} = ${p * p + p + c}`)} se reemplaza ${m(x2)} por ${m(`${y} + ${c}`)}. ¿Qué dos valores de ${y} salen?`, r: [-p - 1, p], rot: ['Menor', 'Mayor'],
            pistas: [`Queda ${m(`${y2} + ${y} + ${c} = ${p * p + p + c}`)}.`, `Pasá todo a un miembro: ${m(`${y2} + ${y} − ${p * (p + 1)} = 0`)}.`],
            err: [[[-p, p + 1], `Están cambiados los signos: los dos tienen que sumar −1.`]],
            por: `Suman −1 y multiplicados dan ${n(-p * (p + 1))}: son ${n(-p - 1)} y ${p}.`
          })
        },
        {
          tipo: 'op', ini: [6, -2, 5], rnd: () => { const k = azar(0, 2), c = azar(3, 9); return [c, [azar(-c + 1, 4) || 1, -c, -c - azar(1, 5)][k], 0]; },
          make: (c, v) => { const ok = v + c < 0 ? 0 : v + c ? 2 : 1; return {
            q: `La parábola es ${m(`${y} = ${x2} − ${c}`)} y una altura posible es ${m(`${y} = ${n(v)}`)}. ¿Cuántos puntos da esa altura?`, ok, ops: ['Ninguno', 'Uno', 'Dos'],
            pistas: [`Calculá ${m(x2)} con esa altura.`, `${m(`${x2} = ${n(v)} + ${c} = ${n(v + c)}`)}.`],
            err: [[0, `${m(`${x2} = ${n(v + c)}`)} sí tiene solución.`], [1, v + c < 0 ? `${m(`${x2} = ${n(v + c)}`)}: ningún cuadrado es negativo.` : `Hay dos números con cuadrado ${n(v + c)}, uno positivo y otro negativo.`], [2, v + c ? `${m(`${x2} = ${n(v + c)}`)}: ningún cuadrado es negativo.` : `Solo el 0 tiene cuadrado 0.`]].filter(z => z[0] !== ok),
            por: `${m(`${x2} = ${n(v + c)}`)} tiene ${['cero soluciones', 'una solución', 'dos soluciones'][ok]}.`
          }; }
        },
        {
          tipo: 'num', ini: [2, 7], rnd: () => { const [a, c] = elegir([2, 1], [3, 5], [2, 2], [3, 7], [3, 4], [2, 3], [4, 11], [4, 13], [4, 10]); return [a, c]; },
          make: (a, c) => { const h = a * a - c, r2 = a * a + h * h; return {
            q: `Un punto común de ${m(`${x2} + ${y2} = ${r2}`)} e ${m(`${y} = ${x2} − ${c}`)} tiene altura ${n(h)}. ¿Cuál es su ${x} positiva?`, r: a,
            pistas: ['Usá la parábola con esa altura.', `${m(`${x2} = ${n(h)} + ${c}`)}.`],
            err: [[a * a, `Ese es ${m(x2)}. Ahora buscá ${x}.`]],
            por: `${m(`${x2} = ${a * a}`)}, así que ${m(`${x} = ${a}`)}. El otro punto está en ${n(-a)}.`
          }; }
        },
        {
          tipo: 'op', ini: [3, 5], rnd: () => { const r = azar(3, 9); return [r, elegir(r + azar(1, 4), r)]; },
          make: (r, c) => { const ok = c > r ? 1 : 2; return {
            q: `La circunferencia es ${m(`${x2} + ${y2} = ${r * r}`)} y la parábola, ${m(`${y} = ${x2} + ${c}`)}. ¿Cuántos puntos comunes tienen?`, ok, ops: ['Dos', 'Ninguno', 'Uno'],
            pistas: [`¿Cuál es el punto más alto de la circunferencia? ¿Y el más bajo de la parábola?`, `La circunferencia llega hasta la altura ${r}. La parábola empieza en ${c}.`],
            err: [[0, `La parábola no baja de ${c} y la circunferencia no sube de ${r}.`], [ok === 1 ? 2 : 1, ok === 1 ? `Las alturas no coinciden: ${r} es menor que ${c}.` : `Las dos llegan a (0; ${r}).`]],
            por: ok === 1 ? `La parábola queda toda arriba de la circunferencia.` : `Se tocan solo en (0; ${r}).`
          }; }
        },
        {
          tipo: 'txt', q: `Para encontrar los puntos comunes de ${m(`${x2} + ${y2} = 30`)} e ${m(`${y} = ${x2}`)}, alguien reemplaza ${y} por ${m(x2)} y otra persona, ${m(x2)} por ${y}. ¿Qué ecuación le queda a cada una? ¿Cuál preferís?`,
          modelo: 'A la primera le queda x² + x⁴ = 30, de grado 4. A la segunda, y + y² = 30, de grado 2, que se resuelve con la fórmula. Da y = 5 o y = −6. Con 5, x² = 5 da dos puntos. Con −6 no hay ninguno.',
          mirar: ['Escribe las dos ecuaciones.', 'Elige la de segundo grado y dice por qué.']
        }
      ]
    }
  ],

  diag: [
    { t: 'circ', q: `¿Qué centro tiene ${M(canon(-3, 7, 9))}?`, ok: 1, ops: [M(par(3, -7)), M(par(-3, 7)), M(par(3, 7))], err: { 0: 'Los signos van al revés: es donde cada paréntesis da 0.', 2: `${M(`${x} + 3`)} da 0 en −3.` } },
    { t: 'circ', q: `¿Qué le falta a ${M(`${x2} − 12${x}`)} para ser el cuadrado de un binomio?`, ok: 2, ops: ['12', '6', '36'], err: { 0: 'Lo que falta es el cuadrado de la mitad de 12.', 1: 'Esa es la mitad. Ahora hay que elevarla al cuadrado.' } },
    { t: 'recta', q: 'La distancia del centro a la recta es 5 y el radio es 7. ¿Cuántos puntos comunes hay?', ok: 0, ops: ['Dos', 'Uno', 'Ninguno'], err: { 1: 'Uno sería si fueran iguales.', 2: 'Ninguno sería si la distancia fuera mayor que el radio.' } },
    { t: 'recta', q: '¿Cómo es la tangente con respecto al radio que llega al punto de contacto?', ok: 1, ops: ['Paralela', 'Perpendicular', 'Depende del punto'], err: { 0: 'El radio llega a la recta por el camino más corto.', 2: 'En todos los puntos pasa lo mismo.' } },
    { t: 'faros', q: '¿Qué queda al restar las ecuaciones de dos circunferencias de distinto centro?', ok: 2, ops: ['Otra circunferencia', 'Un punto', 'Una recta'], err: { 0: 'Los cuadrados se cancelan.', 1: 'Queda una ecuación de primer grado con dos letras: una recta.' } },
    { t: 'faros', q: 'Buscás el punto común de tres circunferencias. Con las restas salió uno. ¿Ya está?', ok: 1, ops: ['Sí', 'No, hay que controlarlo en una ecuación', 'No, falta otra resta'], err: { 0: 'Las rectas existen aunque las circunferencias no se toquen.', 2: 'La tercera resta sale de las otras dos: no agrega nada.' } },
    { t: 'foco', q: `¿Dónde está el foco de ${M(`${y} = ${f(1, 8)}${pot(`(${x} − 1)`, 2)}`)}?`, ok: 0, ops: [`En ${M(par(1, 2))}`, `En ${M(par(1, 8))}`, `En ${M(par(1, 0))}`], err: { 1: `La altura del foco es ${M(f(1, '4<i>a</i>'))}: la cuarta parte de 8.`, 2: 'Ese es el vértice.' } },
    { t: 'foco', q: `¿Cómo es la parábola ${M(`${x} = ${y2}`)}?`, ok: 2, ops: ['Se abre hacia arriba', 'Se abre hacia abajo', 'Está acostada y se abre a la derecha'], err: { 0: `Eso es ${M(`${y} = ${x2}`)}. Acá están intercambiadas.`, 1: `${x} no puede ser negativo, pero ${y} puede ser cualquiera.` } },
    { t: 'tangente', q: 'Al igualar una recta no vertical y una parábola quedó discriminante 0. ¿Qué pasa?', ok: 1, ops: ['No se tocan', 'La recta es tangente', 'Se cortan en dos puntos'], err: { 0: 'Eso es con discriminante negativo.', 2: 'Eso es con discriminante positivo.' } },
    { t: 'tangente', q: `¿Para qué valores de ${x} se cortan ${M(`${y} = ${x2}`)} y ${M(`${y} = 5${x}`)}?`, ok: 0, ops: ['0 y 5', 'Solo 5', 'Solo 0'], err: { 1: `Al dividir por ${x} se pierde el 0.`, 2: `${M(`${x2} − 5${x}`)} tiene dos raíces.` } },
    { t: 'mixta', q: `¿Cuántos puntos comunes puede tener una circunferencia con una parábola?`, ok: 2, ops: ['Dos como mucho', 'Siempre cuatro', 'De ninguno a cuatro'], err: { 0: 'Eso vale para una recta y una circunferencia. Una parábola puede entrar y salir dos veces.', 1: 'Si la parábola está lejos, no se tocan.' } },
    { t: 'mixta', q: `Al buscar los puntos comunes quedó ${m(`${x2} = −5`)}. ¿Qué quiere decir?`, ok: 1, ops: [`Que ${x} es −5`, 'Que con esa altura no hay ningún punto', 'Que hay dos puntos'], err: { 0: `El cuadrado de −5 es 25. Ningún real tiene cuadrado −5.`, 2: 'Habría dos puntos si el cuadrado fuera positivo.' } }
  ],

  examen: [
    {
      temas: ['circ'], q: [`Encontrá qué puntos cumplen cada ecuación.`, [M(`${des(-4, 12, 4)} = 0`), M(`${des(2, -2, 2)} = 0`)]],
      res: [`<b>a)</b> ${M(canon(2, -6, 36))}: circunferencia de centro ${M(par(2, -6))} y radio 6.`, `<b>b)</b> ${M(canon(-1, 1, 0))}: solo el punto ${M(par(-1, 1))}.`],
      si: 'Completa los dos cuadrados y mira el número de la derecha.', no: 'Dar 4 como radio porque es el número suelto.'
    },
    {
      temas: ['recta'], q: [`La circunferencia tiene centro ${M(par(3, -1))} y radio 10. La recta es ${M(`3${x} + 4${y} = 35`)}.`, ['¿Cuántos puntos comunes tienen?', 'Si se cortan, ¿cuánto mide la cuerda?']],
      res: [`<b>a)</b> ${M(`${f('|9 − 4 − 35|', 5)} = 6`)}. Es menor que 10: dos puntos.`, `<b>b)</b> ${M(`2${raiz('100 − 36')} = 16`)}.`],
      si: 'Compara la distancia con el radio y usa Pitágoras.', no: 'Dar 8, que es la mitad de la cuerda.'
    },
    {
      temas: ['faros'], q: [`Una boya está a 5 km de ${M(par(0, 0))}, a ${M(raiz(65))} km de ${M(par(10, 0))} y a 5 km de ${M(par(-1, 1))}. ¿Dónde está?`],
      res: [`${M(`${x2} + ${y2} = 25`)}, ${M(`${pot(`(${x} − 10)`, 2)} + ${y2} = 65`)} y ${M(`${pot(`(${x} + 1)`, 2)} + ${pot(`(${y} − 1)`, 2)} = 25`)}.`, `Segunda menos primera: ${M(`−20${x} + 100 = 40`)}, así que ${M(`${x} = 3`)}.`, `Tercera menos primera: ${M(`2${x} − 2${y} + 2 = 0`)}. Con ${M(`${x} = 3`)}, ${M(`${y} = 4`)}.`, `Está en ${M(par(3, 4))}. Control: ${M('9 + 16 = 25')}.`],
      si: 'Resta, encuentra el cruce de las rectas y controla.', no: 'Dejar dos lugares posibles sin usar la tercera distancia.'
    },
    {
      temas: ['foco'], q: [`Estudiá la parábola ${M(`${y} = −${f(1, 16)}${pot(`(${x} − 2)`, 2)} + 5`)}.`, ['Encontrá vértice, foco y directriz.', `Escribí la que tiene el mismo vértice, pero acostada, con el foco en ${M(par(6, 5))}.`]],
      res: [`<b>a)</b> Vértice ${M(par(2, 5))}. ${M(`${f(1, '4<i>a</i>')} = −4`)}: foco ${M(par(2, 1))} y directriz ${M(`${y} = 9`)}.`, `<b>b)</b> El foco está 4 a la derecha: ${M(`${x} = ${f(1, 16)}${pot(`(${y} − 5)`, 2)} + 2`)}.`],
      si: 'Usa el signo para ubicar el foco.', no: 'Poner el foco arriba del vértice en a.'
    },
    {
      temas: ['tangente'], q: [`Con la parábola ${M(`${y} = ${x2} − 2${x}`)}:`, [`¿Dónde la corta ${M(`${y} = ${x} + 4`)}?`, 'Encontrá la tangente de pendiente 4.']],
      res: [`<b>a)</b> ${M(`${x2} − 3${x} − 4 = 0`)}: en ${M(par(4, 8))} y ${M(par(-1, 3))}.`, `<b>b)</b> ${M(`${x2} − 6${x} − ${N} = 0`)}, con ${M(`36 + 4${N} = 0`)}: ${M(`${y} = 4${x} − 9`)}. Toca en ${M(par(3, 3))}. También con la derivada: ${M(`2${x} − 2 = 4`)}.`],
      si: 'Iguala, pasa a un miembro y usa el discriminante o la derivada.', no: 'Reemplazar cualquier punto sin pedir que sea tangente.'
    },
    {
      temas: ['circ', 'recta'], q: [`Escribí la circunferencia de centro ${M(par(4, 1))} que es tangente a ${M(`5${x} − 12${y} = −31`)}.`],
      res: [`El radio es la distancia del centro a la recta: ${M(`${f('|20 − 12 + 31|', 13)} = ${f(39, 13)} = 3`)}.`, M(canon(4, 1, 9)) + '.'],
      si: 'Usa que en la tangente la distancia es igual al radio.', no: 'Escribir 3 a la derecha, sin elevar al cuadrado.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[8].resumen = {
  circ: [
    ['Leer centro y radio', 'El centro es donde los paréntesis dan 0. A la derecha está el radio al cuadrado.', '{(x + 2)^2 + (y − 5)^2 = 16}<br>Centro (−2; 5) y radio 4.', '{(x − a)^2 + (y − b)^2 = r^2}<br>Centro (a; b) y radio {r}.', ''],
    ['Si está desarrollada', 'Completá los dos cuadrados: sumá de los dos lados el cuadrado de la mitad.', '{x^2 + 4x} pide 4. {y^2 − 10y} pide 25.', '', 'A la derecha tiene que quedar un número positivo. Con 0 es un punto; con uno negativo, ninguno.']
  ],
  recta: [
    ['Cuántos puntos comunes', 'Compará la distancia del centro a la recta con el radio.', 'Con radio 10: a distancia 6 hay dos puntos; a 10, uno; a 12, ninguno.', '{d < r}: dos.<br>{d = r}: tangente.<br>{d > r}: ninguno.', 'La tangente es perpendicular al radio.'],
    ['La cuerda', 'Media cuerda, la distancia y el radio forman un triángulo rectángulo.', 'Radio 10 y distancia 6: {2 · √(100 − 36) = 16}.', 'Cuerda: {2√(r^2 − d^2)}.', '']
  ],
  faros: [
    ['Restar ecuaciones', 'Cada distancia es una circunferencia. Al restar dos, los cuadrados se cancelan y queda una recta.', 'Dos restas dan {x = 6} e {y = 8}: el punto es (6; 8).', '', 'Ahora hay que controlar en una de las ecuaciones.']
  ],
  foco: [
    ['El foco se mueve con la parábola', 'Encontrá el vértice. El foco está hacia donde se abre y la directriz, a la misma distancia del otro lado.', '{y = [1/12](x + 6)^2 + 1}: vértice (−6; 1), foco (−6; 4), directriz {y = −2}.', 'En {y = a(x − h)^2 + k}, del vértice al foco hay {[1/4a]}.', 'Si {a} es negativo, el foco queda abajo.'],
    ['Acostada', 'Con las letras intercambiadas, el foco queda a un costado del vértice.', '{x = [1/8]y^2}: foco (2; 0) y directriz {x = −2}.', '', '']
  ],
  tangente: [
    ['Tocar una sola vez', 'Igualá la recta y la parábola. Si la ecuación tiene una sola solución, la recta es tangente.', '{x^2 − 8x − 4n = 0} tiene una sola si {64 + 16n = 0}: {n = −4}.', 'Discriminante 0: {b^2 − 4ac = 0}.', 'Una recta vertical corta en un punto y no es tangente.']
  ],
  mixta: [
    ['Parábola y circunferencia', 'Se despeja el cuadrado de la parábola y se reemplaza en la circunferencia. Con cada altura se vuelve a la parábola.', '{x^2 + y^2 = 13} e {y = x^2 − 1}: queda {y^2 + y − 12 = 0}.<br>Alturas 3 y −4. Con 3 salen (2; 3) y (−2; 3); con −4, ninguno.', '', 'Puede haber de 0 a 4 puntos comunes.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[8].figs = { circ: 0, recta: 1, faros: 0, foco: 0, tangente: 0, mixta: 0 };
