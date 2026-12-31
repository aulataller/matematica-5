// Capítulo 11. Estadística de dos variables
CAPS[11] = (() => {
const f = fr, y = '<i>y</i>', M = m, r_ = '<i>r</i>', X4 = [3, 5, 7, 9], Y4 = [10, 9, 5, 4];
const DX = [[-3, -1, 1, 3], [-2, -1, 1, 2], [-2, 0, 0, 2], [-4, -2, 2, 4]], DY = [[-3, -1, 1, 3], [-4, 0, 1, 3], [-3, -2, 1, 4], [-5, 1, 2, 2], [-2, -2, 1, 3]];
const datos = () => { const s = elegir(1, -1); let l; do { const dx = elegir(...DX), a = azar(5, 12), b = azar(8, 20); let dy = elegir(...DY).map(v => v * s); if (Math.random() < .6) { const i = azar(0, 2);[dy[i], dy[i + 1]] = [dy[i + 1], dy[i]]; } l = [a, b, dx, dy]; } while (!l[2].reduce((t, v, i) => t + v * l[3][i], 0)); return l; };
const med = (a, b, dx, dy) => { const S = dx.reduce((t, v, i) => t + v * dy[i], 0), A2 = dx.reduce((t, v) => t + v * v, 0), C2 = dy.reduce((t, v) => t + v * v, 0); return { xs: dx.map(v => a + v), ys: dy.map(v => b + v), S, A2, C2 }; };
const lista = (xs, ys) => xs.map((v, i) => M(par(v, ys[i]))).join(', ').replace(/, (?=[^,]*$)/, ' y ');
const casos = [
  ['Las noches con más frío se venden más estufas y hay más cortes de luz.', 0, ['El frío hace crecer las dos cosas', 'Las estufas vendidas ese día cortan la luz', 'Los cortes de luz enfrían la noche'], 'El frío hace que se compren estufas y también que se use más electricidad.'],
  ['Los barrios con más médicos tienen más enfermos registrados.', 2, ['Los médicos enferman a la gente', 'Es seguro que es casualidad', 'Donde hay más habitantes hay más médicos y más enfermos'], 'La cantidad de habitantes hace crecer las dos.'],
  ['Las personas con más canas tienen más nietos.', 1, ['Las canas atraen nietos', 'La edad hace crecer las dos cosas', 'Los nietos son la única causa de las canas'], 'Con la edad aparecen las canas y también los nietos.'],
  ['En las casas con más ventiladores encendidos hace más calor.', 1, ['Los ventiladores calientan la casa', 'Se encienden porque hace calor', 'No hay relación posible'], 'La segunda causa a la primera: el calor hace encenderlos.'],
  ['Quienes usan más el paraguas en el año viven en ciudades con más plantas en la calle.', 2, ['Los paraguas ayudan a las plantas', 'Las plantas hacen comprar paraguas', 'La lluvia hace crecer las dos cosas'], 'Donde llueve más se usa más el paraguas y crecen más plantas.']
];
return {
  num: 11, titulo: 'Estadística de dos variables: correlación y regresión', corto: 'estadística de dos variables', neg: true,
  mapa: [['nube'], ['corr', 'recta'], ['usar'], ['causa'], ['enganan']],
  fuera: `Quedan fuera las pruebas de que la correlación está entre −1 y 1 (sección 2, página 167) y de la mejor pendiente (sección 3, páginas 168 y 169): si entran, estudialas del libro.`,
  previo: 'Este capítulo usa la media, la varianza y el desvío estándar (Matemática 4, capítulo 10) y la recta con su pendiente (Matemática 2, capítulo 6).',
  pregunta: 'cuando se venden más helados hay más rescates en el mar. ¿Habría que prohibir los helados?',

  temas: [
    {
      id: 'nube', t: 'Nube de puntos y covarianza', sec: 'Sección 1', pag: '164 y 165', antes: [],
      meta: 'Ver en una nube de puntos si dos variables se acompañan y calcular la covarianza.',
      esencial: [
        ['Cada dato es un punto, con una variable en cada eje.', ''],
        ['El centro de la nube es el punto de las dos medias.', 'No hace falta que sea uno de los datos.'],
        ['Para cada punto, multiplicá las dos diferencias con las medias.', 'El producto es positivo si las dos superan su media o si ninguna la supera. Si no, negativo.'],
        ['La covarianza es la media de esos productos.', 'Positiva: tienden a crecer juntas. Negativa: cuando una crece, la otra tiende a bajar.']
      ],
      fig: () => ejes({ ex: [0, 11, 1], ey: [0, 12, 2], alto: 200, zonas: X4.map((u, i) => [[u, Y4[i]], [6, Y4[i]], [6, 7], [u, 7]]), rectas: [[6, 0, 6, 12, 'eje'], [0, 7, 11, 7, 'eje']], puntos: [...X4.map((u, i) => [u, Y4[i], '']), [6, 7, 'centro', 9, -8, 1]], nx: 'cuadras', ny: 'viajes', rot: 'Cuatro puntos y dos líneas punteadas que pasan por el centro (6; 7). Cada punto forma con el centro un rectángulo' }),
      ejemplo: {
        t: 'Cuadras hasta la parada y viajes en colectivo por semana de cuatro personas: ' + X4.map((u, i) => par(u, Y4[i])).join(', '),
        pasos: [
          [`${f('3 + 5 + 7 + 9', 4)} = 6`, 'Media de las cuadras.'],
          [`${f('10 + 9 + 5 + 4', 4)} = 7`, 'Media de los viajes. El centro es (6; 7).'],
          ['−3 · 3 = −9<br>−1 · 2 = −2<br>1 · (−2) = −2<br>3 · (−3) = −9', 'Diferencias con las medias, multiplicadas.'],
          [`${f('−22', 4)} = −5,5`, 'La covarianza. Es negativa: a más cuadras, menos viajes.']
        ]
      },
      cuidado: 'El tamaño de la covarianza depende de la unidad. Una covarianza grande no quiere decir que la relación sea fuerte: importa el signo.',
      videos: [['rectangulos-con-signo', 'Rectángulos con signo']],
      ej: [
        {
          tipo: 'num', ini: [7, 12, [-3, -1, 1, 3], [-3, 1, -1, 3]], rnd: datos,
          make: (a, b, dx, dy) => { const { xs, ys } = med(a, b, dx, dy); return {
            q: `¿Cuál es el centro de la nube ${lista(xs, ys)}?`, r: [a, b], rot: ['Primera', 'Segunda'],
            pistas: ['Es el punto de las dos medias.', `Las primeras coordenadas suman ${4 * a}.`],
            err: [[[4 * a, 4 * b], 'Esas son las sumas. Ahora hay que dividir por 4.'], [[b, a], 'Están al revés.']].filter(z => z[0][0] !== a),
            por: `${M(`${f(4 * a, 4)} = ${a}`)} y ${M(`${f(4 * b, 4)} = ${b}`)}.`
          }; }
        },
        {
          tipo: 'op', ini: [10, 30, 4, -6], rnd: () => [azar(8, 20), azar(20, 40), azar(1, 7) * elegir(1, -1), azar(1, 12) * elegir(1, -1)],
          make: (a, b, u, v) => { const ok = u * v > 0 ? 1 : 0, G = `Las diferencias son ${n(u)} y ${n(v)}. Su producto es ${n(u * v)}.`; return {
            q: `El centro de una nube es ${M(par(a, b))}. El punto ${M(par(a + u, b + v))}, ¿aporta un producto positivo o negativo a la covarianza?`, ok, ops: ['Negativo', 'Positivo', 'Cero'],
            pistas: ['¿Está a la derecha o a la izquierda del centro? ¿Arriba o abajo?', 'Restá las medias y mirá los signos.'],
            err: [[1 - ok, G], [2, 'Sería cero si estuviera en una de las líneas del centro.']], por: G
          }; }
        },
        {
          tipo: 'num', ini: [5, 9, [-2, -1, 1, 2], [-4, 0, 1, 3]], rnd: datos,
          make: (a, b, dx, dy) => { const { xs, ys, S } = med(a, b, dx, dy); return {
            q: `Calculá la covarianza de ${lista(xs, ys)}.`, r: S / 4,
            pistas: [`Primero, las medias: ${a} y ${b}.`, `Los productos son ${dx.map((v, i) => n(v * dy[i] + 0)).join(', ')}. Falta la media.`],
            err: [[S, 'Esa es la suma de los productos. Ahora hay que dividir por 4.'], [-S / 4, 'Revisá los signos de las diferencias.']],
            por: `Los productos suman ${n(S)}. ${M(`${f(n(S), 4)} = ${n(S / 4)}`)}.`
          }; }
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: k => { const Q = ['las horas de lluvia de un día y las personas en una plaza', 'los litros de nafta que quedan en el tanque y los kilómetros que faltan para vaciarlo', 'el último dígito del teléfono y la edad', 'la temperatura de afuera y el gasto en calefacción'][k], ok = [0, 1, 2, 0][k], G = ['Cuando llueve más, suele haber menos gente.', 'Con más nafta se puede ir más lejos.', 'No hay razón para que una acompañe a la otra.', 'Cuando sube la temperatura, se gasta menos.'][k]; return {
            q: `¿Qué covarianza esperás entre ${Q}?`, ok, ops: ['Negativa', 'Positiva', 'Cercana a 0'],
            pistas: ['Imaginá que la primera crece mucho.', '¿Qué suele pasar con la segunda?'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'txt', q: 'Las alturas de un grupo se pasan de metros a centímetros. La covarianza entre altura y peso queda multiplicada por 100. ¿Ahora la relación es más fuerte?',
          modelo: 'No. Son las mismas personas y la misma relación. Cada diferencia de altura quedó multiplicada por 100, y por eso también la media de los productos. La covarianza depende de la unidad.',
          mirar: ['Dice que los datos son los mismos.', 'Explica de dónde sale el 100.']
        }
      ]
    },
    {
      id: 'corr', t: 'Coeficiente de correlación', sec: 'Sección 2', pag: '165 a 168', antes: ['nube'],
      meta: 'Calcular la correlación e interpretar su valor.',
      esencial: [
        ['La correlación es la covarianza dividida por el producto de los dos desvíos.', M(`${r_} = ${f('covarianza', 'σ<sub><i>x</i></sub> · σ<sub><i>y</i></sub>')}`)],
        ['No tiene unidad.', 'Si cambiás de metros a centímetros, da lo mismo.'],
        ['Está siempre entre −1 y 1.', 'Vale 1 o −1 solo si los puntos están alineados en una recta inclinada.'],
        ['El signo dice si sube o baja. El tamaño, cuánto se parece a una recta.', '−0,9 es una relación más fuerte que 0,5.'],
        ['Mide parecido con una recta, no cualquier relación.', 'Una curva perfecta puede dar 0. Por eso primero se dibuja.']
      ],
      fig: () => { const N1 = [[[.4, .5], [.9, 1.1], [1.5, 1.2], [2, 2], [2.6, 2.3], [3.2, 3.3], [3.6, 3.4]], [[.3, 3], [.8, 3.5], [1.2, 2.2], [1.9, 2.7], [2.3, 1.3], [3, 1.9], [3.6, .7]], [[.4, 2.9], [.9, .8], [1.6, 3.3], [2, 1.7], [2.5, .5], [3, 3], [3.6, 1.5]]]; let s = ''; N1.forEach((l, i) => { const o = 8 + i * 112; s += R(o, 6, 100, 90, 'nada') + l.map(([u, v]) => C(o + u * 25, 96 - v * 22, 3.6, 'n')).join('') + T(o + 50, 116, ['cerca de 1', 'cerca de −0,7', 'cerca de 0'][i], 'f'); }); return svg(340, 124, s, 'Tres nubes de puntos: una sube casi alineada, otra baja con dispersión y la tercera no tiene forma'); },
      ejemplo: {
        t: 'Correlación entre las cuadras y los viajes: ' + X4.map((u, i) => par(u, Y4[i])).join(', '),
        pasos: [
          ['−5,5', 'La covarianza, ya calculada.'],
          [`${f('9 + 1 + 1 + 9', 4)} = 5`, 'Varianza de las cuadras.'],
          [`${f('9 + 4 + 4 + 9', 4)} = 6,5`, 'Varianza de los viajes.'],
          [`${r_} = ${f('−5,5', `${raiz(5)} · ${raiz('6,5')}`)}`, 'Los desvíos son las raíces de las varianzas.'],
          [`${r_} ≈ −0,96`, 'Cerca de −1: los puntos casi están en una recta que baja.']
        ]
      },
      cuidado: 'Correlación 0 no quiere decir "sin relación". Quiere decir que una recta inclinada no ayuda.',
      videos: [['nubes-y-correlacion', '¿Cuánto se parece a una recta?']],
      ej: [
        {
          tipo: 'num', ini: [6, 4, 5], rnd: () => [azar(1, 9) * elegir(1, -1), azar(2, 8), azar(2, 10)],
          make: (k, a, b) => ({
            q: `La covarianza es ${n(red(k * a * b / 10, 1))} y los desvíos, ${a} y ${b}. ¿Cuánto vale la correlación?`, r: k / 10,
            pistas: ['¿Por qué número hay que dividir la covarianza?', `Dividí por ${M(`${a} · ${b}`)}.`],
            err: [[red(k * a * b / 10 / (a + b), 2), 'Los desvíos se multiplican, no se suman.'], [red(k * a * b / 10 / (a * a * b * b), 4), 'Esos son los desvíos, no las varianzas: no hay que elevarlos.']].filter(z => z[0] !== k / 10),
            por: M(`${f(red(k * a * b / 10, 1), a * b)} = ${n(k / 10)}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [-3, 9, 4], rnd: () => { const a = azar(2, 6), b = azar(2, 6); return [elegir(.1, .2, .3, .4, .5, .6, .7, .8, .9) * a * b * elegir(1, -1), a * a, b * b]; },
          make: (c, a, b) => { c = red(c, 2); const s = Math.sqrt(a * b); return {
            q: `La covarianza es ${n(c)} y las varianzas, ${a} y ${b}. ¿Cuánto vale la correlación?`, r: red(c / s, 2),
            pistas: ['La fórmula usa los desvíos. ¿Cómo se sacan de las varianzas?', `Los desvíos son ${Math.sqrt(a)} y ${Math.sqrt(b)}.`],
            err: [[red(c / a / b, 4), 'Dividiste por las varianzas. Ahora sacá las raíces.']],
            por: M(`${f(c, `${Math.sqrt(a)} · ${Math.sqrt(b)}`)} = ${n(red(c / s, 2))}`) + '.'
          }; }
        },
        {
          tipo: 'op', ini: [1, 94], rnd: () => [azar(0, 2), azar(88, 98)],
          make: (k, v) => { const o = [n(-v / 100), n(v / 100), '0,03'], G = ['Baja casi alineada: el número es negativo y cercano a −1.', 'Sube casi alineada: el número es positivo y cercano a 1.', 'No tiene forma: el número es cercano a 0.'][k]; return {
            q: `Una nube ${['baja casi en línea recta', 'sube casi en línea recta', 'está muy dispersa, sin forma'][k]}. ¿Qué correlación puede tener?`, ok: k, ops: o,
            pistas: ['El signo dice si sube o baja.', 'El tamaño dice cuánto se parece a una recta.'],
            err: [0, 1, 2].filter(i => i !== k).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'op', ini: [1, 1, 10], rnd: () => [azar(0, 1), azar(0, 1), azar(2, 60)],
          make: (cov, mul, k) => { const ok = cov && mul ? 1 : 0, G = cov ? (mul ? `Cada diferencia con la media se multiplica por ${k}, y la media de los productos también.` : `La media también sube ${k}: las diferencias quedan iguales.`) : (mul ? `La covarianza y el desvío se multiplican por ${k}: el cociente no cambia.` : `La media también sube ${k}: las diferencias quedan iguales.`); return {
            q: `A todos los valores de ${y} se los ${mul ? `multiplica por ${k}` : `aumenta en ${k}`}. ¿Qué pasa con la ${cov ? 'covarianza' : 'correlación'}?`, ok, ops: ['No cambia', `Se multiplica por ${k}`, `Aumenta en ${k}`],
            pistas: ['¿Qué les pasa a las diferencias con la media?', 'Pensalo con dos o tres datos.'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'op', ini: [-8, 6, 3], rnd: () => { const l = mezclar([azar(1, 3), azar(4, 6), azar(7, 9)]); return l.map(v => v * elegir(1, -1)); },
          make: (...l) => { const ok = l.map(Math.abs).indexOf(Math.max(...l.map(Math.abs))); return {
            q: 'Tres variables tienen estas correlaciones con las ventas de un kiosco. ¿Cuál ayuda más a anticiparlas con una recta?', ok, ops: l.map((v, i) => `La de correlación ${n(v / 10)}`),
            pistas: ['¿Importa el signo para anticipar?', 'Buscá la que está más lejos de 0.'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, 'Hay otra más lejos de 0. El signo solo dice si la recta sube o baja.']),
            por: `${n(l[ok] / 10)} es la que está más lejos de 0.`
          }; }
        },
        {
          tipo: 'txt', q: `Los puntos ${M(par(-2, 4))}, ${M(par(-1, 1))}, ${M(par(0, 0))}, ${M(par(1, 1))} y ${M(par(2, 4))} tienen covarianza 0. ¿Significa que las variables no tienen relación?`,
          modelo: 'No. Cada y es el cuadrado de x: la relación es perfecta, pero curva. Los productos de la izquierda y los de la derecha se compensan. La correlación mide solo el parecido con una recta.',
          mirar: ['Encuentra la relación entre los números.', 'Dice que la correlación solo ve rectas.']
        }
      ]
    },
    {
      id: 'recta', t: 'Recta de regresión', sec: 'Sección 3', pag: '168 a 170', antes: ['nube'],
      meta: 'Encontrar la recta de mínimos cuadrados.',
      esencial: [
        ['En cada punto, el error es lo que le falta a la recta en vertical.', 'Dato real menos lo que anticipa la recta.'],
        ['La mejor recta es la que tiene menor suma de errores al cuadrado.', 'Se llama recta de mínimos cuadrados.'],
        ['Pasa por el centro de la nube.', ''],
        [`Su pendiente es la covarianza dividida por la varianza de ${x}.`, '']
      ],
      fig: () => ejes({ ex: [0, 11, 1], ey: [0, 12, 2], alto: 200, curvas: [[u => 13.6 - 1.1 * u, 'gr', 1.5, 11]], rectas: X4.map((u, i) => [u, Y4[i], u, 13.6 - 1.1 * u]), puntos: [...X4.map((u, i) => [u, Y4[i], '']), [6, 7, 'centro', 9, -8, 1]], nx: 'cuadras', ny: 'viajes', rot: 'Los cuatro puntos, la recta que pasa por el centro (6; 7) y los errores marcados en vertical' }),
      ejemplo: {
        t: 'La mejor recta para las cuadras y los viajes: ' + X4.map((u, i) => par(u, Y4[i])).join(', '),
        pasos: [
          ['covarianza −5,5', 'De los productos de las diferencias.'],
          ['varianza de las cuadras 5', `La de ${x}, no la de ${y}.`],
          [`${f('−5,5', 5)} = −1,1`, 'La pendiente: por cada cuadra más, 1,1 viajes menos.'],
          [`${y} − 7 = −1,1(${x} − 6)`, 'Pasa por el centro, (6; 7).'],
          [`${y} = −1,1${x} + 13,6`, 'La recta.']
        ]
      },
      cuidado: `Dividí por la varianza de ${x}, la variable que usás para anticipar. Con la de ${y} sale otra recta.`,
      videos: [['la-mejor-recta', 'La recta que mejor sigue']],
      ej: [
        {
          tipo: 'num', ini: [6, 4], rnd: () => { let c, v; do { c = azar(-12, 15); v = azar(2, 10); } while (!c); return [c, v]; },
          make: (c, v) => ({
            q: `La covarianza es ${n(c)}, la varianza de ${x} es ${v} y la de ${y}, ${v + 5}. ¿Qué pendiente tiene la mejor recta?`, r: F(c, v),
            pistas: ['¿Cuál de las dos varianzas se usa?', `La de la variable con la que se anticipa, ${x}.`],
            err: [[F(c, v + 5), `Usaste la varianza de ${y}.`], [F(v, Math.abs(c)), 'Diste vuelta la fracción.']].filter(z => z[0].a * v !== c * z[0].b),
            por: `${M(f(c, v))}${mcd(Math.abs(c), v) > 1 ? `, que es ${M(c % v ? (c < 0 ? '−' : '') + simple(Math.abs(c), v) : n(c / v))}` : ''}.`
          })
        },
        {
          tipo: 'num', ini: [8, 30, 2], rnd: () => [azar(4, 12), azar(20, 60), azar(1, 8) / 2 * elegir(1, -1)],
          make: (a, b, k) => ({
            q: `La media de ${x} es ${a}, la de ${y} es ${b} y la pendiente de la mejor recta es ${n(k)}. ¿A qué altura corta al eje ${y}?`, r: b - k * a,
            pistas: ['¿Por qué punto pasa siempre?', `${M(`${b} = ${k < 0 ? `(${n(k)})` : n(k)} · ${a} + <i>b</i>`)}.`],
            err: [[b + k * a, 'Revisá el signo al despejar.'], [b, `Esa es la altura en ${a}, no en 0.`]],
            por: `Pasa por ${M(par(a, b))}: ${M(`${b} − ${p(k)} · ${a} = ${n(b - k * a)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [20, 36, 70], rnd: () => { const a = elegir(5, 10, 20), b = azar(1, 40) * elegir(1, 1, -1); return [a, 2 * b, Math.ceil(b * b / a) + azar(1, 9)]; },
          make: (a, b, c) => ({
            q: `Con el centro como origen, la suma de los errores al cuadrado es ${M(poli(a, -b, c).replaceAll('x', 'm'))}, donde <i>m</i> es la pendiente. ¿Con qué pendiente es mínima?`, r: b / 2 / a,
            pistas: ['Es una parábola. ¿Dónde está el mínimo?', `Usá la fórmula del vértice: ${M(f(b, `2 · ${a}`))}.`],
            err: [[-b / 2 / a, 'Revisá el signo en la fórmula del vértice.'], [b / a, 'Falta el 2 del denominador.']],
            por: M(`${f(b, 2 * a)} = ${n(b / 2 / a)}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [4, 10, [-2, -1, 1, 2], [-3, 1, -1, 3]], rnd: datos,
          make: (a, b, dx, dy) => { const { xs, ys, S, A2 } = med(a, b, dx, dy), k = S / A2; return {
            q: `Encontrá la recta de mínimos cuadrados de ${lista(xs, ys)}. Escribila como ${M(`${y} = <i>mx</i> + <i>b</i>`)}.`, r: [k, b - k * a], rot: ['<i>m</i>', '<i>b</i>'],
            pistas: [`El centro es ${M(par(a, b))}. Calculá las diferencias.`, `Los productos suman ${n(S)} y los cuadrados de las diferencias de ${x}, ${A2}.`],
            err: [[[k, b], `${b} es la altura en el centro, no en 0.`]],
            por: `${M(`<i>m</i> = ${f(S, A2)} = ${n(k)}`)}. Pasa por ${M(par(a, b))}: ${M(`<i>b</i> = ${n(b - k * a)}`)}.`
          }; }
        },
        {
          tipo: 'txt', q: '¿Por qué se suman los errores al cuadrado y no los errores tal como salen?',
          modelo: 'Porque hay errores positivos y negativos, y al sumarlos se cancelan. Una recta muy mala que pase por el centro también da suma 0. Al cuadrado todos cuentan, y los grandes pesan más.',
          mirar: ['Dice que los signos se cancelan.', 'Explica qué cambia al elevar al cuadrado.']
        }
      ]
    },
    {
      id: 'usar', t: 'Calidad del ajuste y extrapolación', sec: 'Sección 3.1', pag: '171 y 172', antes: ['recta'],
      meta: 'Usar la recta para anticipar, medir cuánto mejora y saber hasta dónde confiar.',
      esencial: [
        [`Para anticipar, reemplazá ${x} en la recta.`, 'El error es el dato real menos lo anticipado.'],
        ['La recta se compara con anticipar siempre la media.', 'Las dos se miden con la suma de errores al cuadrado.'],
        [`La parte de esa suma que se reduce es ${M(pot(r_, 2))}.`, `Con ${M(`${r_} = 0,5`)} se reduce apenas un 25 %.`],
        ['Usar la recta lejos de los datos es extrapolar.', 'No hay garantía: es una apuesta.']
      ],
      fig: () => ejes({ ex: [0, 16, 2], ey: [-4, 14, 2], alto: 210, zonas: [[[3, -4], [9, -4], [9, 14], [3, 14]]], curvas: [[u => 13.6 - 1.1 * u, 'gr', 3, 9], [u => 13.6 - 1.1 * u, 'eje', 9, 16], [u => 13.6 - 1.1 * u, 'eje', 0, 3]], puntos: [...X4.map((u, i) => [u, Y4[i], '']), [15, -2.9, '¿−2,9 viajes?', -9, 4]], textos: [[6, 12.6, 'con datos']], nx: '', ny: 'viajes', rot: 'La recta es confiable en la franja con datos, entre 3 y 9 cuadras. Extendida hasta 15 cuadras da un número negativo de viajes' }),
      ejemplo: {
        t: `Con ${y} = −1,1${x} + 13,6, ¿qué anticipa para 8 cuadras? ¿Y para 15?`,
        pasos: [
          ['−1,1 · 8 + 13,6 = 4,8', 'Unos 5 viajes. Hay datos entre 3 y 9 cuadras: es razonable.'],
          ['−1,1 · 15 + 13,6 = −2,9', 'Una cantidad negativa de viajes no existe.'],
          ['15 está lejos de los datos', 'Eso es extrapolar.'],
          [`${f('30,25', '32,5')} ≈ 0,93`, `${M(pot(r_, 2))}: la recta reduce un 93 % de los errores al cuadrado, frente a anticipar siempre 7.`]
        ]
      },
      cuidado: 'Una correlación alta no autoriza a extrapolar. Dice que la recta sigue bien a los datos que hay.',
      videos: [['cuanto-mejora-la-recta', '¿Cuánto mejora la recta?']],
      ej: [
        {
          tipo: 'num', ini: [3, 12, 7], rnd: () => { let k; do k = azar(-9, 12) / 2; while (!k); return [k, azar(30, 60), azar(2, 6)]; },
          make: (k, b, a) => ({
            q: `La mejor recta es ${M(`${y} = ${poli(k, b)}`)}. ¿Qué anticipa para ${M(`${x} = ${a}`)}?`, r: k * a + b,
            pistas: [`Reemplazá ${x}.`, `Primero ${M(`${n(k)} · ${a}`)}.`],
            err: [[(k + b) * a, 'Primero se multiplica y después se suma.'], [k * a, `Falta el ${b}.`]].filter(z => z[0] !== k * a + b),
            por: M(`${n(k)} · ${a} + ${b} = ${n(k * a + b)}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [2, 5, 6, -3], rnd: () => [azar(1, 8) / 2, azar(2, 20), 2 * azar(2, 9), azar(1, 6) * elegir(1, -1)],
          make: (k, b, a, e) => ({
            q: `La mejor recta es ${M(`${y} = ${poli(k, b)}`)} y un dato es ${M(par(a, k * a + b + e))}. ¿Cuál es su error? Poné el signo.`, r: e,
            pistas: [`¿Qué anticipa la recta para ${a}?`, `Anticipa ${n(k * a + b)}. El error es el dato real menos ese número.`],
            err: [[-e, 'Es dato real menos anticipado: revisá el orden.']],
            por: M(`${n(k * a + b + e)} − ${n(k * a + b)} = ${n(e)}`) + `. El dato está ${e > 0 ? 'arriba' : 'abajo'} de la recta.`
          })
        },
        {
          tipo: 'num', ini: [50, 8], rnd: () => { const S = elegir(20, 25, 40, 50, 80, 100, 200), q1 = azar(1, 18) * 5; return [S, S * q1 / 100]; },
          make: (S, E) => ({
            q: `Si se anticipa siempre la media, los errores al cuadrado suman ${S}. Con la mejor recta suman ${n(E)}. ¿Qué porcentaje se redujo?`, r: red(100 - 100 * E / S, 2), u: '%',
            pistas: [`¿Cuánto bajó la suma?`, `Bajó ${n(S - E)}. ¿Qué porcentaje de ${S} es?`],
            err: [[red(100 * E / S, 2), 'Ese es el porcentaje que queda, no el que se redujo.'], [S - E, 'Eso es lo que bajó. Ahora hay que pasarlo a porcentaje.']].filter(z => z[0] !== red(100 - 100 * E / S, 2)),
            por: `${M(`${f(red(S - E, 4), S)} = ${n(red(1 - E / S, 4))}`)}. Ese número es ${M(pot(r_, 2))}.`
          })
        },
        {
          tipo: 'num', ini: [-6], rnd: () => [azar(1, 9) * elegir(1, -1)],
          make: k => ({
            q: `Una correlación es ${n(k / 10)}. ¿Qué porcentaje de los errores al cuadrado reduce la recta, frente a anticipar siempre la media?`, r: k * k, u: '%',
            pistas: [`Es ${M(pot(r_, 2))}.`, `Elevá ${n(Math.abs(k) / 10)} al cuadrado y pasalo a porcentaje.`],
            err: [[Math.abs(k) * 10, `Ese es ${r_}, no ${M(pot(r_, 2))}.`], [-k * k, 'Un cuadrado no es negativo.']].filter(z => z[0] !== k * k),
            por: `${M(`${pot(k / 10, 2)} = ${n(k * k / 100)}`)}: el ${k * k} %.`
          })
        },
        {
          tipo: 'op', ini: [10, 40, 150], rnd: () => { const a = 5 * azar(1, 5), b = a + 5 * azar(4, 8); return [a, b, Math.random() < .5 ? azar(a + 2, b - 2) : b * azar(3, 6)]; },
          make: (a, b, v) => { const ok = v > b ? 1 : 0, G = ok ? `${v} está lejos de los datos, que llegan hasta ${b}. Nadie midió ahí.` : `${v} está entre ${a} y ${b}, donde hay datos.`; return {
            q: `Se midieron edades entre ${a} y ${b} días en unas plantas y se calculó la mejor recta para la altura. ¿Conviene usarla para ${v} días?`, ok, ops: ['Es razonable: está entre los datos', 'Es extrapolar: no hay garantía', 'No se puede hacer la cuenta'],
            pistas: ['¿Dónde hay datos?', `Compará ${v} con ${a} y con ${b}.`],
            err: [[1 - ok, G], [2, 'La cuenta siempre se puede hacer. La pregunta es si sirve.']], por: G
          }; }
        },
        {
          tipo: 'txt', q: 'Una recta calculada con bebés de 0 a 12 meses anticipa que a los 20 años alguien mide 6 metros. ¿Qué falló?',
          modelo: 'La recta puede seguir bien a los datos del primer año. Pero se la usó muy lejos: a los 20 años no hay datos, y el crecimiento no sigue al mismo ritmo. Eso es extrapolar.',
          mirar: ['Distingue la recta del uso que se le dio.', 'Dice que ahí no hay datos.']
        }
      ]
    },
    {
      id: 'causa', t: 'Correlación y causalidad', sec: 'Sección 4', pag: '172 a 174', antes: ['usar'],
      meta: 'Buscar otras explicaciones para una correlación y saber cómo se prueba una causa.',
      esencial: [
        ['Que dos variables se acompañen no prueba que una cause a la otra.', ''],
        ['Hay cuatro posibilidades.', 'La primera causa a la segunda, la segunda a la primera, una tercera causa a las dos, o es casualidad.'],
        ['Para buscar una tercera variable, preguntate qué hace crecer a las dos.', 'Si se la deja fija y la relación desaparece, era esa.'],
        ['Para saber si algo causa un efecto se hace un experimento con sorteo.', 'El sorteo tiende a repartir parejo todo lo demás.']
      ],
      fig: () => svg(340, 122, R(120, 6, 100, 30, 'g') + T(170, 26, 'edad', 'f') + R(16, 84, 116, 30, 'b') + T(74, 104, 'talle de calzado') + R(208, 84, 116, 30, 'b') + T(266, 104, 'lectura') + L(150, 38, 92, 78).replace('/>', ` ${PUNTA}/>`) + L(190, 38, 248, 78).replace('/>', ` ${PUNTA}/>`) + L(134, 99, 206, 99, 'eje') + T(170, 90, '¿?', 'f'), 'La edad hace crecer el talle de calzado y la lectura. Entre el calzado y la lectura hay una línea punteada con signos de pregunta'),
      ejemplo: {
        t: '"Las bibliotecas con más empleados pierden más libros." ¿Hay que despedir empleados?',
        pasos: [
          ['se acompañan', 'La correlación puede ser alta y verdadera.'],
          ['¿una tercera?', 'Las bibliotecas más grandes tienen más empleados y también más libros para perder.'],
          ['dejarla fija', 'Comparar bibliotecas del mismo tamaño.'],
          ['si desaparece', 'La diferencia venía del tamaño, no de los empleados.'],
          ['para estar seguros', 'Habría que sortear en qué bibliotecas se suman empleados.']
        ]
      },
      cuidado: 'Una variable que no causa puede servir igual para anticipar. Anticipar y causar son cosas distintas.',
      videos: [['zapatos-y-lectura', 'Zapatos que enseñan a leer']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, casos.length - 1)],
          make: k => { const [q, ok, ops, G] = casos[k]; return {
            q: `${q} ¿Qué explicación es la más razonable?`, ok, ops,
            pistas: ['¿Qué otra cosa puede hacer crecer a las dos?', '¿Y si la segunda causa a la primera?'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'op', ini: [60, 0], rnd: () => [2 * azar(10, 60), azar(0, 2)],
          make: (k, c) => { const Q = ['si dormir la siesta mejora la memoria', 'si una crema calma la picazón', 'si escuchar música ayuda a estudiar'][c]; return {
            q: `Hay ${k} personas voluntarias para saber ${Q}. ¿Cómo conviene formar los dos grupos?`, ok: 2, ops: ['Que cada persona elija', 'Los primeros en llegar a un grupo y el resto al otro', `Sortear ${k / 2} para cada grupo`],
            pistas: ['¿En qué más podrían diferenciarse los grupos?', '¿Qué método reparte parejo también lo que nadie pensó?'],
            err: [[0, 'Quienes eligen lo mismo pueden parecerse en otra cosa, y esa puede ser la causa.'], [1, 'Llegar temprano puede estar relacionado con otra cosa.']],
            por: 'El sorteo tiende a repartir parejo las demás variables.'
          }; }
        },
        {
          tipo: 'op', ini: [0, 4], rnd: () => [azar(0, 2), azar(3, 8)],
          make: (k, v) => { const T1 = ['quienes comen más verdura duermen mejor', 'quienes juegan más al ajedrez sacan mejores notas', 'quienes toman más agua tienen menos dolor de cabeza'][k]; return {
            q: `Un estudio encontró que ${T1}, con una correlación de tamaño ${n(v / 10)}. ¿Qué se puede afirmar con eso?`, ok: 0, ops: ['Que las dos cosas se acompañan', 'Que la primera causa la segunda', 'Que el estudio está equivocado'],
            pistas: ['¿Hubo un sorteo?', 'Una correlación describe los datos. ¿Dice por qué pasa?'],
            err: [[1, 'Puede haber una tercera variable, o ser al revés.'], [2, 'La correlación puede ser verdadera. Lo que falta es saber la causa.']],
            por: 'Para hablar de causa haría falta un experimento con sorteo.'
          }; }
        },
        {
          tipo: 'op', ini: [1], rnd: () => [azar(0, 1)],
          make: k => ({
            q: `La cantidad de grillos que se oyen acompaña a la temperatura. ¿Sirve contar grillos para ${k ? 'saber si hace calor' : 'que haga calor'}?`, ok: k, ops: ['No: los grillos no causan el calor', 'Sí: aunque no lo causen, ayudan a anticiparlo'],
            pistas: ['¿Se pregunta por anticipar o por causar?', 'Una variable puede dar información sin ser la causa.'],
            err: [[1 - k, k ? 'Es cierto que no lo causan. Pero para anticipar alcanza con que acompañen.' : 'Ayudan a anticiparlo, pero acá se pregunta si lo provocan.']],
            por: k ? 'Para anticipar alcanza con que las dos se acompañen.' : 'Juntar grillos no cambia la temperatura.'
          })
        },
        {
          tipo: 'txt', q: 'Quienes van a clases de apoyo sacan notas más bajas. ¿Las clases empeoran las notas? Da otra explicación y decí cómo la controlarías.',
          modelo: 'Puede ser al revés: van a apoyo quienes ya tenían dificultades. Para controlarlo se comparan estudiantes que tenían la misma nota antes, unos con apoyo y otros sin apoyo. Mejor todavía, se sortea quién recibe las clases.',
          mirar: ['Propone que la nota baja viene antes.', 'Compara estudiantes parecidos o sortea.']
        }
      ]
    },
    {
      id: 'enganan', t: 'Gráficos y porcentajes que engañan', sec: 'Subsección 4.1', pag: '173 y 174', antes: ['causa'],
      meta: 'Descubrir cuándo un dato verdadero está contado para dar otra impresión.',
      esencial: [
        ['Mirá dónde empieza el eje.', 'En un gráfico de barras el ojo compara alturas. Si el eje no empieza en 0, exagera la diferencia.'],
        ['Un porcentaje necesita su total.', '"Aumentó un 100 %" puede ser pasar de 3 a 6.'],
        ['Preguntá a cuántos y a quiénes.', '"9 de cada 10" no dice cómo se eligieron.'],
        ['Mirá desde cuándo se cuenta.', 'Con otro mes de comienzo, la misma serie puede subir o bajar.'],
        ['Subir y después bajar el mismo porcentaje no deja todo igual.', 'El segundo se calcula sobre otra cantidad.']
      ],
      fig: () => { const g = (X0, d, t, h) => T(X0 + 70, 12, t, 'f') + L(X0 + 22, 22, X0 + 22, 132) + L(X0 + 22, 132, X0 + 145, 132) + [['A', 60], ['B', 66]].map(([q, v], i) => R(X0 + 38 + i * 54, 132 - (v - d) * h, 36, (v - d) * h, 'g') + T(X0 + 56 + i * 54, 127 - (v - d) * h, v, 'f') + T(X0 + 56 + i * 54, 148, q)).join('') + T(X0 + 17, 136, d, 'der'); return svg(340, 154, g(6, 58, 'el eje empieza en 58', 11) + g(180, 0, 'el eje empieza en 0', 1.35), 'Dos gráficos con los mismos datos, 60 y 66. En el primero la segunda barra es cuatro veces más alta. En el segundo son casi iguales'); },
      ejemplo: {
        t: 'La marca A vendió 60 y la B, 66. En el gráfico de la izquierda, ¿cuántas veces más alta parece B?',
        pasos: [
          ['60 − 58 = 2', 'La altura dibujada de A, porque el eje empieza en 58.'],
          ['66 − 58 = 8', 'La altura dibujada de B.'],
          [`${f(8, 2)} = 4`, 'B se ve 4 veces más alta.'],
          [`${f(66, 60)} = 1,1`, 'En verdad B vendió un 10 % más.']
        ]
      },
      cuidado: 'Un gráfico puede engañar con datos verdaderos. Leé los números del eje antes de comparar las barras.',
      videos: [['por-ciento-de-cuanto', '¿Por ciento de cuánto?']],
      ej: [
        {
          tipo: 'num', ini: [90, 95, 100], rnd: () => { const d = 10 * azar(3, 20), u = azar(1, 5); return [d, d + u, d + u * azar(2, 5)]; },
          make: (d, a, b) => ({
            q: `Dos barras muestran ${a} y ${b}, pero el eje empieza en ${d}. ¿Cuántas veces más alta se ve la segunda que la primera?`, r: (b - d) / (a - d),
            pistas: ['¿Qué altura tiene dibujada cada barra?', `La primera mide ${m(`${a} − ${d} = ${a - d}`)}.`],
            err: [[b - a, 'Esa es la diferencia. Se pregunta cuántas veces entra una altura en la otra.']].filter(z => z[0] !== (b - d) / (a - d)),
            por: `Se ven de ${a - d} y ${b - d}: ${m(`${fr(b - d, a - d)} = ${n((b - d) / (a - d))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [250, 260], rnd: () => { const a = elegir(200, 250, 400, 500), k = azar(2, 9); return [a, a + a * k / 100]; },
          make: (a, b) => ({
            q: `Un gráfico recortado muestra que las visitas pasaron de ${a} a ${b} y parecen el triple. ¿Qué porcentaje aumentaron en verdad?`, r: (b - a) * 100 / a, u: '%',
            pistas: ['¿Cuánto aumentaron?', `Compará ese aumento con ${a}.`],
            err: [[b - a, `Ese es el aumento en visitas. Falta compararlo con ${a}.`]].filter(z => z[0] !== (b - a) * 100 / a),
            por: `${m(`${fr(b - a, a)} = ${n((b - a) / a)}`)}: un ${n((b - a) * 100 / a)} %.`
          })
        },
        {
          tipo: 'num', ini: [20], rnd: () => [elegir(10, 20, 30, 40, 60)],
          make: k => ({
            q: `Un precio de $10.000 sube un ${k} % y después baja un ${k} %. ¿En cuánto queda?`, r: 10000 * (1 - k * k / 10000), u: 'pesos',
            pistas: ['Calculá primero el precio después de la suba.', `Queda en ${m('$' + n(100 * (100 + k)))}. La baja se calcula sobre ese precio.`],
            err: [[10000, 'La baja se calcula sobre el precio nuevo, que es mayor.']],
            por: `La baja es de ${m('$' + n(k * (100 + k)))}: más que los ${m('$' + n(100 * k))} que había subido.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 4)],
          make: k => { const l = [
            ['"Los reclamos subieron un 200 %"', 1, ['¿De qué color es el gráfico?', '¿De cuántos a cuántos?', '¿Quién atiende los reclamos?'], 'Pasar de 1 a 3 también es subir un 200 %.'],
            ['"El 95 % de quienes respondieron está conforme"', 0, ['¿Cuántos respondieron y cómo se eligieron?', '¿Qué hora era?', '¿Cuánto es el 5 % que falta?'], 'Si solo contestaron 20 clientes fieles, no dice mucho del resto.'],
            ['"Las ventas crecen desde agosto"', 2, ['¿Cuál es el producto más caro?', '¿Cuántos días tiene agosto?', '¿Qué pasó antes de agosto?'], 'Agosto pudo ser el mes más bajo del año.'],
            ['"Esta escuela tiene el doble de aprobados que aquella"', 1, ['¿En qué barrio está?', '¿Cuántos estudiantes tiene cada una?', '¿Cuántas aulas usa?'], 'Si tiene el triple de estudiantes, la parte que aprueba es menor.'],
            ['"Quienes hicieron el curso ganan más"', 2, ['¿Cuántas clases tiene el curso?', '¿El curso es de mañana?', '¿Ya ganaban más antes de hacerlo?'], 'Puede ser que lo hayan hecho quienes ya ganaban más.']][k]; return {
            q: `Un aviso dice: ${l[0]}. ¿Qué pregunta ayuda más a entenderlo?`, ok: l[1], ops: l[2],
            pistas: ['¿Qué dato podría cambiar la conclusión?', 'Buscá el total, la muestra o lo que pasaba antes.'],
            err: [0, 1, 2].filter(i => i !== l[1]).map(i => [i, 'Saber eso no cambia la conclusión. Buscá el dato que no se dice.']), por: l[3]
          }; }
        },
        {
          tipo: 'txt', q: 'Un producto pasó de 4 a 8 quejas por mes y otro, de 400 a 440. Un diario titula: "Se duplican las quejas del primero". ¿Es verdad? ¿Qué título sería más honesto?',
          modelo: 'Es verdad, pero el 100 % del primero son solo 4 quejas más, y el 10 % del segundo son 40. Un título más honesto da las cantidades: "El primero pasó de 4 a 8 quejas; el segundo, de 400 a 440".',
          mirar: ['Reconoce que el dato es verdadero.', 'Agrega las cantidades, no solo el porcentaje.']
        }
      ]
    }
  ],

  diag: [
    { t: 'nube', q: '¿Qué es el centro de una nube de puntos?', ok: 1, ops: ['El punto del medio de la lista', 'El punto que tiene las dos medias', 'El origen de los ejes'], err: { 0: 'No tiene que ser uno de los datos.', 2: 'Depende de los datos: se calculan las dos medias.' } },
    { t: 'nube', q: 'Una covarianza es negativa. ¿Qué quiere decir?', ok: 0, ops: ['Que cuando una variable crece, la otra tiende a bajar', 'Que no hay relación', 'Que las dos variables son negativas'], err: { 1: 'Eso sería cerca de 0.', 2: 'El signo sale de las diferencias con las medias, no de los datos.' } },
    { t: 'corr', q: '¿Cuál de estas correlaciones muestra la relación más fuerte?', ok: 2, ops: ['0,6', '0,1', '−0,8'], err: { 0: 'Hay otra más lejos de 0.', 1: 'Es la más cercana a 0: la más débil.' } },
    { t: 'corr', q: 'Los desvíos son 2 y 3 y la covarianza, 3. ¿Cuánto vale la correlación?', ok: 1, ops: ['0,6', '0,5', '18'], err: { 0: 'Los desvíos se multiplican, no se suman.', 2: 'Se divide por el producto de los desvíos. Además, nunca pasa de 1.' } },
    { t: 'recta', q: '¿Por dónde pasa siempre la recta de mínimos cuadrados?', ok: 0, ops: ['Por el centro de la nube', 'Por el origen', 'Por el primero y el último dato'], err: { 1: 'Pasa por el origen solo en algunos casos.', 2: 'No tiene que pasar por ningún dato.' } },
    { t: 'recta', q: `¿Cómo se calcula la pendiente de la mejor recta para anticipar ${y} con ${x}?`, ok: 2, ops: [`Covarianza sobre varianza de ${y}`, 'Es la correlación', `Covarianza sobre varianza de ${x}`], err: { 0: `Se usa la varianza de la variable con la que se anticipa, ${x}.`, 1: 'La correlación divide por los dos desvíos. No es la pendiente.' } },
    { t: 'usar', q: 'Los datos van de 10 a 30. ¿Qué es usar la recta para 200?', ok: 1, ops: ['Un error de cuenta', 'Extrapolar', 'Una buena predicción si la correlación es alta'], err: { 0: 'La cuenta se puede hacer. Lo que falta es garantía.', 2: 'La correlación habla solo de los datos que hay.' } },
    { t: 'usar', q: 'La recta anticipa 20 y el dato real es 17. ¿Cuál es el error?', ok: 0, ops: ['−3', '3', '37'], err: { 1: 'El error es el dato real menos el anticipado: da negativo.', 2: 'Se restan, no se suman.' } },
    { t: 'causa', q: 'Dos variables tienen correlación 0,95. ¿Una causa la otra?', ok: 2, ops: ['Sí, porque es muy alta', 'No, nunca', 'Con eso solo no se sabe'], err: { 0: 'Puede haber una tercera variable, aunque la correlación sea altísima.', 1: 'Puede ser que sí. La correlación no alcanza para decidirlo.' } },
    { t: 'causa', q: '¿Para qué sirve el sorteo en un experimento?', ok: 1, ops: ['Para que sea divertido', 'Para repartir parejo las demás variables', 'Para que los grupos tengan la misma cantidad'], err: { 0: 'Tiene una razón: evita que los grupos se diferencien en otra cosa.', 2: 'Eso se puede lograr sin sorteo.' } },
    { t: 'enganan', q: 'En un gráfico, una barra es el triple de alta que otra. ¿Qué mirás antes de creerlo?', ok: 0, ops: ['En qué número empieza el eje', 'El ancho de las barras', 'El título'], err: { 1: 'Si las barras tienen el mismo ancho, eso no cambia la comparación.', 2: 'El título puede decir cualquier cosa. Los números están en el eje.' } },
    { t: 'enganan', q: '"Los accidentes en la planta aumentaron un 100 %." ¿Qué falta saber?', ok: 2, ops: ['Nada: es una duplicación enorme', 'Si el porcentaje está bien redondeado', 'De cuántos a cuántos pasaron'], err: { 0: 'Pasar de 1 a 2 también es un 100 %.', 1: 'El redondeo no cambia la idea. Falta el tamaño.' } }
  ],

  examen: [
    {
      temas: ['nube'], q: [`Datos: ${lista([1, 2, 4, 5], [4, 7, 6, 11])}.`, ['Encontrá el centro de la nube.', 'Calculá la covarianza y decí qué significa su signo.']],
      res: [`<b>a)</b> ${M(`${f(12, 4)} = 3`)} y ${M(`${f(28, 4)} = 7`)}: ${M(par(3, 7))}.`, `<b>b)</b> Productos: ${M('−2 · (−3) = 6')}, ${M('−1 · 0 = 0')}, ${M('1 · (−1) = −1')} y ${M('2 · 4 = 8')}. Suman 13: ${M(`${f(13, 4)} = 3,25`)}. Tienden a crecer juntas.`],
      si: 'Resta las medias, multiplica y promedia.', no: 'Multiplicar los datos sin restar las medias.'
    },
    {
      temas: ['corr'], q: [`Volvé a los datos del ejercicio 1: ${M('(1; 4), (2; 7), (4; 6)')} y ${M('(5; 11)')}. La varianza de ${x} es 2,5 y la de ${y}, 6,5.`, ['Calculá la correlación con dos decimales.', `Si ${y} se mide en otra unidad, 10 veces más chica, ¿cuánto da la correlación?`]],
      res: [`<b>a)</b> ${M(`${f('3,25', `${raiz('2,5')} · ${raiz('6,5')}`)} ≈ 0,81`)}.`, '<b>b)</b> Lo mismo: la covarianza y el desvío se multiplican los dos por 10.'],
      si: 'Usa los desvíos, no las varianzas.', no: 'Dividir 3,25 por 2,5 y por 6,5.'
    },
    {
      temas: ['recta', 'usar'], q: [`Seguí con los mismos datos: ${M('(1; 4), (2; 7), (4; 6)')} y ${M('(5; 11)')}.`, ['Encontrá la recta de mínimos cuadrados.', `¿Qué anticipa para ${M(`${x} = 3`)}? ¿Cuál es el error del dato ${M(par(5, 11))}?`, `¿Conviene usarla para ${M(`${x} = 60`)}?`]],
      res: [`<b>a)</b> Pendiente ${M(`${f('3,25', '2,5')} = 1,3`)}. Pasa por ${M(par(3, 7))}: ${M(`${y} = 1,3${x} + 3,1`)}.`, `<b>b)</b> 7, porque es el centro. En 5 anticipa 9,6: el error es ${M('11 − 9,6 = 1,4')}.`, '<b>c)</b> No hay garantía: los datos van de 1 a 5. Sería extrapolar.'],
      si: 'Usa el centro y la pendiente, y avisa que 60 está lejos.', no: 'Dar una recta que no pasa por el centro.'
    },
    {
      temas: ['usar'], q: [`Dos rectas anticipan el consumo de agua. La primera usa la temperatura, con ${M(`${r_} = 0,9`)}. La segunda, el día del mes, con ${M(`${r_} = −0,2`)}.`, ['¿Qué porcentaje de los errores al cuadrado reduce cada una?', '¿Cuál usarías?']],
      res: ['<b>a)</b> 81 % y 4 %.', '<b>b)</b> La primera. La segunda casi no mejora frente a anticipar siempre la media.'],
      si: 'Eleva las correlaciones al cuadrado.', no: 'Contestar 90 % y −20 %.'
    },
    {
      temas: ['causa'], q: ['En una ciudad, los días con más gente en bicicleta hay menos personas en el médico por resfríos.', ['Da dos explicaciones distintas.', '¿Cómo se podría saber si la bicicleta evita resfríos?']],
      res: ['<b>a)</b> El clima: los días lindos hay más bicicletas y menos resfríos. O al revés: quien está resfriado no sale en bicicleta. También puede ser que la bicicleta ayude.', '<b>b)</b> Con un experimento: sortear quiénes van en bicicleta durante un tiempo y comparar.'],
      si: 'Propone una tercera variable o la causa al revés, y un sorteo.', no: 'Afirmar que la bicicleta evita resfríos porque los números lo muestran.'
    },
    {
      temas: ['corr', 'nube'], q: ['Decí si es verdadero o falso y explicá.', ['Una covarianza de 500 muestra una relación más fuerte que una de 2.', 'Con correlación 0, las variables no tienen ninguna relación.', 'Una correlación puede dar 1,3.']],
      res: ['<b>a)</b> Falso: depende de las unidades. Hay que comparar correlaciones.', '<b>b)</b> Falso: puede haber una relación curva.', '<b>c)</b> Falso: está entre −1 y 1. Hay un error de cuenta.'],
      si: 'Da una razón en cada caso.', no: 'Contestar sin explicar.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[11].resumen = {
  nube: [
    ['El centro', 'Es el punto que tiene la media de cada variable.', '(3; 10), (5; 9), (7; 5) y (9; 4): el centro es (6; 7).', '', ''],
    ['Covarianza', 'En cada dato, multiplicá las dos diferencias con las medias. La covarianza es la media de esos productos.', '{[−9 − 2 − 2 − 9/4] = −5,5}', '', 'Importa el signo: positivo, crecen juntas; negativo, una sube y la otra baja.']
  ],
  corr: [
    ['Correlación', 'Es la covarianza sin unidad: se divide por los dos desvíos. Dice cuánto se parece la nube a una recta.', '{[−5,5/√(5) · √(6,5)] ≈ −0,96}', 'Covarianza dividida por el producto de los desvíos.<br>{−1 ≤ r ≤ 1}', 'Cerca de 1 o de −1, casi alineados. Cerca de 0, una recta inclinada no ayuda.']
  ],
  recta: [
    ['La mejor recta', 'Es la que tiene menor suma de errores al cuadrado. Pasa por el centro de la nube.', 'Pendiente {[−5,5/5] = −1,1}, por (6; 7):<br>{y = −1,1x + 13,6}', 'Pendiente: covarianza dividida por la varianza de {x}.', 'Se divide por la varianza de la variable con la que anticipás.']
  ],
  usar: [
    ['Cuánto mejora', 'La correlación al cuadrado dice qué parte de los errores al cuadrado se reduce, frente a anticipar siempre la media.', 'Con {r = −0,96} se reduce cerca del 93 %. Con 0,5, solo el 25 %.', '', ''],
    ['Hasta dónde', 'La recta sirve cerca de los datos. Lejos es extrapolar: no hay garantía.', 'Con datos entre 3 y 9 cuadras, para 15 anticipa −2,9 viajes.', '', '']
  ],
  causa: [
    ['Acompañar no es causar', 'Dos cosas pueden crecer juntas porque una tercera las hace crecer.', 'Calzado y lectura: las dos crecen con la edad.', '', 'También puede ser al revés, o casualidad. Para probar una causa se hace un experimento con sorteo.']
  ],
  enganan: [
    ['El eje recortado', 'En las barras se comparan alturas. Si el eje no empieza en 0, la diferencia parece mayor.', 'De 60 a 66 hay un 10 %. Con el eje desde 58, la segunda barra se ve 4 veces más alta.', '', ''],
    ['Qué preguntar', 'De cuántos a cuántos, a quiénes se les preguntó y desde cuándo se cuenta.', 'Pasar de 1 a 2 es subir un 100 %.', '', 'Los datos pueden ser verdaderos y la impresión, no.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[11].figs = { nube: 1, corr: 0, recta: 0, usar: 1, causa: 0, enganan: 0 };
