// Capítulo 7. Vectores y rectas
CAPS[7] = (() => {
const f = fr, t = '<i>t</i>', s = '<i>s</i>', y = '<i>y</i>', u = vec('u'), v = vec('v'), M = m;
const paramet = (a, b, c, d, l = t) => `${par(a, b)} + ${l}${par(c, d)}`;
const TER = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17]];
return {
  num: 7, titulo: 'Vectores y rectas: ángulos y distancias', corto: 'vectores y rectas', neg: true,
  mapa: [['vector'], ['parametro', 'escalar'], ['cruce', 'distancia']],
  fuera: 'Quedan fuera la prueba del paralelogramo de los puntos medios (sección 1.1, páginas 110 y 111) y la deducción de la fórmula de la distancia (sección 4, páginas 118 y 119): si entran, estudialas del libro.',
  previo: 'Este capítulo usa la distancia entre dos puntos con coordenadas (Matemática 3, capítulo 8) y la recta con su pendiente (Matemática 2, capítulo 6).',
  pregunta: 'si las rutas de dos barcos se cruzan, ¿los barcos chocan?',

  temas: [
    {
      id: 'vector', t: 'Vectores en el plano', sec: 'Sección 1', pag: '109 a 111', antes: [],
      meta: 'Describir un desplazamiento con un vector, sumar vectores y calcular su módulo.',
      esencial: [
        ['Un vector es un par que dice cuánto se avanza y cuánto se sube.', `${M(par(5, -2))}: 5 a la derecha y 2 hacia abajo.`],
        [`Para ir de ${M('A')} a ${M('B')}, restá las coordenadas: las de ${M('B')} menos las de ${M('A')}.`, ''],
        ['Se suman coordenada por coordenada.', 'En el dibujo, una flecha a continuación de la otra.'],
        ['El módulo es el largo de la flecha.', `Sale con Pitágoras: ${M(`|${par(A, B)}| = ${raiz(`${pot(A, 2)} + ${pot(B, 2)}`)}`)}.`],
        ['Dos vectores son paralelos si uno es el otro multiplicado por un número.', 'Si el número es negativo, tienen sentidos contrarios.']
      ],
      fig: () => ejes({ ex: [0, 7, 1], ey: [0, 5, 1], igual: 1, rectas: [[0, 0, 4.85, .97, 'g', 1], [5, 1, 5.95, 3.86, 'g', 1], [0, 0, 5.87, 3.9, 'g', 1], [0, 0, 1, 3, 'eje'], [1, 3, 6, 4, 'eje']], textos: [[2.8, .25, 'u'], [5.85, 2.2, 'v'], [2.4, 2.1, 'u + v']], rot: 'El vector u = (5; 1) y, a continuación, v = (1; 3). La suma va del comienzo al final y es (6; 4)' }),
      ejemplo: {
        t: `¿Qué vector va de ${par(-2, 3)} a ${par(4, -5)}? ¿Cuánto mide?`,
        pasos: [
          ['4 − (−2) = 6', 'Primera coordenada: llegada menos salida.'],
          ['−5 − 3 = −8', 'Segunda coordenada.'],
          [par(6, -8), '6 a la derecha y 8 hacia abajo.'],
          [`${raiz('6² + (−8)²')} = ${raiz(100)} = 10`, 'El módulo, con Pitágoras.']
        ]
      },
      cuidado: 'El módulo de una suma casi nunca es la suma de los módulos. Solo pasa si los vectores tienen la misma dirección y el mismo sentido.',
      videos: [['puntos-medios', 'El cuadrilátero del Conejo']],
      ej: [
        {
          tipo: 'num', ini: [3, -1, -2, 6], rnd: () => { let l; do l = [azar(-7, 7), azar(-7, 7), azar(-7, 7), azar(-7, 7)]; while (l[0] === l[2] || l[1] === l[3]); return l; },
          make: (a, b, c, d) => ({
            q: `¿Qué vector va de ${M(par(a, b))} a ${M(par(c, d))}?`, r: [c - a, d - b], rot: ['Primera', 'Segunda'],
            pistas: ['¿De dónde sale y a dónde llega?', `Llegada menos salida. La primera es ${M(`${n(c)} − ${p(a)}`)}.`],
            err: [[[a - c, b - d], 'Ese es el vector de vuelta. Va llegada menos salida.'], [[a + c, b + d], 'Sumaste. Hay que restar.']].filter(z => z[0][0] !== c - a || z[0][1] !== d - b),
            por: M(`(${n(c)} − ${p(a)}; ${n(d)} − ${p(b)}) = ${par(c - a, d - b)}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [4, -3, -1, 2, 3], rnd: () => { let l; do l = [azar(-6, 6), azar(-6, 6), azar(-5, 5), azar(-5, 5), azar(2, 4)]; while (!l[2] || !l[3] || (l[0] === 3 && l[1] === -2)); return l; },
          make: (a, b, c, d, k) => ({
            q: `Calculá ${M(`${par(a, b)} + ${k}${par(c, d)}`)}.`, r: [a + k * c, b + k * d], rot: ['Primera', 'Segunda'],
            pistas: ['Primero multiplicá el segundo vector.', `${M(`${k}${par(c, d)} = ${par(k * c, k * d)}`)}. Ahora sumá coordenada por coordenada.`],
            err: [[[a + c, b + d], `Ahora hay que multiplicar por ${k}.`], [[a + k * c, b + d], `El ${k} multiplica las dos coordenadas.`]],
            por: M(`${par(a, b)} + ${par(k * c, k * d)} = ${par(a + k * c, b + k * d)}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [-9, 12, 15], rnd: () => { const [a, b, c] = elegir(...TER), k = elegir(1, 1, 2, 3), g = elegir(1, -1), l = elegir(1, -1); return a * k === 5 && g < 0 && l > 0 ? [9, 12, 15] : [g * a * k, l * b * k, c * k]; },
          make: (a, b, c) => ({
            q: `Calculá el módulo de ${M(par(a, b))}.`, r: c,
            pistas: ['Las coordenadas son los catetos de un triángulo rectángulo.', `${M(`${pot(a, 2)} + ${pot(b, 2)} = ${n(c * c)}`)}.`],
            err: [[Math.abs(a) + Math.abs(b), 'No se suman los catetos: es la hipotenusa.'], [c * c, 'Ahora sacá la raíz.'], [Math.abs(a + b), 'Hay que elevar al cuadrado antes de sumar.']],
            por: M(`${raiz(c * c)} = ${c}`) + '.'
          })
        },
        {
          tipo: 'op', ini: [0, 3, -2, -3], rnd: () => { let a, b; do { a = azar(-5, 5); b = azar(-5, 5); } while (!a || !b); return [azar(0, 2), a, b, azar(2, 4)]; },
          make: (z, a, b, k) => { const q = Math.abs(k), W = [[-q * a, -q * b], [q * a, q * b], [q * a, q * b + 1]][z], G = [`Uno es el otro por ${n(-q)}: misma dirección y sentidos contrarios.`, `Uno es el otro por ${q}: misma dirección y mismo sentido.`, `Para pasar de ${n(a)} a ${n(q * a)} se multiplica por ${q}, pero ${M(`${q} · ${p(b)} = ${n(q * b)}`)}, no ${n(q * b + 1)}.`]; return {
            q: `¿Cómo son ${M(par(a, b))} y ${M(par(...W))}?`, ok: z, ops: ['Paralelos, de sentidos contrarios', 'Paralelos, del mismo sentido', 'No son paralelos'],
            pistas: ['¿Se puede pasar de uno al otro multiplicando por un número?', 'Tiene que servir el mismo número para las dos coordenadas.'],
            err: [0, 1, 2].filter(i => i !== z).map(i => [i, G[z]]), por: G[z]
          }; }
        },
        {
          tipo: 'num', ini: [-1, 0, 4, 2, 5, 6], rnd: () => { let l; do { l = Array.from({ length: 6 }, () => azar(-6, 7)); } while ((l[2] - l[0]) * (l[5] - l[1]) === (l[3] - l[1]) * (l[4] - l[0])); return l; },
          make: (a, b, c, d, e, g) => ({
            q: `${M(`A = ${par(a, b)}`)}, ${M(`B = ${par(c, d)}`)} y ${M(`C = ${par(e, g)}`)} son vértices del paralelogramo ABCD. Encontrá D.`, r: [a + e - c, b + g - d], rot: ['Primera', 'Segunda'],
            pistas: ['El lado que va de A a D es paralelo e igual al que va de B a C.', `De B a C hay que avanzar ${M(par(e - c, g - d))}. Hacé lo mismo desde A.`],
            err: [[[e - c, g - d], 'Ese es el desplazamiento de B a C. Ahora hay que aplicarlo desde A.'], [[a + c - e, b + d - g], 'Ese es el vector de C a B: va al revés.']].filter(z => z[0][0] !== a + e - c || z[0][1] !== b + g - d),
            por: M(`${par(a, b)} + ${par(e - c, g - d)} = ${par(a + e - c, b + g - d)}`) + '.'
          })
        },
        {
          tipo: 'txt', q: `Una flecha va de ${M(par(1, 1))} a ${M(par(3, 5))} y otra, de ${M(par(-4, 0))} a ${M(par(-2, 4))}. ¿Son el mismo vector?`,
          modelo: 'Sí. Las dos avanzan 2 y suben 4: son el vector (2; 4). Tienen igual módulo, dirección y sentido. El lugar donde se dibujan no cambia el desplazamiento.',
          mirar: ['Calcula los dos vectores.', 'Dice que el lugar no importa.']
        }
      ]
    },
    {
      id: 'parametro', t: 'Ecuaciones de la recta', sec: 'Sección 2', pag: '111 a 113', antes: ['vector'],
      meta: 'Escribir una recta con un parámetro y pasar de una forma a otra.',
      esencial: [
        ['Una recta queda determinada por un punto y una dirección.', `Se parte del punto y se avanza ${t} veces el vector.`],
        [`${M(`(${x}; ${y}) = ${par(1, 5)} + ${t}${par(3, -2)}`)}`, `Cada valor de ${t} da un punto. Los negativos van hacia atrás.`],
        [`Un punto está en la recta si el mismo ${t} sirve para las dos coordenadas.`, ''],
        [`Al eliminar ${t} queda la forma general, ${M('<i>ax</i> + <i>by</i> = <i>c</i>')}.`, 'Es la más cómoda para controlar si un punto está.'],
        [`En ${M(`${y} = <i>mx</i> + <i>b</i>`)}, una dirección es ${M(par(1, '<i>m</i>'))}.`, `Al avanzar 1 se sube <i>m</i>.`]
      ],
      fig: () => ejes({ ex: [-3, 8, 1], ey: [0, 8, 2], alto: 190, rectas: [[-3, 23 / 3, 8, 1 / 3, 'gr'], [1, 5, 3.8, 3.13, 'g', 1]], puntos: [[-2, 7, 't = −1'], [1, 5, 't = 0'], [4, 3, 't = 1'], [7, 1, 't = 2', 2, -10]], rot: 'Recta que pasa por (1; 5) con dirección (3; −2). Están marcados los puntos con t = −1, 0, 1 y 2' }),
      ejemplo: {
        t: `Forma general de ${paramet(1, 5, 3, -2)}`,
        pasos: [
          [`${x} = 1 + 3${t}<br>${y} = 5 − 2${t}`, 'Separamos las coordenadas.'],
          [`2${x} = 2 + 6${t}<br>3${y} = 15 − 6${t}`, `Multiplicamos para igualar los términos con ${t}.`],
          [`2${x} + 3${y} = 17`, 'Sumamos: el parámetro se cancela.'],
          ['2 · 4 + 3 · 3 = 17', `Control con el punto de ${M(`${t} = 1`)}, que es ${M(par(4, 3))}.`]
        ]
      },
      cuidado: 'Una misma recta se puede escribir de muchas maneras: con otro punto de partida o con una dirección paralela.',
      videos: [['recta-con-parametro', 'Un punto y una dirección']],
      ej: [
        {
          tipo: 'num', ini: [3, -1, -2, 5, 4], rnd: () => { let l; do l = [azar(-6, 6), azar(-6, 6), azar(-5, 5), azar(-5, 5), elegir(-3, -2, 2, 3, 4, 5)]; while (!l[2] || !l[3]); return l; },
          make: (a, b, c, d, k) => ({
            q: `¿Qué punto de la recta ${M(paramet(a, b, c, d))} corresponde a ${M(`${t} = ${n(k)}`)}?`, r: [a + k * c, b + k * d], rot: [x, y],
            pistas: [`Multiplicá la dirección por ${n(k)}.`, `Desde ${M(par(a, b))} avanzás ${M(par(k * c, k * d))}.`],
            err: [[[k * c, k * d], 'Ahora hay que sumar el punto de partida.'], [[k * a + c, k * b + d], `El ${n(k)} multiplica la dirección, no el punto.`]].filter(z => z[0][0] !== a + k * c || z[0][1] !== b + k * d),
            por: M(`${par(a, b)} + ${par(k * c, k * d)} = ${par(a + k * c, b + k * d)}`) + '.'
          })
        },
        {
          tipo: 'op', ini: [1, 2, 1, 3, -1, 4], rnd: () => { let c, d; do { c = azar(1, 5); d = azar(-4, 4); } while (!d); return [azar(0, 1), azar(-5, 5), azar(-5, 5), c, d, azar(2, 6)]; },
          make: (z, a, b, c, d, k) => { const X = a + k * c, Y = b + k * d + z, G = z ? `La primera coordenada pide ${M(`${t} = ${k}`)}, pero ahí la segunda es ${n(b + k * d)}, no ${n(Y)}.` : `Con ${M(`${t} = ${k}`)} salen las dos coordenadas.`; return {
            q: `¿${M(par(X, Y))} está en la recta ${M(paramet(a, b, c, d))}?`, ok: z, ops: ['Sí', 'No'],
            pistas: [`¿Qué ${t} hace falta para que la primera coordenada sea ${n(X)}?`, `Con ese mismo ${t}, ¿cuánto da la segunda?`],
            err: [[1 - z, G]], por: G
          }; }
        },
        {
          tipo: 'num', ini: [2, 1, 5, 2], rnd: () => { let l; do l = [azar(-5, 6), azar(-5, 6), azar(1, 6), azar(1, 6)]; while (mcd(l[2], l[3]) > 1); return l; },
          make: (a, b, c, d) => ({
            q: `Al eliminar ${t} en ${M(paramet(a, b, c, -d))} queda ${M(`${rec(d, c)} = <i>c</i>`)}. ¿Cuánto vale <i>c</i>?`, r: d * a + c * b,
            pistas: ['Todos los puntos de la recta cumplen la ecuación. ¿Conocés alguno?', `Reemplazá ${M(par(a, b))}.`],
            err: [[c * a + d * b, `Cruzaste los números: ${d} multiplica a ${x} y ${c}, a ${y}.`]].filter(z => z[0] !== d * a + c * b),
            por: `${M(`${d} · ${p(a)} + ${c} · ${p(b)} = ${n(d * a + c * b)}`)}. El término con ${t} se cancela.`
          })
        },
        {
          tipo: 'num', ini: [2, 3, 5, 9], rnd: () => { let a, b, k, r; do { a = azar(-4, 5); b = azar(-6, 6); k = azar(1, 4); r = azar(-4, 4); } while (!r); return [a, b, a + k, b + k * r]; },
          make: (a, b, c, d) => { const k = (d - b) / (c - a), q = b - k * a; return {
            q: `Escribí la recta que pasa por ${M(par(a, b))} y ${M(par(c, d))} como ${M(`${y} = <i>mx</i> + <i>b</i>`)}.`, r: [k, q], rot: ['<i>m</i>', '<i>b</i>'],
            pistas: ['Restá los puntos: esa es una dirección.', `La dirección es ${M(par(c - a, d - b))}. ¿Cuánto sube al avanzar 1?`],
            err: [[[k, b], `${n(b)} es la altura en ${n(a)}, no en 0.`]].filter(z => a && z[0][1] !== q),
            por: `${M(`<i>m</i> = ${f(d - b, c - a)} = ${n(k)}`)}. Con ${M(par(a, b))}: ${M(`<i>b</i> = ${n(b)} − ${p(k)} · ${p(a)} = ${n(q)}`)}.`
          }; }
        },
        {
          tipo: 'txt', q: `¿Son la misma recta ${M(paramet(0, 2, 1, 3))} y ${M(paramet(2, 8, -2, -6))}? ¿Cómo lo controlás?`,
          modelo: 'Sí. Las direcciones son paralelas: (−2; −6) es (1; 3) por −2. Y (2; 8) está en la primera, con t = 2: 0 + 2 = 2 y 2 + 6 = 8. Tienen la misma dirección y un punto en común.',
          mirar: ['Compara las direcciones.', 'Controla que un punto de una esté en la otra.']
        }
      ]
    },
    {
      id: 'escalar', t: 'Perpendiculares y ángulos', sec: 'Sección 3', pag: '114 a 118', antes: ['vector'],
      meta: 'Usar el producto escalar para reconocer ángulos rectos y calcular cualquier ángulo entre dos vectores.',
      esencial: [
        ['El producto escalar es un número: primera por primera más segunda por segunda.', `${M(`${par(A, B)} · ${par('<i>c</i>', '<i>d</i>')} = <i>ac</i> + <i>bd</i>`)}`],
        ['Si da 0, los vectores son perpendiculares.', 'Y al revés: si son perpendiculares, da 0. Vale para vectores no nulos.'],
        ['El signo dice qué ángulo es.', 'Positivo, agudo. Negativo, obtuso.'],
        ['Dividido por los dos módulos, da el coseno del ángulo.', M(`cos θ = ${f(`${u} · ${v}`, `|${u}| · |${v}|`)}`)],
        [`${M(par(A, B))} es perpendicular a la recta ${M('<i>ax</i> + <i>by</i> = <i>c</i>')}.`, `Una dirección de la recta es ${M(par('−<i>b</i>', A))}.`]
      ],
      fig: () => ejes({ ex: [-2, 4, 1], ey: [0, 5, 1], igual: 1, rectas: [[0, 0, 1.94, 3.88, 'g', 1], [0, 0, -.95, 2.86, 'g', 1]], textos: [[2.45, 4.1, '(2; 4)'], [-1.35, 3.2, '(−1; 3)'], [.12, 1.15, '45°']], rot: 'Los vectores (2; 4) y (−1; 3) desde el origen forman un ángulo de 45 grados' }),
      ejemplo: {
        t: `¿Qué ángulo forman ${par(2, 4)} y ${par(-1, 3)}?`,
        pasos: [
          ['2 · (−1) + 4 · 3 = 10', 'Producto escalar. Es positivo: el ángulo es agudo.'],
          [`${raiz('4 + 16')} = ${raiz(20)}<br>${raiz('1 + 9')} = ${raiz(10)}`, 'Los módulos.'],
          [`cos θ = ${f(10, raiz(200))}`, `${M(`${raiz(20)} · ${raiz(10)} = ${raiz(200)}`)}, que es ${M(`10${raiz(2)}`)}.`],
          [`cos θ = ${f(1, raiz(2))} ≈ 0,7071`, 'Simplificamos.'],
          ['θ = 45°', 'El ángulo con ese coseno.']
        ]
      },
      cuidado: 'El producto escalar es un número, no un vector. No escribas el resultado como un par.',
      videos: [['producto-escalar', 'Un número que mide ángulos']],
      ej: [
        {
          tipo: 'num', ini: [5, -2, 3, 4], rnd: () => { let l; do l = Array.from({ length: 4 }, () => azar(-7, 7)); while (l.includes(0)); return l; },
          make: (a, b, c, d) => ({
            q: `Calculá ${M(`${par(a, b)} · ${par(c, d)}`)}.`, r: a * c + b * d,
            pistas: ['Primera por primera, segunda por segunda.', `Sumá ${n(a * c)} y ${n(b * d)}.`],
            err: [[a * d + b * c, 'Cruzaste las coordenadas.'], [(a + b) * (c + d), 'No se suman las coordenadas de cada vector antes.']].filter(z => z[0] !== a * c + b * d),
            por: M(`${n(a)} · ${p(c)} + ${p(b)} · ${p(d)} = ${n(a * c + b * d)}`).replace('"m">−', '"m">−') + '.'
          })
        },
        {
          tipo: 'num', ini: [6, 4, -3], rnd: () => { let b, c, d; do { b = azar(-8, 8); c = azar(-6, 6); d = azar(-6, 6); } while (!b || !c || !d || (b === 6 && c === 4 && d === -2)); return [b, c, d]; },
          make: (b, c, d) => { const g = c < 0 ? 1 : -1, R = F(g * b * d, Math.abs(c)); return {
            q: `¿Para qué valor de <i>k</i> es ${M(par('<i>k</i>', b))} perpendicular a ${M(par(c, d))}?`, r: R,
            pistas: ['El producto escalar tiene que dar 0.', `${M(`${n(c)}<i>k</i>${mas(b * d)} = 0`)}.`.replace(/(>|−)1<i>k/, '$1<i>k')],
            err: [[F(-R.a, R.b), 'Revisá el signo al despejar.'], [F(b * c * Math.sign(d), Math.abs(d)), 'Con ese valor son paralelos.']],
            por: `${M(`<i>k</i> = ${R.b === 1 ? n(R.a) : simple(R.a, R.b)}`)}. Control: el producto escalar da 0.`
          }; }
        },
        {
          tipo: 'op', ini: [4, 1, -3, 5], rnd: () => { let a, b; do { a = azar(-6, 6); b = azar(-6, 6); } while (!a || !b); const z = azar(0, 2), c = azar(1, 3); return z === 1 ? [a, b, -b * c, a * c] : [a, b, azar(-6, 6) || 1, azar(-6, 6) || 2]; },
          make: (a, b, c, d) => { const e = a * c + b * d, ok = e < 0 ? 0 : e ? 2 : 1, G = `El producto escalar da ${n(e)}: ${e < 0 ? 'negativo, ángulo obtuso' : e ? 'positivo, ángulo agudo' : 'los vectores son perpendiculares'}.`; return {
            q: `Sin calcularlo, ¿cómo es el ángulo entre ${M(par(a, b))} y ${M(par(c, d))}?`, ok, ops: ['Obtuso', 'Recto', 'Agudo'],
            pistas: ['¿Qué número da información sobre el ángulo?', 'Calculá el producto escalar y mirá su signo.'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'num', ini: [5, 1, 45], rnd: () => { let a, b; do { a = azar(1, 6); b = azar(-5, 5); } while (Math.abs(a) === Math.abs(b) || !b || (a === 3 && b === 1)); return [a, b, elegir(45, 90, 135)]; },
          make: (a, b, g) => { const [c, d] = g === 45 ? [a - b, a + b] : g === 90 ? [-b, a] : [-a - b, a - b], e = a * c + b * d, M1 = a * a + b * b, M2 = c * c + d * d; return {
            q: `¿Qué ángulo forman ${M(par(a, b))} y ${M(par(c, d))}? Usá la calculadora si hace falta.`, r: g, u: '°',
            pistas: [`El producto escalar da ${n(e)}. ¿Agudo, recto u obtuso?`, `Dividilo por los módulos: ${M(`${raiz(M1)} · ${raiz(M2)}`)}. Eso es el coseno.`],
            err: [[180 - g, 'Revisá el signo del producto escalar.']].filter(() => g !== 90),
            por: g === 90 ? 'El producto escalar da 0: es recto.' : `El coseno es ${M(f(e, raiz(M1 * M2)))}, cerca de ${n(red(e / Math.sqrt(M1 * M2), 4))}. El ángulo es ${g}°.`
          }; }
        },
        {
          tipo: 'num', ini: [7, 2, 9], rnd: () => { let a, b; do { a = azar(1, 8); b = azar(-8, 8); } while (!b || (a === 2 && b === -5) || (a === 3 && b === 4)); return [a, b, azar(1, 20)]; },
          make: (a, b, c) => ({
            q: `El vector ${M(par(Math.abs(b), '<i>k</i>'))} es una dirección de la recta ${M(`${rec(a, b)} = ${c}`)}. ¿Cuánto vale <i>k</i>?`, r: b > 0 ? -a : a,
            pistas: ['¿Qué vector es perpendicular a la recta? Mirá los coeficientes.', `Tiene que ser perpendicular a ${M(par(a, b))}.`],
            err: [[b > 0 ? a : -a, 'Con ese signo el producto escalar no da 0.']],
            por: `${M(`${a} · ${Math.abs(b)} + ${p(b)} · ${p(b > 0 ? -a : a)} = 0`)}: es perpendicular a ${M(par(a, b))}.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué ${M(par(A, B))} y ${M(par('−<i>b</i>', A))} son siempre perpendiculares?`,
          modelo: 'Porque su producto escalar es a · (−b) + b · a, que siempre da 0. El segundo es el primero girado un cuarto de vuelta, y mide lo mismo.',
          mirar: ['Hace la cuenta con letras.', 'Dice que da 0.']
        }
      ]
    },
    {
      id: 'cruce', t: 'Intersección de dos trayectorias', sec: 'Sección 2.1', pag: '113 y 114', antes: ['parametro'],
      meta: 'Encontrar dónde se cruzan dos caminos y decidir si los móviles se encuentran.',
      esencial: [
        ['Cada móvil tiene su propio reloj.', `Usá ${t} para uno y ${s} para el otro.`],
        ['Para encontrar el cruce, igualá las coordenadas.', 'Queda un sistema de dos ecuaciones.'],
        [`Si ${M(`${t} = ${s}`)}, los dos pasan a la vez: se encuentran.`, 'Si son distintos, los caminos se cruzan, pero cada uno pasa en otro momento.']
      ],
      fig: () => ejes({ ex: [0, 15, 3], ey: [0, 12, 2], alto: 200, rectas: [[0, 0, 15, 10, 'gr'], [14, 2, 10.67, 12, 'eje']], puntos: [[3, 2, '1', -2, -10], [6, 4, '2', -2, -10], [9, 6, '3', -2, -10], [12, 8, '', 9, 0], [14, 2, '0', 8, 4, 1], [13, 5, '1', 8, 4, 1]], textos: [[12.9, 7.4, '4 y 2', 'f izq']], rot: 'Dos caminos que se cruzan en (12; 8). Uno llega en el minuto 4 y el otro, en el minuto 2' }),
      ejemplo: {
        t: `Un dron: ${paramet(0, 0, 3, 2)}. Otro: ${paramet(14, 2, -1, 3, s)}. ¿Se encuentran?`,
        pasos: [
          [`3${t} = 14 − ${s}<br>2${t} = 2 + 3${s}`, 'Igualamos cada coordenada.'],
          [`${s} = 14 − 3${t}`, 'Despejamos en la primera.'],
          [`2${t} = 2 + 3(14 − 3${t})`, `Reemplazamos: ${M(`11${t} = 44`)}.`],
          [`${t} = 4 y ${s} = 2`, 'Los tiempos de cada uno.'],
          [par(12, 8), 'Los caminos se cruzan ahí. Pero uno pasa a los 4 minutos y el otro, a los 2: no se encuentran.']
        ]
      },
      cuidado: `Si usás la misma letra para los dos, solo buscás encuentros. Podés concluir que los caminos no se cruzan cuando sí lo hacen.`,
      videos: [['cruce-o-encuentro', 'Cruzarse no es encontrarse']],
      ej: [
        {
          tipo: 'num', ini: [2, 1, 1, -1, 3, 4], rnd: () => { let a, b, c, d; do { a = azar(1, 4); b = azar(-3, 4); c = azar(-3, 4); d = azar(-3, 4); } while (a * d === b * c || !b || !c || !d); return [a, b, c, d, azar(1, 6), azar(1, 6)]; },
          make: (a, b, c, d, i, j) => { const X = a * i - c * j, Y = b * i - d * j; return {
            q: `Un camino es ${M(paramet(0, 0, a, b))} y el otro, ${M(paramet(X, Y, c, d, s))}. ¿Con qué valores de ${t} y ${s} se cruzan?`, r: [i, j], rot: [t, s],
            pistas: ['Igualá las dos primeras coordenadas, y después las dos segundas.', `${M(`${rec(a, 0, t)} = ${X ? n(X) + (c < 0 ? ' − ' : ' + ') + rec(Math.abs(c), 0, s) : rec(c, 0, s)}`)} y ${M(`${rec(b, 0, t)} = ${Y ? n(Y) + (d < 0 ? ' − ' : ' + ') + rec(Math.abs(d), 0, s) : rec(d, 0, s)}`)}.`],
            err: [[[j, i], 'Los valores están al revés.']].filter(() => i !== j),
            por: `En los dos caminos sale ${M(par(a * i, b * i))}. ${i === j ? 'Con el mismo tiempo: se encuentran.' : 'Son tiempos distintos: se cruzan sin encontrarse.'}`
          }; }
        },
        {
          tipo: 'op', ini: [5, 3], rnd: () => { const i = azar(1, 9); return [i, Math.random() < .5 ? i : azar(1, 9)]; },
          make: (i, j) => { const ok = i === j ? 0 : 1, G = ok ? `Pasan por el mismo lugar, pero uno a los ${i} minutos y el otro, a los ${j}.` : 'Pasan por el mismo lugar y a la misma hora.'; return {
            q: `Dos bicis salen a la vez. Al igualar las coordenadas quedó ${M(`${t} = ${i}`)} y ${M(`${s} = ${j}`)}, en minutos. ¿Qué pasa?`, ok, ops: ['Se encuentran', 'Los caminos se cruzan, pero no se encuentran', 'Los caminos no se cruzan'],
            pistas: ['¿Qué mide cada letra?', '¿Pasan por el cruce en el mismo momento?'],
            err: [[1 - ok, G], [2, 'El sistema tiene solución: hay un punto en común.']], por: G
          }; }
        },
        {
          tipo: 'num', ini: [7, 4], rnd: () => { const j = azar(1, 6); return [j + azar(1, 6), j]; },
          make: (i, j) => ({
            q: `Una lancha llega al cruce de las rutas a los ${i} minutos y un velero, a los ${j}. Salieron a la vez. ¿Cuántos minutos más tarde tendría que haber salido el velero para encontrarse?`, r: i - j, u: 'min',
            pistas: ['¿Cuál llega primero?', 'Las dos llegadas tienen que coincidir.'],
            err: [[i, `Si saliera ${i} minutos más tarde, llegaría a los ${i + j}.`], [i + j, 'Hay que comparar los tiempos, no sumarlos.']],
            por: `Con ${i - j} de demora llega a los ${M(`${j} + ${i - j} = ${i}`)} minutos.`
          })
        },
        {
          tipo: 'num', ini: [3, 2, 4, 20, -4], rnd: () => { const T = azar(2, 6), a = azar(1, 6), b = azar(1, 6), c = azar(-5, 5), d = azar(-5, 5); return [a, b, T, T * (a - c) , T * (b - d)]; },
          make: (a, b, T, X, Y) => ({
            q: `Un dron sale de ${M(par(0, 0))} y avanza ${M(par(a, b))} por segundo. Otro sale a la vez de ${M(par(X, Y))}. ¿Qué tiene que avanzar por segundo para encontrarlo a los ${T} segundos?`, r: [a - X / T, b - Y / T], rot: ['Primera', 'Segunda'],
            pistas: [`¿Dónde está el primero a los ${T} segundos?`, `Está en ${M(par(a * T, b * T))}. ¿Qué vector va del segundo hasta ahí?`],
            err: [[[a * T - X, b * T - Y], `Ese es todo el recorrido. Ahora hay que dividir por ${T}.`]],
            por: `Tiene que recorrer ${M(par(a * T - X, b * T - Y))} en ${T} segundos: ${M(par(a - X / T, b - Y / T))} por segundo.`
          })
        },
        {
          tipo: 'txt', q: `Alguien igualó dos caminos usando ${t} en los dos. El sistema no tuvo solución y dijo: "los caminos no se cruzan". ¿Está bien?`,
          modelo: 'No se sabe. Con la misma letra buscó un momento en que los dos estén en el mismo lugar. Eso prueba que no se encuentran. Los caminos pueden cruzarse en momentos distintos: hay que usar un reloj para cada uno.',
          mirar: ['Distingue cruce de encuentro.', 'Dice que hacen falta dos letras.']
        }
      ]
    },
    {
      id: 'distancia', t: 'Distancia de un punto a una recta', sec: 'Sección 4', pag: '118 a 120', antes: ['escalar'],
      meta: 'Calcular la distancia de un punto a una recta por el camino más corto.',
      esencial: [
        ['El camino más corto es el perpendicular a la recta.', 'Cualquier otro es la hipotenusa de un triángulo rectángulo.'],
        [`Su dirección la dan los coeficientes: ${M(par(A, B))}.`, `Para la recta ${M('<i>ax</i> + <i>by</i> = <i>c</i>')}.`],
        ['Reemplazá el punto en la ecuación, restá, tomá el valor absoluto y dividí por el módulo de los coeficientes.', `Para ${M(par('<i>p</i>', '<i>q</i>'))}: ${M(f('|<i>ap</i> + <i>bq</i> − <i>c</i>|', raiz('<i>a</i>² + <i>b</i>²')))}.`],
        ['Si el punto está en la recta, da 0.', 'El numerador mide cuánto le falta para cumplir la ecuación.']
      ],
      fig: () => ejes({ ex: [-2, 12, 2], ey: [-2, 10, 2], igual: 1, rectas: [[-2, 5.5, 8, -2, 'gr'], [10, 9, 4, 1, 'g']], puntos: [[10, 9, '(10; 9)', -9, -4], [4, 1, '(4; 1)', -9, 14]], textos: [[7.7, 4.6, '10', 'f izq']], rot: 'La recta 3x + 4y = 16, el punto (10; 9) y el segmento perpendicular que llega a la recta en (4; 1), de largo 10' }),
      ejemplo: {
        t: `Distancia de ${par(10, 9)} a 3${x} + 4${y} = 16`,
        pasos: [
          ['3 · 10 + 4 · 9 − 16 = 50', 'Reemplazamos el punto y restamos 16.'],
          [`${raiz('3² + 4²')} = 5`, 'Módulo del vector de los coeficientes.'],
          [`${f(50, 5)} = 10`, 'La distancia.'],
          [`${par(10, 9)} − 2${par(3, 4)} = ${par(4, 1)}`, 'Control: retrocedemos 2 veces (3; 4), que mide 5.'],
          ['3 · 4 + 4 · 1 = 16', 'Ese punto está en la recta.']
        ]
      },
      cuidado: `Antes de usar la cuenta, escribí la recta como ${M('<i>ax</i> + <i>by</i> = <i>c</i>')}. ${M(`${y} = 2${x} + 7`)} es ${M(`2${x} − ${y} = −7`)}.`,
      videos: [['distancia-a-una-recta', 'El camino más corto a una recta']],
      ej: [
        {
          tipo: 'num', ini: [3, -4, 5, 7, 2, 3], rnd: () => { const [a, b, h] = elegir(...TER); return [a, elegir(1, -1) * b, h, azar(-6, 8), azar(-6, 8), azar(1, 20)]; },
          make: (a, b, h, P1, Q, c) => { const e = a * P1 + b * Q - c; return {
            q: `Calculá la distancia de ${M(par(P1, Q))} a la recta ${M(`${rec(a, b)} = ${c}`)}.`, r: F(Math.abs(e), h),
            pistas: ['Reemplazá el punto en el primer miembro y restá el segundo.', `Da ${n(e)}. Tomá el valor absoluto y dividí por ${M(raiz(`${a}² + ${p(b)}²`))}.`],
            err: [[F(e, h), 'Una distancia no puede ser negativa: falta el valor absoluto.'], [Math.abs(e), 'Ahora hay que dividir por el módulo de los coeficientes.'], [F(Math.abs(e + c), h), `Ahora hay que restar ${c}.`]].filter(z => (z[0].a ?? z[0]) !== Math.abs(e)|| typeof z[0] === 'number' && e),
            por: `${M(`${f(`|${n(e)}|`, h)}`)}${Math.abs(e) % h === 0 ? `, que es ${Math.abs(e) / h}` : ''}.${e ? '' : ' El punto está en la recta.'}`
          }; }
        },
        {
          tipo: 'num', ini: [6, 8, 10, 5, 45], rnd: () => { const [a, b, h] = elegir(...TER), c = azar(-10, 15); return [a, b, h, c, c + h * azar(1, 6)]; },
          make: (a, b, h, c, d) => ({
            q: `¿Qué distancia hay entre las paralelas ${M(`${rec(a, b)} = ${n(c)}`)} y ${M(`${rec(a, b)} = ${n(d)}`)}?`, r: (d - c) / h,
            pistas: ['Tomá un punto de una y medí hasta la otra.', `Un punto de la primera cumple ${M(`${rec(a, b)} = ${n(c)}`)}. Al restar ${n(d)} queda ${n(c - d)}.`],
            err: [[d - c, 'Ahora hay que dividir por el módulo de los coeficientes.']],
            por: M(`${f(d - c, h)} = ${n((d - c) / h)}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [3, 4, 5, 10], rnd: () => { const [a, b, h] = elegir(...TER.filter(z => mcd(z[0], z[1]) === 1)); return [a, b, h, azar(1, 12)]; },
          make: (a, b, h, k) => ({
            q: `¿A qué distancia del origen está la recta ${M(`${y} = ${f(a, b)}${x} + ${k}`)}?`, r: F(b * k, h),
            pistas: [`Multiplicá todo por ${b} y pasá a la forma general.`, `Queda ${M(`${rec(a, -b)} = ${n(-b * k)}`)}. El origen es ${M(par(0, 0))}.`],
            err: [[k, `${k} es la altura en el eje ${y}. No es el camino perpendicular.`], [F(k, h), `Ahora hay que multiplicar por ${b} también el ${k}.`]],
            por: `${M(f(b * k, h))}${b * k % h ? '' : `, que es ${b * k / h}`}.`
          })
        },
        {
          tipo: 'num', ini: [5, 12, 13, 3], rnd: () => [...elegir(...TER), azar(2, 9)],
          make: (a, b, h, d) => ({
            q: `La recta ${M(`${rec(a, b)} = <i>c</i>`)} está a ${d} unidades del origen, y <i>c</i> es positivo. ¿Cuánto vale <i>c</i>?`, r: h * d,
            pistas: ['Escribí la distancia del origen a esa recta.', `${M(`${f('<i>c</i>', h)} = ${d}`)}.`],
            err: [[d, `Falta el módulo de los coeficientes, ${h}.`]],
            por: `${M(`<i>c</i> = ${h} · ${d} = ${h * d}`)}. Con ${n(-h * d)} también está a esa distancia, del otro lado.`
          })
        },
        {
          tipo: 'txt', q: 'Para medir la distancia de un árbol a un alambrado recto, alguien mide en línea recta hasta el poste más cercano. ¿Es la distancia al alambrado?',
          modelo: 'Solo si ese camino es perpendicular al alambrado. Si no, el segmento hasta el poste es la hipotenusa de un triángulo rectángulo, y el camino perpendicular, un cateto, es más corto.',
          mirar: ['Nombra el camino perpendicular.', 'Compara cateto e hipotenusa.']
        }
      ]
    }
  ],

  diag: [
    { t: 'vector', q: `¿Qué vector va de ${M(par(1, 6))} a ${M(par(5, 4))}?`, ok: 1, ops: [M(par(-4, 2)), M(par(4, -2)), M(par(6, 10))], err: { 0: 'Ese es el de vuelta. Va llegada menos salida.', 2: 'Sumaste las coordenadas. Hay que restarlas.' } },
    { t: 'vector', q: `¿Cuánto mide el vector ${M(par(8, -6))}?`, ok: 2, ops: ['2', '14', '10'], err: { 0: 'No se suman las coordenadas: son catetos.', 1: 'No se suman los catetos. Falta Pitágoras.' } },
    { t: 'parametro', q: `¿Cuál es una dirección de la recta ${M(paramet(4, 1, 2, -7))}?`, ok: 0, ops: [M(par(2, -7)), M(par(4, 1)), M(par(6, -6))], err: { 1: `Ese es un punto: el de ${M(`${t} = 0`)}.`, 2: `Ese es otro punto: el de ${M(`${t} = 1`)}.` } },
    { t: 'parametro', q: `¿Cuál de estos puntos está en ${M(`2${x} + 5${y} = 20`)}?`, ok: 2, ops: [M(par(2, 5)), M(par(4, 2)), M(par(5, 2))], err: { 0: `Da ${M('2 · 2 + 5 · 5 = 29')}. Esos son los coeficientes.`, 1: `Da ${M('2 · 4 + 5 · 2 = 18')}.` } },
    { t: 'escalar', q: '¿Cuándo son perpendiculares dos vectores no nulos?', ok: 1, ops: ['Cuando tienen igual módulo', 'Cuando su producto escalar es 0', 'Cuando uno es el otro por −1'], err: { 0: 'El largo no dice nada del ángulo.', 2: 'Esos son opuestos: tienen la misma dirección.' } },
    { t: 'escalar', q: `¿Cuánto es ${M(`${par(3, -1)} · ${par(2, 5)}`)}?`, ok: 0, ops: ['1', M(par(6, -5)), '13'], err: { 1: 'Ahora hay que sumar los dos productos: el resultado es un número.', 2: 'Cruzaste las coordenadas.' } },
    { t: 'cruce', q: 'Los caminos de dos barcos se cruzan. ¿Chocan?', ok: 2, ops: ['Sí, siempre', 'No, nunca', 'Solo si pasan por el cruce al mismo tiempo'], err: { 0: 'Pueden pasar en momentos distintos.', 1: 'Puede pasar, si llegan a la vez.' } },
    { t: 'cruce', q: '¿Por qué se usan dos letras distintas para buscar el cruce de dos caminos?', ok: 1, ops: ['Porque las rectas son distintas', 'Porque cada uno puede pasar por ahí en otro momento', 'Porque el sistema tiene dos ecuaciones'], err: { 0: 'La razón es el tiempo: cada letra es el reloj de uno.', 2: 'Las dos ecuaciones salen de las dos coordenadas.' } },
    { t: 'distancia', q: '¿Por qué camino se mide la distancia de un punto a una recta?', ok: 0, ops: ['Por el perpendicular a la recta', 'Por el vertical', 'Por cualquiera que llegue a la recta'], err: { 1: 'Solo sirve si la recta es horizontal.', 2: 'Los demás son más largos.' } },
    { t: 'distancia', q: `¿A qué distancia está ${M(par(0, 0))} de ${M(`6${x} + 8${y} = 30`)}?`, ok: 2, ops: ['30', '5', '3'], err: { 0: `Ahora hay que dividir por ${M(`${raiz('6² + 8²')} = 10`)}.`, 1: '5 es donde la recta corta al eje horizontal.' } }
  ],

  examen: [
    {
      temas: ['vector'], q: [`${M(`A = ${par(-3, 1)}`)}, ${M(`B = ${par(2, 13)}`)} y ${M(`C = ${par(6, 4)}`)}.`, ['¿Qué vector va de A a B? ¿Cuánto mide?', 'Encontrá D para que ABCD sea un paralelogramo.']],
      res: [`<b>a)</b> ${M(par(5, 12))}, de módulo ${M(`${raiz(169)} = 13`)}.`, `<b>b)</b> De B a C: ${M(par(4, -9))}. Desde A: ${M(`D = ${par(1, -8)}`)}.`],
      si: 'Resta llegada menos salida y aplica el vector desde A.', no: 'Dar el vector de B a C como respuesta.'
    },
    {
      temas: ['parametro'], q: [`Una recta pasa por ${M(par(2, 7))} y ${M(par(6, 1))}.`, ['Escribila con un parámetro.', 'Escribila en la forma general.', `¿Pasa por ${M(par(12, -8))}?`]],
      res: [`<b>a)</b> Dirección ${M(par(4, -6))}, o la mitad: ${M(paramet(2, 7, 2, -3))}.`, `<b>b)</b> ${M(`3${x} + 2${y} = 20`)}.`, `<b>c)</b> ${M('3 · 12 + 2 · (−8) = 20')}: sí.`],
      si: 'Llega a la forma general con cualquier camino y controla el punto.', no: 'Usar un punto como dirección.'
    },
    {
      temas: ['escalar'], q: [`El triángulo tiene vértices ${M(`A = ${par(2, 1)}`)}, ${M(`B = ${par(8, 3)}`)} y ${M(`C = ${par(0, 7)}`)}.`, ['¿Es rectángulo en A?', 'Calculá el ángulo en B, en grados.']],
      res: [`<b>a)</b> De A salen ${M(par(6, 2))} y ${M(par(-2, 6))}. ${M('6 · (−2) + 2 · 6 = 0')}: sí.`, `<b>b)</b> De B salen ${M(par(-6, -2))} y ${M(par(-8, 4))}: el producto es 40. ${M(`cos θ = ${f(40, `${raiz(40)} · ${raiz(80)}`)} ≈ 0,7071`)}. Son 45°.`],
      si: 'Toma los vectores que salen del vértice.', no: 'Calcular el producto escalar de los vértices.'
    },
    {
      temas: ['cruce'], q: [`Un auto sigue ${M(paramet(1, 0, 2, 1))}. Una moto sale a la vez y sigue ${M(paramet(9, -5, -1, 4, s))}. El tiempo va en minutos.`, ['¿Dónde se cruzan los caminos?', '¿Se encuentran?']],
      res: [`<b>a)</b> ${M(`1 + 2${t} = 9 − ${s}`)} y ${M(`${t} = −5 + 4${s}`)}. Reemplazamos: ${M(`1 + 2(−5 + 4${s}) = 9 − ${s}`)}, ${M(`9${s} = 18`)}. ${M(`${s} = 2`)} y ${M(`${t} = 3`)}. Se cruzan en ${M(par(7, 3))}.`, '<b>b)</b> No: la moto pasa a los 2 minutos y el auto, a los 3.'],
      si: 'Usa una letra para cada móvil y compara los tiempos.', no: 'Decir que chocan porque los caminos se cruzan.'
    },
    {
      temas: ['distancia'], q: [`Una calle sigue la recta ${M(`8${x} − 6${y} = 10`)}, con coordenadas en cuadras.`, [`¿A qué distancia está la escuela, en ${M(par(7, 1))}?`, `¿Y la plaza, en ${M(par(5, 5))}?`]],
      res: [`<b>a)</b> ${M(`${f('|56 − 6 − 10|', 10)} = 4`)} cuadras.`, `<b>b)</b> ${M('40 − 30 − 10 = 0')}: la plaza está sobre la calle.`],
      si: 'Reemplaza, resta y divide por 10.', no: 'Dejar 40 como distancia.'
    },
    {
      temas: ['escalar', 'parametro'], q: [`Encontrá la recta perpendicular a ${M(`3${x} − 7${y} = 4`)} que pasa por ${M(par(1, 2))}. Escribila con parámetro y en la forma general.`],
      res: [`${M(par(3, -7))} es perpendicular a la recta dada: es la dirección que buscamos.`, `Con parámetro: ${M(paramet(1, 2, 3, -7))}.`, `General: ${M(`7${x} + 3${y} = 13`)}, porque ${M('7 · 1 + 3 · 2 = 13')}.`],
      si: 'Usa los coeficientes como dirección.', no: 'Dar una paralela, con los mismos coeficientes.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[7].resumen = {
  vector: [
    ['Ir de un punto a otro', 'Un vector dice cuánto avanzar y cuánto subir. Se restan las coordenadas: llegada menos salida.', 'De (−2; 3) a (4; −5): {(6; −8)}.', '', 'No importa dónde se dibuja la flecha.'],
    ['Sumar', 'Un desplazamiento y después otro. Se suma coordenada por coordenada.', '{(5; 1) + (1; 3) = (6; 4)}', '{(a; b) + (c; d) = (a + c; b + d)}<br>{k(a; b) = (ka; kb)}', ''],
    ['El largo', 'Las coordenadas son catetos: el módulo sale con Pitágoras.', '(6; −8) mide {√(36 + 64) = 10}.', '{|(a; b)| = √(a^2 + b^2)}', '']
  ],
  parametro: [
    ['Punto más dirección', 'Partí de un punto y avanzá las veces que quieras en una dirección.', '{(1; 5) + t(3; −2)}. Con {t = 1} da (4; 3).', '', 'La misma recta se puede escribir de muchas maneras.'],
    ['Sacar el parámetro', 'Separá las coordenadas y combinalas para que {t} se cancele.', '{x = 1 + 3t}, {y = 5 − 2t}<br>{2x + 3y = 17}', 'Forma general: {ax + by = c}.', 'Sirve para controlar si un punto está.']
  ],
  escalar: [
    ['Producto escalar', 'Primera por primera más segunda por segunda. Es un número.', '{(2; 4) · (−1; 3) = −2 + 12 = 10}', '{(a; b) · (c; d) = ac + bd}', 'Si da 0, son perpendiculares. Positivo, ángulo agudo. Negativo, obtuso.'],
    ['El ángulo', 'Dividí el producto escalar por los dos módulos: es el coseno.', '{[10/√(20) · √(10)] ≈ 0,7071}: 45°.', '', 'Vale para vectores no nulos.'],
    ['Perpendicular a una recta', 'Los coeficientes de {x} y de {y} forman un vector perpendicular a la recta.', 'En {3x + 4y = 16}, (3; 4) es perpendicular y (−4; 3), una dirección.', '(a; b) es perpendicular a {ax + by = c}.', '']
  ],
  cruce: [
    ['Dos relojes', 'Usá una letra para el tiempo de cada móvil. Igualá las coordenadas y resolvé.', 'Con {t = 4} y {s = 2}, los caminos se cruzan, pero cada uno pasa en otro momento.', '', 'Se encuentran solo si los dos tiempos son iguales.']
  ],
  distancia: [
    ['El camino más corto', 'Es el perpendicular. Reemplazá el punto en la ecuación, restá y dividí por el módulo de los coeficientes.', 'De (10; 9) a {3x + 4y = 16}: {[|30 + 36 − 16|/5] = 10}.', 'De (p; q) a {ax + by = c}: {[|ap + bq − c|/√(a^2 + b^2)]}.', 'Antes escribí la recta en la forma general.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[7].figs = { vector: 1, parametro: 0, escalar: 1, cruce: 0, distancia: 0 };
