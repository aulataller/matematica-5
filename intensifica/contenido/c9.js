// Capítulo 9. Elipse e hipérbola
CAPS[9] = (() => {
const f = fr, y = '<i>y</i>', M = m, x2 = pot(x, 2), y2 = pot(y, 2), F1 = '<i>F</i><sub>1</sub>', F2 = '<i>F</i><sub>2</sub>';
const TER = [[15, 9, 12], [15, 12, 9], [20, 12, 16], [20, 16, 12], [25, 7, 24], [25, 24, 7], [25, 15, 20], [25, 20, 15], [30, 18, 24], [10, 6, 8]];   // a, c, b
const eli = (h, k, a, b) => Array.from({ length: 73 }, (_, i) => [h + a * Math.cos(i * Math.PI / 36), k + b * Math.sin(i * Math.PI / 36)]);
const con = (l, k) => k ? pot(`(${l}${mas(-k)})`, 2) : pot(l, 2);
const E = (p1, p2, s = '+') => `${f(x2, p1)} ${s} ${f(y2, p2)} = 1`;
const cz = (k, l) => (k === 1 ? '' : k) + l;
return {
  num: 9, titulo: 'Elipse e hipérbola: focos, ecuaciones y cónicas', corto: 'elipse e hipérbola', neg: true,
  mapa: [['hilo'], ['ecuacion', 'focos'], ['hiperbola'], ['conicas']],
  fuera: 'Quedan fuera las deducciones de las ecuaciones con raíces (secciones 1.1 y 3, páginas 137, 138, 142 y 143) y la hipérbola <span class="m"><i>xy</i> = <i>k</i></span> con los ejes girados (sección 3.1, páginas 144 y 145): si entran, estudialas del libro.',
  previo: 'Este capítulo usa <a href="#8/circ">completar cuadrados</a> (capítulo 8), Pitágoras y las asíntotas (capítulo 5).',
  pregunta: '¿dónde tienen que pararse dos personas en una sala de techo curvo para oírse en voz muy baja?',

  temas: [
    {
      id: 'hilo', t: 'La elipse', sec: 'Sección 1', pag: '136 a 138', antes: [],
      meta: 'Reconocer una elipse por la suma de distancias y relacionar sus semiejes con los focos.',
      esencial: [
        ['En todos los puntos de una elipse, las distancias a los dos focos suman lo mismo.', 'Es el largo del hilo.'],
        ['Esa suma es el eje mayor.', `La suma es ${M('2<i>a</i>')}, y la distancia entre los focos, ${M('2<i>c</i>')}.`],
        ['Medio hilo, el semieje menor y la distancia del centro a un foco forman un triángulo rectángulo.', M('<i>a</i><sup>2</sup> = <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup>')],
        ['La excentricidad mide cuánto se achata.', `Es ${M(f('<i>c</i>', '<i>a</i>'))}. Cerca de 0, casi una circunferencia. Cerca de 1, muy achatada.`]
      ],
      fig: () => ejes({ ex: [-16, 16, 4], ey: [-13, 13, 4], igual: 1, sinEjes: 1, sinCua: 1, curvas: [[eli(0, 0, 15, 12)]], rectas: [[-9, 0, 0, 12, 'g'], [9, 0, 0, 12, 'g'], [0, 0, 0, 12, 'eje'], [0, 0, 9, 0, 'eje']], puntos: [[-9, 0, 'foco', 0, 18], [9, 0, 'foco', 0, 18], [0, 12, '', 0, 0]], textos: [[-1.3, 5, '12'], [4.5, -2, '9'], [6.4, 6.4, '15'], [-6.4, 6.4, '15']], rot: 'Elipse con el hilo en la punta del eje menor: dos tramos de 15. La altura mide 12 y del centro a un foco hay 9' }),
      ejemplo: {
        t: 'Dos chinches a 18 cm y 30 cm de hilo entre ellas: ¿qué medidas tiene la elipse?',
        pasos: [
          ['2<i>a</i> = 30, <i>a</i> = 15', 'La suma de distancias es el eje mayor.'],
          ['2<i>c</i> = 18, <i>c</i> = 9', 'Del centro a cada foco.'],
          ['<i>b</i> = √(225 − 81) = 12', 'Pitágoras, con el hilo en la punta del eje menor.'],
          ['30 cm por 24 cm', 'Los ejes enteros.'],
          [`${f(9, 15)} = 0,6`, 'La excentricidad.']
        ]
      },
      cuidado: `En la elipse, <i>a</i> es la hipotenusa: es la más larga de las tres. No hagas ${M('<i>a</i><sup>2</sup> + <i>c</i><sup>2</sup>')}.`,
      videos: [['elipse-con-hilo', 'Un hilo y dos chinches']],
      ej: [
        {
          tipo: 'num', ini: [10, 6, 8], rnd: () => elegir(...TER.slice(0, 9)),
          make: (a, c, b) => ({
            q: `Las chinches están a ${2 * c} cm y entre ellas quedan ${2 * a} cm de hilo. ¿Cuánto mide el semieje menor?`, r: b, u: 'cm',
            pistas: ['Dibujá el hilo cuando el lápiz está en la punta del eje menor.', `Cada tramo mide ${a} cm y del centro a la chinche hay ${c} cm.`],
            err: [[2 * b, 'Ese es el eje menor entero. El semieje es la mitad.'], [a - c, 'No se restan los lados: es Pitágoras.'], [a, 'Ese es el semieje mayor.']].filter(z => z[0] !== b),
            por: M(`${raiz(`${a * a} − ${c * c}`)} = ${b}`) + ' cm.'
          })
        },
        {
          tipo: 'num', ini: [25, 7, 24], rnd: () => elegir(...TER.filter(z => z[2] !== 24 && z[0] !== 10)),
          make: (a, c, b) => ({
            q: `Un cantero elíptico mide ${2 * a} m de largo y ${2 * b} m de ancho. ¿A qué distancia una de otra van las estacas?`, r: 2 * c, u: 'm',
            pistas: [`Los semiejes son ${a} y ${b}. ¿Cuál es la hipotenusa?`, `${M(`<i>c</i><sup>2</sup> = ${a * a} − ${b * b}`)}.`],
            err: [[c, 'Eso es del centro a una estaca. Ahora hay que duplicar.']],
            por: `${M(`<i>c</i> = ${raiz(a * a - b * b)} = ${c}`)}. Entre las estacas hay ${2 * c} m.`
          })
        },
        {
          tipo: 'num', ini: [20, 7], rnd: () => { const a = azar(10, 30); return [2 * a, azar(3, 2 * a - 3)]; },
          make: (s, d) => ({
            q: `En una elipse el eje mayor mide ${s} cm. Un punto de la curva está a ${d} cm de un foco. ¿A qué distancia está del otro?`, r: s - d, u: 'cm',
            pistas: ['¿Qué número es igual en todos los puntos de la elipse?', `Las dos distancias suman ${s}.`],
            err: [[d, 'Solo pasa en las puntas del eje menor.'], [s, 'Esa es la suma de las dos.']].filter(z => z[0] !== s - d),
            por: `${M(`${s} − ${d} = ${s - d}`)} cm.`
          })
        },
        {
          tipo: 'num', ini: [20, 12, 16], rnd: () => elegir(...TER),
          make: (a, c, b) => ({
            q: `Una elipse tiene semiejes ${a} y ${b}. ¿Cuál es su excentricidad?`, r: F(c, a),
            pistas: ['Hace falta la distancia del centro a un foco.', `${M(`<i>c</i> = ${raiz(`${a * a} − ${b * b}`)}`)}. Después dividí.`],
            err: [[F(b, a), 'Ese es el cociente de los semiejes. La excentricidad usa la distancia al foco.'], [F(a, c), 'Diste vuelta la fracción: nunca pasa de 1.']],
            por: `${M(`<i>c</i> = ${c}`)}. ${M(`${f(c, a)} = ${n(red(c / a, 4))}`)}.`
          })
        },
        {
          tipo: 'op', ini: [15, 90, 55], rnd: () => { const l = [azar(2, 20), azar(40, 65), azar(85, 98)], i = azar(0, 2); return [l[i], l[(i + 1) % 3], l[(i + 2) % 3]]; },
          make: (...l) => { const ok = l.indexOf(Math.max(...l)), g = v => n(v / 100); return {
            q: 'Estas son las excentricidades de tres elipses. ¿Cuál es la más achatada?', ok, ops: l.map(g),
            pistas: ['¿Qué excentricidad tiene una circunferencia?', 'Cuanto más cerca de 1, más lejos están los focos del centro.'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, l[i] < 30 ? 'Esa es casi una circunferencia.' : 'Hay una más cercana a 1.']),
            por: `${g(Math.max(...l))} es la más cercana a 1.`
          }; }
        },
        {
          tipo: 'txt', q: 'Con el mismo hilo se acercan las chinches. ¿Qué medida de la elipse cambia y cuál no? ¿Qué queda si se juntan?',
          modelo: 'El largo no cambia, porque es el del hilo. El ancho crece: con las chinches más cerca, un cateto se achica y el otro crece. Si se juntan, queda una circunferencia, de radio igual a la mitad del hilo.',
          mirar: ['Dice que el eje mayor no cambia.', 'Explica el ancho con el triángulo.']
        }
      ]
    },
    {
      id: 'ecuacion', t: 'Ecuación de la elipse', sec: 'Sección 1.1', pag: '137 y 138', antes: ['hilo'],
      meta: 'Leer en la ecuación los semiejes, los focos y el centro, y escribirla a partir de esos datos.',
      esencial: [
        [`Con centro en el origen: ${M(E(pot(A, 2), pot(B, 2)))}.`, 'Abajo están los cuadrados de los semiejes.'],
        ['Los focos están en el eje del denominador mayor.', `Con ${M('<i>c</i><sup>2</sup>')} igual al denominador mayor menos el menor.`],
        ['A la derecha tiene que quedar 1.', 'Si hay otro número, dividí todo por él.'],
        [`Si el centro está en ${M(par('<i>h</i>', '<i>k</i>'))}, va ${M(`${x} − <i>h</i>`)} en lugar de ${x} y ${M(`${y} − <i>k</i>`)} en lugar de ${y}.`, 'Como con la circunferencia.']
      ],
      fig: () => ejes({ ex: [-6, 6, 1], ey: [-6, 6, 1], igual: 1, curvas: [[eli(0, 0, 3, 5)]], puntos: [[0, 4, '(0; 4)', 9, 4], [0, -4, '(0; −4)', 9, 4], [3, 0, '(3; 0)', 9, -7], [0, 5, '(0; 5)', 9, -6]], rot: 'Elipse alta, con vértices (3; 0) y (0; 5) y focos (0; 4) y (0; −4)' }),
      ejemplo: {
        t: `Semiejes y focos de 25${x2} + 9${y2} = 225`,
        pasos: [
          [E(9, 25), 'Dividimos por 225.'],
          ['semiejes 3 y 5', `3 sobre el eje ${x} y 5 sobre el eje ${y}.`],
          [`focos en el eje ${y}`, 'El denominador mayor es el de y.'.replace('de y', `de ${y}`)],
          ['25 − 9 = 16', 'El mayor menos el menor.'],
          [`${par(0, 4)} y ${par(0, -4)}`, `Porque ${M(`${raiz(16)} = 4`)}.`]
        ]
      },
      cuidado: 'Los denominadores son los cuadrados de los semiejes. Con 25 abajo, el semieje mide 5.',
      videos: [['leer-la-elipse', 'Leer la ecuación de la elipse']],
      ej: [
        {
          tipo: 'num', ini: [8, 3], rnd: () => { let a, b; do { a = azar(2, 12); b = azar(2, 12); } while (a === b || a === 5 && b === 4); return [a, b]; },
          make: (a, b) => ({
            q: `¿Cuánto miden los semiejes de ${M(E(a * a, b * b))}?`, r: [a, b], rot: [`Sobre ${x}`, `Sobre ${y}`],
            pistas: ['¿Qué número está abajo de cada letra?', 'Son los cuadrados de los semiejes.'],
            err: [[[a * a, b * b], 'Ahora sacá la raíz.'], [[b, a], 'Están al revés.'], [[2 * a, 2 * b], 'Esos son los ejes enteros.']],
            por: `${M(`${raiz(a * a)} = ${a}`)} y ${M(`${raiz(b * b)} = ${b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 10, 8, 1], rnd: () => { const [a, c, b] = elegir(...TER); return Math.random() < .5 ? [a, b, c, 0] : [b, a, c, 1]; },
          make: (a, b, c, v) => ({
            q: `Uno de los focos de ${M(E(a * a, b * b))} tiene coordenadas positivas o 0. ¿Cuál es?`, r: v ? [0, c] : [c, 0], rot: ['Primera', 'Segunda'],
            pistas: ['¿Cuál es el denominador mayor? En ese eje están los focos.', `${M(`<i>c</i><sup>2</sup> = ${Math.max(a, b) ** 2} − ${Math.min(a, b) ** 2}`)}.`],
            err: [[v ? [c, 0] : [0, c], 'La distancia está bien, pero va en el otro eje: el del denominador mayor.'], [v ? [0, b] : [a, 0], 'Ese es un vértice, no el foco.']],
            por: `${M(`${raiz(c * c)} = ${c}`)}, sobre el eje ${v ? y : x}: ${M(v ? par(0, c) : par(c, 0))}.`
          })
        },
        {
          tipo: 'num', ini: [15, 9, 12], rnd: () => elegir(...TER.slice(1)),
          make: (a, c, b) => ({
            q: `Una elipse con centro en el origen tiene un foco en ${M(par(c, 0))} y un vértice en ${M(par(a, 0))}. Completá los denominadores de su ecuación.`, r: [a * a, b * b], rot: [`Abajo de ${M(x2)}`, `Abajo de ${M(y2)}`],
            pistas: [`${M(`<i>a</i> = ${a}`)} y ${M(`<i>c</i> = ${c}`)}. Falta <i>b</i>.`, `${M(`<i>b</i><sup>2</sup> = ${a * a} − ${c * c}`)}.`],
            err: [[[a * a, c * c], `Ese es el cuadrado de <i>c</i>. Va el de <i>b</i>.`], [[a, b], 'Van los cuadrados de los semiejes.'], [[a * a, a * a + c * c], 'En la elipse, <i>a</i> es la hipotenusa: se resta.']],
            por: M(E(a * a, b * b)) + '.'
          })
        },
        {
          tipo: 'num', ini: [1, 4, 6], rnd: () => { let p1, q1, k; do { p1 = azar(1, 6); q1 = azar(1, 6); k = azar(1, 4); } while (mcd(p1 * p1, q1 * q1) > 1 || (p1 === 3 && q1 === 2) || p1 === q1); return [p1, q1, k]; },
          make: (p1, q1, k) => { const C0 = p1 * p1 * q1 * q1 * k * k; return {
            q: `Llevá ${M(`${cz(p1 * p1, x2)} + ${cz(q1 * q1, y2)} = ${n(C0)}`)} a la forma con 1 a la derecha. ¿Cuánto miden los semiejes?`, r: [q1 * k, p1 * k], rot: [`Sobre ${x}`, `Sobre ${y}`],
            pistas: [`Dividí todo por ${n(C0)}.`, `Queda ${M(E(q1 * q1 * k * k, p1 * p1 * k * k))}.`],
            err: [[[p1 * k, q1 * k], 'Están al revés: mirá qué número quedó abajo de cada letra.'], [[p1, q1], 'Esos salen de los coeficientes. Primero dividí para que quede 1.']].filter(z => z[0][0] !== q1 * k || z[0][1] !== p1 * k),
            por: `${M(E(q1 * q1 * k * k, p1 * p1 * k * k))}: ${q1 * k} y ${p1 * k}.`
          }; }
        },
        {
          tipo: 'num', ini: [-2, 5, 6, 3], rnd: () => { let l; do l = [azar(-6, 6), azar(-6, 6), azar(2, 9), azar(2, 9)]; while (!l[0] || !l[1] || l[2] === l[3] || (l[0] === 3 && l[1] === -1)); return l; },
          make: (h, k, a, b) => ({
            q: `¿Cuál es el punto más alto de ${M(`${f(con(x, h), a * a)} + ${f(con(y, k), b * b)} = 1`)}?`, r: [h, k + b], rot: ['Primera', 'Segunda'],
            pistas: ['¿Dónde está el centro?', `El centro es ${M(par(h, k))}. ¿Cuánto se sube?`],
            err: [[[h, k + a], `Ese es el semieje horizontal. Para subir se usa el que está abajo de ${y}.`], [[-h, -k + b], 'Revisá los signos del centro.'], [[h, k + b * b], 'Ahora sacá la raíz del denominador.']],
            por: `Desde el centro ${M(par(h, k))} se sube ${b}: ${M(par(h, k + b))}.`
          })
        },
        {
          tipo: 'txt', q: `¿Cómo podés saber, sin dibujar, si el punto ${M(par(4, 2))} está dentro de la elipse ${M(E(36, 9))}?`,
          modelo: 'Reemplazo: 16/36 + 4/9 = 8/9. Es menor que 1, así que está adentro. Si diera 1, estaría en la curva, y si diera más de 1, afuera.',
          mirar: ['Reemplaza el punto en el primer miembro.', 'Compara el resultado con 1.']
        }
      ]
    },
    {
      id: 'focos', t: 'Propiedad de los focos de la elipse', sec: 'Sección 2', pag: '139 a 141', antes: ['hilo'],
      meta: 'Usar que lo que sale de un foco se refleja hacia el otro.',
      esencial: [
        ['Lo que sale de un foco y se refleja en la elipse pasa por el otro foco.', 'No importa para qué lado salga.'],
        ['Todos esos caminos miden lo mismo: el eje mayor.', 'Por eso el sonido llega junto.'],
        ['Los segmentos a los dos focos forman ángulos iguales con la tangente.', 'El sonido, la luz o una bola salen con el mismo ángulo con que llegan.'],
        ['La tangente es un doblez.', 'Al doblar por ella, el reflejado de un foco queda alineado con el otro foco y el punto de contacto.']
      ],
      fig: () => { const g = [40, 100, 155, 250].map(v => v * Math.PI / 180).map(v => [15 * Math.cos(v), 9 * Math.sin(v)]); return ejes({ ex: [-16, 16, 4], ey: [-10, 10, 4], igual: 1, sinEjes: 1, sinCua: 1, curvas: [[eli(0, 0, 15, 9)], ...g.map(q => [[[-12, 0], q, [12, 0]], 'g'])], puntos: [[-12, 0, 'F₁', -8, 4], [12, 0, 'F₂', 8, 4]], rot: 'Elipse con cuatro caminos que salen de un foco, tocan la curva una vez y llegan al otro foco' }); },
      ejemplo: {
        t: 'Un billar elíptico tiene semiejes de 75 y 45 cm y un agujero en un foco. ¿Dónde pongo la bola?',
        pasos: [
          ['en el otro foco', 'Desde ahí, cualquier tiro rebota hacia el agujero.'],
          [`${raiz('75² − 45²')} = ${raiz('3.600')} = 60`, 'Distancia del centro a cada foco.'],
          ['a 60 cm del centro', 'Sobre el eje mayor, del lado opuesto al agujero.'],
          ['2 · 75 = 150', 'Con un rebote recorre 150 cm, vaya para donde vaya.']
        ]
      },
      cuidado: 'La propiedad vale para lo que sale de un foco. Desde el centro, o desde otro punto, los rebotes no se juntan en un solo lugar.',
      videos: [['de-foco-a-foco', 'Un susurro que cruza la sala'], ['dobleces-y-elipse', 'Los dobleces del Conejo']],
      ej: [
        {
          tipo: 'num', ini: [25, 15, 20], rnd: () => elegir(...TER.slice(0, 9)),
          make: (a, c, b) => ({
            q: `Una sala elíptica mide ${2 * a} m de largo y ${2 * b} m de ancho. Una persona habla en un foco. ¿Cuántos metros recorre el sonido hasta el otro foco, con un rebote en la pared?`, r: 2 * a, u: 'm',
            pistas: ['¿Depende de la dirección en que sale?', 'Es la suma de las distancias de un punto de la pared a los dos focos.'],
            err: [[2 * c, 'Esa es la distancia directa entre los focos, sin rebote.'], [2 * b, 'Ese es el ancho. La suma de distancias es el eje mayor.']].filter(z => z[0] !== 2 * a),
            por: `La suma es siempre el eje mayor: ${2 * a} m.`
          })
        },
        {
          tipo: 'num', ini: [35], rnd: () => [azar(10, 85)],
          make: g => ({
            q: `${M('P')} está en una elipse. El segmento de ${M('P')} a un foco forma ${g}° con la tangente en ${M('P')}. ¿Qué ángulo forman entre sí los segmentos que van de ${M('P')} a los dos focos?`, r: 180 - 2 * g, u: '°',
            pistas: ['¿Qué ángulo forma el otro segmento con la tangente?', `Los dos ángulos con la tangente miden ${g}°. Los tres juntos forman un ángulo llano.`],
            err: [[2 * g, 'Esa es la suma de los dos ángulos con la tangente. Falta lo del medio.'], [180 - g, `Ahora hay que restar el otro ángulo de ${g}°.`], [g, 'Ese es el ángulo del otro segmento con la tangente.']].filter(z => z[0] !== 180 - 2 * g),
            por: M(`180° − 2 · ${g}° = ${180 - 2 * g}°`) + '.'
          })
        },
        {
          tipo: 'num', ini: [12, 8], rnd: () => { const r = azar(6, 15); return [2 * r, 2 * azar(1, r - 1)]; },
          make: (r, d) => ({
            q: `En un círculo de papel de ${r} cm de radio se marca un punto a ${d} cm del centro. Se dobla muchas veces, llevando el borde sobre el punto. Aparece una elipse. ¿Cuánto valen <i>a</i> y <i>c</i>?`, r: [r / 2, d / 2], rot: ['<i>a</i>', '<i>c</i>'],
            pistas: ['Los focos son el centro del círculo y el punto marcado.', 'La suma de distancias es el radio.'],
            err: [[[r, d], 'Esos son el eje mayor y la distancia entre los focos. Faltan las mitades.'], [[r, d / 2], `El radio es la suma, ${M('2<i>a</i>')}.`]],
            por: `${M(`2<i>a</i> = ${r}`)} y ${M(`2<i>c</i> = ${d}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: k => { const Q = ['una bola sale de un foco y rebota una vez', 'una bola sale del centro y rebota una vez', 'una bola sale de un foco y rebota dos veces'][k], G = ['Lo que sale de un foco llega al otro.', 'La propiedad es de los focos. Desde el centro solo vuelve al centro si sale por uno de los ejes.', 'Con el primer rebote pasa por el otro foco. De ahí sale otra vez, y el segundo rebote la devuelve al primero.'][k]; return {
            q: `En un billar elíptico sin agujero, ${Q}. ¿Qué se puede asegurar, para cualquier dirección?`, ok: k, ops: ['Que pasa por el otro foco y ahí termina el recorrido pedido', 'Nada: depende de la dirección', 'Que vuelve a pasar por el foco de salida'],
            pistas: ['¿Desde dónde sale?', 'Aplicá la propiedad una vez por rebote.'],
            err: [0, 1, 2].filter(i => i !== k).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'txt', q: 'En una sala elíptica, alguien habla en voz baja en un foco. ¿Por qué se oye en el otro foco y no en el medio?',
          modelo: 'El sonido sale para todos lados y rebota en la pared. Todos esos caminos pasan por el otro foco y miden lo mismo, así que llegan juntos. En el medio llega solo una parte, repartida en momentos distintos.',
          mirar: ['Nombra el rebote hacia el otro foco.', 'Dice que los caminos miden lo mismo.']
        }
      ]
    },
    {
      id: 'hiperbola', t: 'La hipérbola', sec: 'Sección 3', pag: '141 a 145', antes: ['ecuacion'],
      meta: 'Reconocer una hipérbola por la diferencia de distancias y encontrar vértices, focos y asíntotas.',
      esencial: [
        ['En todos los puntos de una hipérbola, las distancias a los focos se diferencian en lo mismo.', 'Tiene dos ramas: en cada una queda más cerca un foco.'],
        [`Su ecuación es ${M(E(pot(A, 2), pot(B, 2), '−'))}.`, `La diferencia es ${M('2<i>a</i>')} y los vértices, ${M(par('−<i>a</i>', 0))} y ${M(par(A, 0))}.`],
        ['Acá <i>c</i> es el más grande.', M('<i>c</i><sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>')],
        [`Las asíntotas son ${M(`${y} = ${f(B, A)}${x}`)} e ${M(`${y} = −${f(B, A)}${x}`)}.`, `Son las diagonales de un rectángulo de lados ${M('2<i>a</i>')} y ${M('2<i>b</i>')}. Dibujalo primero.`]
      ],
      fig: () => { const r = Array.from({ length: 61 }, (_, i) => { const v = -24 + i * .8; return [5 * Math.sqrt(1 + v * v / 144), v]; }); return ejes({ ex: [-15, 15, 5], ey: [-24, 24, 8], alto: 230, curvas: [[r], [r.map(([u, v]) => [-u, v])]], rectas: [[-10, -24, 10, 24, 'eje'], [-10, 24, 10, -24, 'eje'], [-5, 12, 5, 12], [-5, -12, 5, -12], [-5, -12, -5, 12], [5, -12, 5, 12]], puntos: [[13, 0, 'foco', 0, -9], [-13, 0, 'foco', 0, -9], [5, 0, '', 0, 0], [-5, 0, '', 0, 0]], rot: 'Hipérbola de vértices −5 y 5 y focos −13 y 13. Las asíntotas son las diagonales de un rectángulo de lados 10 y 24' }); },
      ejemplo: {
        t: 'Focos (−13; 0) y (13; 0), diferencia 10',
        pasos: [
          ['2<i>a</i> = 10, <i>a</i> = 5', 'La diferencia de distancias.'],
          ['<i>c</i> = 13', 'Del centro a un foco.'],
          ['<i>b</i><sup>2</sup> = 169 − 25 = 144', `Ahora se despeja de ${M('<i>c</i><sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>')}.`],
          [E(25, 144, '−'), 'La ecuación.'],
          [`pendientes ${f(12, 5)} y −${f(12, 5)}`, 'Las asíntotas pasan por el centro.']
        ]
      },
      cuidado: `En la elipse se resta para encontrar <i>c</i>. En la hipérbola se suma, porque los focos quedan más lejos que los vértices.`,
      videos: [['diferencia-de-distancias', 'La diferencia también dibuja']],
      ej: [
        {
          tipo: 'num', ini: [12, 5, 13], rnd: () => { const [c, a, b] = elegir([25, 7, 24], [25, 24, 7], [15, 9, 12], [15, 12, 9], [10, 6, 8], [17, 8, 15], [17, 15, 8], [20, 12, 16], [20, 16, 12], [25, 15, 20]); return [a, b, c]; },
          make: (a, b, c) => ({
            q: `Un vértice de ${M(E(a * a, b * b, '−'))} es ${M(par('<i>v</i>', 0))} y un foco, ${M(par('<i>c</i>', 0))}, los dos positivos. ¿Cuánto valen?`, r: [a, c], rot: ['<i>v</i>', '<i>c</i>'],
            pistas: [`¿Qué número va debajo de ${M(x2)}?`, `${M(`<i>c</i><sup>2</sup> = ${a * a} + ${b * b}`)}.`],
            err: [[[a, b], `Ese segundo es <i>b</i>. Falta ${M('<i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>')}.`], [[a * a, c * c], 'Ahora sacá las raíces.'], [[c, a], 'Están al revés: el foco queda más lejos que el vértice.']],
            por: `${M(`<i>v</i> = ${a}`)} y ${M(`<i>c</i> = ${raiz(c * c)} = ${c}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 7], rnd: () => { let a, b; do { a = azar(1, 10); b = azar(1, 10); } while (a === b || (a === 8 && b === 6) || (a === 3 && b === 4)); return [a, b]; },
          make: (a, b) => ({
            q: `¿Qué pendiente tiene la asíntota creciente de ${M(E(a * a, b * b, '−'))}?`, r: F(b, a),
            pistas: ['Dibujá el rectángulo: ¿cuánto se avanza y cuánto se sube desde el centro hasta una esquina?', `Se avanza ${a} y se sube ${b}.`],
            err: [[F(a, b), `Diste vuelta la fracción: sube lo que está debajo de ${M(y2)}.`], [F(b * b, a * a), 'Ahora sacá las raíces de los denominadores.']],
            por: M(f(b, a)) + '.'
          })
        },
        {
          tipo: 'num', ini: [3, 2], rnd: () => { let a, k; do { a = azar(2, 6); k = azar(2, 4); } while (a === 2 && k === 3); return [a, k]; },
          make: (a, k) => ({
            q: `Una hipérbola tiene vértices ${M(par(-a, 0))} y ${M(par(a, 0))} y asíntotas ${M(`${y} = ${k}${x}`)} e ${M(`${y} = −${k}${x}`)}. Completá los denominadores de ${M(`${f(x2, '?')} − ${f(y2, '?')} = 1`)}.`, r: [a * a, a * a * k * k], rot: [`Abajo de ${M(x2)}`, `Abajo de ${M(y2)}`],
            pistas: [`${M(`<i>a</i> = ${a}`)}. ¿Cuánto sube la asíntota al avanzar ${a}?`, `${M(`<i>b</i> = ${k} · ${a}`)}. Abajo va su cuadrado.`],
            err: [[[a * a, k * k], `La pendiente no es <i>b</i>: es ${M(f(B, A))}.`], [[a, a * k], 'Van los cuadrados.']],
            por: M(E(a * a, a * a * k * k, '−')) + '.'
          })
        },
        {
          tipo: 'op', ini: [1, 7, 2], rnd: () => { let a, b; do { a = azar(2, 9); b = azar(2, 9); } while (a === b || a === 3 && b === 4); return [azar(0, 1), a, b]; },
          make: (z, a, b) => { const G = `El término positivo es el de ${z ? y : x}: ahí están los vértices y los focos.`; return {
            q: `¿En qué eje están los focos de ${M(z ? `${f(y2, a * a)} − ${f(x2, b * b)} = 1` : E(a * a, b * b, '−'))}?`, ok: z, ops: [`En el eje ${x}`, `En el eje ${y}`],
            pistas: ['¿Con qué eje se corta la curva?', `Probá con ${M(`${z ? x : y} = 0`)}.`],
            err: [[1 - z, 'En la hipérbola no se mira cuál denominador es mayor, sino cuál término es positivo.']], por: G
          }; }
        },
        {
          tipo: 'num', ini: [18, 10], rnd: () => { const a = azar(1, 5); return [6 * (a === 2 ? 3 : a), 2 * azar(6, 12)]; },
          make: (s, d) => ({
            q: `Dos micrófonos están a ${d} km. Un trueno se oye en uno y ${s} segundos después en el otro. El sonido recorre un kilómetro cada 3 segundos. ¿Cuánto valen <i>a</i> y <i>c</i> en la hipérbola?`, r: [s / 6, d / 2], rot: ['<i>a</i>', '<i>c</i>'],
            pistas: [`¿Cuántos kilómetros más recorrió el sonido en esos ${s} segundos?`, `La diferencia de distancias es ${s / 3} km, y es ${M('2<i>a</i>')}.`],
            err: [[[s / 3, d / 2], 'Esa es la diferencia entera. Falta la mitad.'], [[s / 3, d], 'Faltan las mitades.']],
            por: `${M(`2<i>a</i> = ${s / 3}`)} y ${M(`2<i>c</i> = ${d}`)}.`
          })
        },
        {
          tipo: 'txt', q: '¿En qué se parecen y en qué se diferencian la elipse y la hipérbola? Pensá en las distancias, en la ecuación y en la forma.',
          modelo: 'Las dos usan las distancias a dos focos. En la elipse la suma es fija; en la hipérbola, la diferencia. En la ecuación cambia un signo. La elipse es cerrada; la hipérbola tiene dos ramas que se acercan a dos asíntotas.',
          mirar: ['Compara suma y diferencia.', 'Nombra el signo y las ramas.']
        }
      ]
    },
    {
      id: 'conicas', t: 'Reconocer las cónicas', sec: 'Sección 4', pag: '146 a 148', antes: ['hiperbola'],
      meta: 'Decir qué curva es a partir de su ecuación o del corte de un cono.',
      esencial: [
        ['Circunferencia, elipse, parábola e hipérbola son cortes de un cono con un plano que no pasa por el vértice.', 'El libro admite que son las mismas curvas de las distancias.'],
        ['En el cono decide la inclinación del plano.', 'Menor que la de la generatriz, elipse. Igual, parábola. Mayor, hipérbola.'],
        ['En la ecuación deciden los coeficientes de los cuadrados.', 'Iguales, circunferencia. Distintos y de igual signo, elipse. De signo contrario, hipérbola. Uno solo, parábola.'],
        ['Hay casos especiales: completá los cuadrados y mirá el número que queda.', `${M(`${x2} + ${y2} = −1`)} no tiene puntos.`]
      ],
      fig: () => { const B1 = (i, t1, t2) => T(43 + i * 85, 118, t1, 'f') + T(43 + i * 85, 134, t2), o = i => 43 + i * 85; let s = ''; for (let i = 0; i < 4; i++) s += L(o(i), 12, o(i) - 30, 90) + L(o(i), 12, o(i) + 30, 90) + `<ellipse cx="${o(i)}" cy="90" rx="30" ry="7" class="nada"/>`; s += L(o(0) - 30, 55, o(0) + 30, 55, 'gr') + L(o(1) - 34, 70, o(1) + 32, 40, 'gr') + L(o(2) - 11, 30, o(2) + 15, 98, 'gr') + L(o(3) + 13, 14, o(3) + 13, 100, 'gr'); return svg(340, 142, s + B1(0, 'circunf.', 'horizontal') + B1(1, 'elipse', 'inclinado') + B1(2, 'parábola', 'paralelo') + B1(3, 'hipérbola', 'vertical'), 'Cuatro conos cortados por un plano: horizontal, circunferencia; poco inclinado, elipse; paralelo a una generatriz, parábola; vertical, hipérbola'); },
      ejemplo: {
        t: `¿Qué curva es ${x2} + 4${y2} − 10${x} + 9 = 0?`,
        pasos: [
          ['1 y 4', 'Coeficientes de los cuadrados: distintos y de igual signo. Puede ser una elipse.'],
          [`(${x2} − 10${x} + 25) + 4${y2} = −9 + 25`, 'Completamos.'],
          [`${pot(`(${x} − 5)`, 2)} + 4${y2} = 16`, 'A la derecha queda un número positivo.'],
          [`${f(pot(`(${x} − 5)`, 2), 16)} + ${f(y2, 4)} = 1`, `Elipse de centro ${M(par(5, 0))} y semiejes 4 y 2.`]
        ]
      },
      cuidado: 'Mirar los coeficientes dice qué curva puede ser. Para confirmarlo hay que completar cuadrados.',
      videos: [['cortes-de-un-cono', 'Un cono y un plano']],
      ej: [
        {
          tipo: 'op', ini: [1, 3, 5, 30], rnd: () => { const k = azar(0, 3), a = azar(2, 7); let b; do b = azar(2, 9); while (b === a); return [k, a, b, a * b * azar(1, 3)]; },
          make: (k, a, b, c) => { const Q = [`${a}${x2} + ${a}${y2} = ${c}`, `${a}${x2} + ${b}${y2} = ${c}`, `${a}${x2} − ${b}${y} = ${c}`, `${a}${x2} − ${b}${y2} = ${c}`][k], G = ['Los dos cuadrados tienen el mismo coeficiente.', 'Los coeficientes son distintos y de igual signo.', 'Hay un solo cuadrado.', 'Los cuadrados tienen signo contrario.'][k]; return {
            q: `¿Qué curva es ${M(Q)}?`, ok: k, ops: ['Circunferencia', 'Elipse', 'Parábola', 'Hipérbola'],
            pistas: ['Mirá solo los términos con cuadrado.', '¿Cuántos hay? ¿Qué signo tienen?'],
            err: [0, 1, 2, 3].filter(i => i !== k).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'op', ini: [50, 50], rnd: () => { const g = 5 * azar(7, 15); return [g, elegir(g, 5 * azar(1, g / 5 - 1), 5 * azar(g / 5 + 1, 18))]; },
          make: (g, q1) => { const ok = q1 < g ? 2 : q1 === g ? 0 : 1, G = `El plano está ${['igual de inclinado que', 'más inclinado que', 'menos inclinado que'][ok]} la generatriz.`; return {
            q: `La generatriz de un cono forma ${g}° con el piso. Un plano que no pasa por el vértice lo corta con ${q1}° de inclinación. ¿Qué curva queda?`, ok, ops: ['Parábola', 'Hipérbola', 'Elipse'],
            pistas: ['Compará los dos ángulos.', '¿El plano llega a cortar las dos mitades del cono?'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'op', ini: [3, 5, 0], rnd: () => { let h, c; do { h = azar(1, 6); c = azar(2, 6); } while (false); return [h, c, elegir(0, azar(1, 20), -azar(1, 20))]; },
          make: (h, c, v) => { const ok = v < 0 ? 0 : v ? 1 : 2, G = `Queda ${M(`${con(x, h)} + ${c}${y2} = ${n(v)}`)}: ${['una suma así no puede ser negativa', 'es una elipse', `solo la cumple ${par(h, 0)}`][ok]}.`; const l = h * h - v; return {
            q: `¿Qué puntos cumplen ${M(`${x2} + ${c}${y2} − ${2 * h}${x}${l ? mas(l) : ''} = 0`)}?`, ok, ops: ['Ninguno', 'Los de una elipse', 'Uno solo'],
            pistas: ['Los coeficientes dicen que puede ser una elipse. Ahora hay que confirmarlo.', `Completá el cuadrado con ${x}.`],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'num', ini: [5, 2], rnd: () => { let a, b; do { a = azar(1, 9); b = azar(1, 9); } while (a === 3 && b === 2 || a === b); return [a, b]; },
          make: (a, b) => ({
            q: `Encontrá el punto común de ${M(`${x2} + ${y2} = ${a * a + b * b}`)} y ${M(`${x2} − ${y2} = ${n(a * a - b * b)}`)} que tiene las dos coordenadas positivas.`, r: [a, b], rot: [x, y],
            pistas: ['Sumá las dos ecuaciones.', `${M(`2${x2} = ${2 * a * a}`)}.`],
            err: [[[a * a, b * b], 'Ahora sacá las raíces.'], [[b, a], 'Están al revés.']].filter(z => z[0][0] !== a || z[0][1] !== b),
            por: `${M(`${x2} = ${a * a}`)} y ${M(`${y2} = ${b * b}`)}. Con los signos cambiados hay otros tres puntos.`
          })
        },
        {
          tipo: 'txt', q: `Alguien dice: "${M(`3${x2} + 3${y2} + 12 = 0`)} es una circunferencia, porque los coeficientes son iguales". ¿Tiene razón?`,
          modelo: 'No. Los coeficientes dicen que puede ser una circunferencia. Pero queda x² + y² = −4, y una suma de cuadrados no puede ser negativa. No la cumple ningún punto.',
          mirar: ['Despeja la suma de los cuadrados.', 'Mira el signo del número que queda.']
        }
      ]
    }
  ],

  diag: [
    { t: 'hilo', q: '¿Qué es igual en todos los puntos de una elipse?', ok: 1, ops: ['La distancia al centro', 'La suma de las distancias a los focos', 'La diferencia de las distancias a los focos'], err: { 0: 'Eso es una circunferencia.', 2: 'Eso es una hipérbola.' } },
    { t: 'hilo', q: 'Una elipse tiene semieje mayor 10 y sus focos están a 6 del centro. ¿Cuánto mide el semieje menor?', ok: 0, ops: ['8', '4', M(raiz(136))], err: { 1: 'No se restan los lados: es Pitágoras.', 2: 'El semieje mayor es la hipotenusa: se restan los cuadrados.' } },
    { t: 'ecuacion', q: `¿Cuánto miden los semiejes de ${M(E(49, 4))}?`, ok: 2, ops: ['49 y 4', '14 y 4', '7 y 2'], err: { 0: 'Esos son los cuadrados.', 1: 'Esos son los ejes enteros.' } },
    { t: 'ecuacion', q: `¿Dónde están los focos de ${M(E(5, 30))}?`, ok: 1, ops: [`En el eje ${x}`, `En el eje ${y}`, 'En el centro'], err: { 0: `El denominador mayor es el de ${y}.`, 2: 'Solo pasa en una circunferencia.' } },
    { t: 'focos', q: 'Una bola sale de un foco de un billar elíptico y rebota. ¿Por dónde pasa?', ok: 0, ops: ['Por el otro foco', 'Por el centro', 'Depende de la dirección'], err: { 1: 'Los segmentos a los focos forman ángulos iguales con la tangente: va al otro foco.', 2: 'Para lo que sale de un foco, no depende.' } },
    { t: 'focos', q: 'De un foco al otro con un rebote, ¿cuál es el camino más corto?', ok: 2, ops: ['El que rebota en una punta', 'El que rebota en el medio', 'Todos miden lo mismo'], err: { 0: 'La suma de distancias es la misma en toda la curva.', 1: 'La suma de distancias es la misma en toda la curva.' } },
    { t: 'hiperbola', q: 'En una hipérbola, ¿cuál es la relación correcta?', ok: 1, ops: [M('<i>a</i><sup>2</sup> = <i>b</i><sup>2</sup> + <i>c</i><sup>2</sup>'), M('<i>c</i><sup>2</sup> = <i>a</i><sup>2</sup> + <i>b</i><sup>2</sup>'), M('<i>c</i> = <i>a</i> + <i>b</i>')], err: { 0: 'Esa es la de la elipse. Acá los focos quedan más lejos que los vértices.', 2: 'Se suman los cuadrados.' } },
    { t: 'hiperbola', q: `¿Cuáles son las asíntotas de ${M(E(4, 25, '−'))}?`, ok: 0, ops: [`Las de pendientes ${M(f(5, 2))} y ${M(`−${f(5, 2)}`)}`, `Las de pendientes ${M(f(2, 5))} y ${M(`−${f(2, 5)}`)}`, `Las de pendientes ${M(f(25, 4))} y ${M(`−${f(25, 4)}`)}`], err: { 1: 'Está dada vuelta: se avanza 2 y se sube 5.', 2: 'Ahora sacá las raíces.' } },
    { t: 'conicas', q: `¿Qué curva es ${M(`7${x2} − 2${y2} = 14`)}?`, ok: 2, ops: ['Elipse', 'Parábola', 'Hipérbola'], err: { 0: 'Los cuadrados tienen signo contrario.', 1: 'Hay dos cuadrados, no uno.' } },
    { t: 'conicas', q: 'Un plano corta un cono, paralelo a una generatriz, sin pasar por el vértice. ¿Qué curva queda?', ok: 0, ops: ['Parábola', 'Elipse', 'Circunferencia'], err: { 1: 'Para eso el plano tiene que estar menos inclinado que la generatriz.', 2: 'Para eso el plano tiene que ser perpendicular al eje del cono.' } }
  ],

  examen: [
    {
      temas: ['hilo'], q: ['Una pista elíptica mide 50 m de largo y 30 m de ancho.', ['¿A qué distancia del centro están los focos?', '¿Cuál es su excentricidad?', 'Un punto de la pista está a 12 m de un foco. ¿A cuánto está del otro?']],
      res: [`<b>a)</b> ${M(`${raiz('625 − 225')} = 20`)} m.`, `<b>b)</b> ${M(`${f(20, 25)} = 0,8`)}.`, `<b>c)</b> ${M('50 − 12 = 38')} m.`],
      si: 'Usa los semiejes y resta los cuadrados.', no: 'Usar 50 y 30 como semiejes.'
    },
    {
      temas: ['ecuacion'], q: [`Con ${M(`16${x2} + 7${y2} = 112`)}:`, ['Llevala a la forma con 1.', 'Encontrá los focos.', `Escribí la misma elipse con centro en ${M(par(3, -2))}.`]],
      res: [`<b>a)</b> ${M(E(7, 16))}.`, `<b>b)</b> ${M('16 − 7 = 9')}, en el eje ${y}: ${M(par(0, 3))} y ${M(par(0, -3))}.`, `<b>c)</b> ${M(`${f(pot(`(${x} − 3)`, 2), 7)} + ${f(pot(`(${y} + 2)`, 2), 16)} = 1`)}.`],
      si: 'Ubica los focos en el eje del denominador mayor.', no: `Poner los focos en el eje ${x}.`
    },
    {
      temas: ['focos'], q: ['Una sala elíptica mide 40 m de largo y 24 m de ancho. Dos personas quieren hablarse en voz baja.', ['¿Dónde se paran?', '¿Cuánto recorre el sonido con un rebote?', '¿Y en línea recta?']],
      res: [`<b>a)</b> En los focos: ${M(`${raiz('400 − 144')} = 16`)} m a cada lado del centro, sobre el eje mayor.`, '<b>b)</b> 40 m, en cualquier dirección.', '<b>c)</b> 32 m.'],
      si: 'Calcula el lugar de los focos y usa el eje mayor.', no: 'Ubicarlas en las puntas de la sala.'
    },
    {
      temas: ['hiperbola'], q: [`Con ${M(E(144, 81, '−'))}:`, ['Encontrá vértices y focos.', 'Escribí las asíntotas.', '¿En cuánto se diferencian las distancias de un punto a los focos?']],
      res: [`<b>a)</b> Vértices ${M(par(-12, 0))} y ${M(par(12, 0))}. ${M(`${raiz('144 + 81')} = 15`)}: focos ${M(par(-15, 0))} y ${M(par(15, 0))}.`, `<b>b)</b> ${M(`${y} = ${f(3, 4)}${x}`)} e ${M(`${y} = −${f(3, 4)}${x}`)}.`, '<b>c)</b> En 24.'],
      si: 'Suma los cuadrados para los focos.', no: `Calcular ${M(raiz('144 − 81'))}, como en la elipse.`
    },
    {
      temas: ['conicas'], q: ['Decí qué curva es cada una. Completá cuadrados si hace falta.', [M(`5${x2} + 5${y2} = 45`), M(`${y2} − 8${x} = 0`), M(`${x2} − 4${y2} + 6${x} + 5 = 0`)]],
      res: [`<b>a)</b> Circunferencia de radio 3: ${M(`${x2} + ${y2} = 9`)}.`, '<b>b)</b> Parábola acostada: hay un solo cuadrado.', `<b>c)</b> Hipérbola: ${M(`${pot(`(${x} + 3)`, 2)} − 4${y2} = 4`)}, de centro ${M(par(-3, 0))}.`],
      si: 'Mira los cuadrados y confirma completando.', no: 'Decidir por el número suelto.'
    },
    {
      temas: ['hilo', 'hiperbola'], q: [`Los focos son ${M(par(-6, 0))} y ${M(par(6, 0))}. ¿Qué curva describen los puntos cuyas distancias a los focos…`, ['suman 20?', 'se diferencian en 8?', 'suman 12?']],
      res: [`<b>a)</b> Una elipse con ${M('<i>a</i> = 10')} y ${M(`<i>b</i> = ${raiz('100 − 36')} = 8`)}: ${M(E(100, 64))}.`, `<b>b)</b> Una hipérbola con ${M('<i>a</i> = 4')} y ${M('<i>b</i><sup>2</sup> = 36 − 16 = 20')}: ${M(E(16, 20, '−'))}.`, '<b>c)</b> 12 es justo la distancia entre los focos: es el segmento que los une.'],
      si: 'Distingue suma de diferencia y calcula cada <i>b</i>.', no: 'Usar la misma relación en las dos curvas.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[9].resumen = {
  hilo: [
    ['La elipse', 'Las distancias a los dos focos suman siempre lo mismo: el eje mayor.', 'Focos a 18 cm y 30 cm de hilo: cada punto suma 30.', 'Suma: {2a}. Entre los focos: {2c}.', ''],
    ['El triángulo de los semiejes', 'Con el hilo en la punta del eje menor queda un triángulo rectángulo. El semieje mayor es la hipotenusa.', '{√(15^2 − 9^2) = 12}: el semieje menor.', '{a^2 = b^2 + c^2}', 'La excentricidad es {[c/a]}: cerca de 1, muy achatada.']
  ],
  ecuacion: [
    ['Leer la ecuación', 'Abajo de cada letra está el cuadrado del semieje de ese eje.', '{[x^2/9] + [y^2/25] = 1}: semiejes 3 y 5.', '{[x^2/a^2] + [y^2/b^2] = 1}', 'A la derecha tiene que haber un 1.'],
    ['Dónde están los focos', 'En el eje del denominador mayor. Se restan los denominadores.', '{25 − 9 = 16}: focos (0; 4) y (0; −4).', '{c^2 = a^2 − b^2}, con {a} el semieje mayor.', '']
  ],
  focos: [
    ['De un foco al otro', 'Lo que sale de un foco y rebota en la elipse pasa por el otro foco.', 'En un billar con semiejes 75 y 45, los focos están a 60 del centro. Todo camino con un rebote mide 150.', '', 'Los dos segmentos forman ángulos iguales con la tangente.']
  ],
  hiperbola: [
    ['La hipérbola', 'Las distancias a los dos focos se diferencian siempre en lo mismo. Tiene dos ramas.', 'Focos (−13; 0) y (13; 0), diferencia 10: {[x^2/25] − [y^2/144] = 1}.', '{[x^2/a^2] − [y^2/b^2] = 1}<br>{c^2 = a^2 + b^2}', 'Los focos están en el eje del término positivo.'],
    ['Las asíntotas', 'Son las diagonales de un rectángulo. Dibujalo primero.', 'Con {a = 5} y {b = 12}, las pendientes son {[12/5]} y {−[12/5]}.', 'Pendientes {[b/a]} y {−[b/a]}.', '']
  ],
  conicas: [
    ['Mirar los cuadrados', 'Los coeficientes de {x^2} y de {y^2} dicen qué curva puede ser.', '{x^2 + 4y^2 = 16}: elipse. {x^2 − 4y^2 = 4}: hipérbola. {y^2 − 8x = 0}: parábola.', '', 'Completá y mirá el número que queda: puede no haber puntos.'],
    ['Cortar un cono', 'Compará la inclinación del plano con la de la generatriz.', 'Menor: elipse. Igual: parábola. Mayor: hipérbola.', '', 'Horizontal: circunferencia. El plano no pasa por el vértice.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[9].figs = { hilo: 1, ecuacion: 0, focos: 0, hiperbola: 1, conicas: 1 };
mover(9, 'hiperbola', 'focos', 'Mover los focos');
mover(9, 'conicas', 'semiejes', 'Mover los semiejes');
