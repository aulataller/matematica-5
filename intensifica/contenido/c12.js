// Capítulo 12. Distribución binomial y distribución normal
CAPS[12] = (() => {
const f = fr, M = m, p_ = '<i>p</i>', z_ = '<i>z</i>', sg = 'σ', k_ = '<i>k</i>';
const Z = { 0: .5, .5: .6915, 1: .8413, 1.5: .9332, 1.64: .9495, 1.9: .9713, 1.96: .975, 2: .9772, 2.1: .9821, 2.5: .9938, 3: .9987, 3.5: .9998 };
const TZ = '<div class="tabla-z">' + tabla([z_, 'Izq.', z_, 'Izq.'], [['0', '0,5', '1,96', '0,975'], ['0,5', '0,6915', '2', '0,9772'], ['1', '0,8413', '2,1', '0,9821'], ['1,5', '0,9332', '2,5', '0,9938'], ['1,64', '0,9495', '3', '0,9987'], ['1,9', '0,9713', '3,5', '0,9998']]) + '</div>';
const area = z => z < 0 ? red(1 - Z[-z], 4) : Z[z];
const BIN = [[64, .5, 4], [36, .5, 3], [100, .2, 4], [100, .8, 4], [225, .2, 6], [225, .8, 6], [400, .1, 6], [900, .1, 9], [144, .5, 6], [256, .5, 8], [150, .4, 6], [150, .6, 6], [600, .4, 12], [48, .25, 3], [192, .25, 6], [192, .75, 6], [25, .2, 2], [25, .8, 2]];
const camp = u => Math.exp(-u * u / 2) / Math.sqrt(2 * Math.PI);
const zona = (a, b) => [[a, 0], ...Array.from({ length: 41 }, (_, i) => { const u = a + (b - a) * i / 40; return [u, camp(u)]; }), [b, 0]];
const campana = (o) => ejes(Object.assign({ ex: [-3.5, 3.5, 1, v => { const w = Math.round(v * 2) / 2; return ''; }], ey: [0, .45, 0], alto: 130, sinCua: 1, sinEjes: 1, curvas: [[camp]] }, o, { rectas: [[-3.6, 0, 3.6, 0], ...(o.rectas || [])] }));
return {
  num: 12, titulo: 'Distribución binomial y distribución normal', corto: 'distribución binomial y distribución normal', neg: true,
  mapa: [['media'], ['curva'], ['tres', 'tabla'], ['barras', 'cuando']],
  fuera: `Quedan fuera las pruebas de la media y la varianza con ${N} pruebas (secciones 1 y 1.1, páginas 173 a 175) y la fórmula de la curva normal (sección 2, página 176): si entran, estudialas del libro.`,
  previo: 'Este capítulo usa la probabilidad de una cantidad exacta de éxitos (Matemática 4, capítulo 12) y estandarizar (Matemática 4, capítulo 10).',
  pregunta: 'tiraste una moneda 100 veces y salieron 60 caras. ¿Está cargada?',

  temas: [
    {
      id: 'media', t: 'Distribución binomial: media y desvío', sec: 'Sección 1', pag: '172 a 175', antes: [],
      meta: 'Calcular la media y el desvío de una cantidad de éxitos.',
      esencial: [
        ['Una cantidad es binomial si se cuentan los éxitos de pruebas independientes, todas con la misma probabilidad.', `${N} es la cantidad de pruebas y ${p_}, la probabilidad de éxito.`],
        [`La media es ${M(`${N} · ${p_}`)}.`, 'En 100 tiros con probabilidad 0,8 se esperan 80 aciertos.'],
        [`El desvío es ${M(raiz(`<i>np</i>(1 − ${p_})`))}.`, 'Dice cuánto suele alejarse el resultado de la media.'],
        ['Para saber si un resultado es raro, medí cuántos desvíos hay hasta la media.', '']
      ],
      fig: () => { const l = Array.from({ length: 17 }, (_, i) => i + 9), C2 = (a, b) => { let c = 1; for (let i = 1; i <= b; i++) c = c * (a - b + i) / i; return c; }; const v = l.map(k => C2(25, k) * .8 ** k * .2 ** (25 - k)); let s = L(10, 120, 334, 120); l.forEach((k, i) => { const h = v[i] * 480; s += R(14 + i * 18.6, 120 - h, 16, h, k === 20 ? 'n' : 'g'); if (k % 5 === 0) s += T(22 + i * 18.6, 136, k); }); return svg(340, 156, s + T(170, 153, 'aciertos en 25 tiros'), 'Gráfico de barras de la cantidad de aciertos en 25 tiros con probabilidad 0,8. La barra más alta está en 20'); },
      ejemplo: {
        t: 'Alguien acierta el 80 % de los tiros libres. En 100 tiros, ¿es raro que acierte 70?',
        pasos: [
          ['100 · 0,8 = 80', 'La media de aciertos.'],
          [`${raiz('100 · 0,8 · 0,2')} = ${raiz(16)} = 4`, 'El desvío.'],
          [`${f('70 − 80', 4)} = −2,5`, 'Está a 2,5 desvíos, hacia abajo.'],
          ['es raro', 'Lo común es quedar a menos de 2 desvíos.']
        ]
      },
      cuidado: `No te olvides del ${M(`1 − ${p_}`)} ni de la raíz. Sin la raíz, ${M(`<i>np</i>(1 − ${p_})`)} es la varianza.`,
      videos: [['cuantos-exitos-esperar', '¿Cuántos éxitos esperar?']],
      ej: [
        {
          tipo: 'num', ini: [64, .5, 4], rnd: () => elegir(...BIN),
          make: (a, b, s) => ({
            q: `Se hacen ${a} pruebas independientes con probabilidad de éxito ${n(b)}. Calculá la media y el desvío de la cantidad de éxitos.`, r: [red(a * b, 2), s], rot: ['Media', 'Desvío'],
            pistas: [`La media es ${M(`${a} · ${n(b)}`)}.`, `Para el desvío, multiplicá eso por ${n(red(1 - b, 2))} y sacá la raíz.`],
            err: [[[red(a * b, 2), s * s], 'Esa es la varianza. Ahora sacá la raíz.']],
            por: `${M(`${a} · ${n(b)} = ${n(red(a * b, 2))}`)} y ${M(`${raiz(s * s)} = ${s}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: k => { const Q = ['Se tira un dado 50 veces y se cuentan los cuatros.', 'Se tira un dado hasta que sale un cuatro y se cuentan los tiros.', 'Se sacan 5 cartas de un mazo, sin devolverlas, y se cuentan los oros.', 'Se eligen al azar 30 botones de una máquina que falla en el 2 % y se cuentan los fallados.'][k], ok = [0, 1, 2, 0][k], G = ['Son pruebas independientes, con cantidad fija y siempre la misma probabilidad.', 'La cantidad de pruebas no está fija: depende de cuándo salga.', 'Sin devolver, la probabilidad cambia con cada carta: las pruebas no son independientes.', 'Son pruebas independientes, con cantidad fija y la misma probabilidad de falla.'][k]; return {
            q: `${Q} ¿Esa cantidad es binomial?`, ok, ops: ['Sí', 'No: la cantidad de pruebas no está fija', 'No: las pruebas no son independientes'],
            pistas: ['¿Se sabe de antes cuántas pruebas se hacen?', '¿Cambia la probabilidad de una prueba a la siguiente?'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'num', ini: [144, .5, 6, 1.5], rnd: () => { let l; do l = [...elegir(...BIN), elegir(-3, -2.5, -2, -1.5, -1, 1, 1.5, 2, 2.5, 3)]; while (!Number.isInteger(red(l[0] * l[1] + l[3] * l[2], 4)) || l[0] * l[1] + l[3] * l[2] > l[0]); return l; },
          make: (a, b, s, z) => ({
            q: `En ${a} pruebas con probabilidad ${n(b)} hubo ${red(a * b + z * s, 2)} éxitos. ¿A cuántos desvíos de la media está? Con signo.`, r: z,
            pistas: ['Calculá primero la media y el desvío.', `La media es ${n(red(a * b, 2))} y el desvío, ${s}.`],
            err: [[-z, 'Es el resultado menos la media: revisá el orden.'], [red(z * s, 2), 'Esa es la diferencia. Ahora hay que dividir por el desvío.']],
            por: M(`${f(`${red(a * b + z * s, 2)} − ${n(red(a * b, 2))}`, s)} = ${n(z)}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [4, 1], rnd: () => { const a = azar(3, 5); return [a, azar(0, a)]; },
          make: (a, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (a - k + i) / i; return {
            q: `Se tira una moneda ${a} veces. ¿Qué probabilidad hay de que salgan exactamente ${k} ${k === 1 ? 'cara' : 'caras'}? Escribila como fracción.`, r: F(c, 2 ** a),
            pistas: [`¿Cuántas listas de caras y cecas hay en total?`, `Hay ${2 ** a} listas. ¿En cuántas hay ${k} ${k === 1 ? 'cara' : 'caras'}?`],
            err: [[F(1, 2 ** a), 'Esa es la probabilidad de una lista. Hay varias.'], [F(k, a), 'No es la parte de caras. Contá las listas.']].filter(z => z[0].a * 2 ** a !== c * z[0].b),
            por: `${c === 1 ? 'Hay 1 lista' : `Hay ${c} listas`} de ${2 ** a}: ${M(f(c, 2 ** a))}.`
          }; }
        },
        {
          tipo: 'txt', q: 'En 10 tiros de moneda es común sacar 7 caras. En 1.000 tiros, ¿es común sacar 700? Explicalo con los desvíos.',
          modelo: 'No. En 10 tiros la media es 5 y el desvío, 1,58: 7 está a poco más de un desvío. En 1.000 tiros la media es 500 y el desvío, 15,8: 700 está a más de 12 desvíos. El desvío crece mucho más lento que la cantidad de tiros.',
          mirar: ['Calcula los dos desvíos.', 'Compara distancias medidas en desvíos.']
        }
      ]
    },
    {
      id: 'curva', t: 'Distribución normal', sec: 'Sección 2', pag: '176 y 177', antes: ['media'],
      meta: 'Entender qué representa el área bajo la curva normal y decidir si se parece a una binomial.',
      esencial: [
        ['Con muchas pruebas, las barras de una binomial siguen una misma curva: la normal.', 'Pasa con monedas, dados o tiros libres.'],
        ['El área bajo la curva en un intervalo es la probabilidad de ese intervalo.', 'El área total es 1.'],
        ['Es simétrica respecto de la media.', 'Ahí tiene su máximo. La mitad del área queda a cada lado.'],
        ['El desvío dice cuánto se abre.', 'Con más desvío, más ancha y más baja.'],
        [`En la práctica se usa si ${M('<i>np</i>')} y ${M(`<i>n</i>(1 − ${p_})`)} son 10 o más.`, '']
      ],
      fig: () => ejes({ ex: [-6, 6, 0], ey: [0, .45, 0], alto: 130, sinCua: 1, sinEjes: 1, curvas: [[camp], [u => camp(u / 2) / 2, 'eje']], rectas: [[-6, 0, 6, 0], [0, 0, 0, .43, 'eje']], textos: [[1.9, .3, 'desvío 1'], [4, .12, 'desvío 2']], rot: 'Dos curvas normales con la misma media. La de desvío 1 es alta y angosta; la de desvío 2, baja y ancha' }),
      ejemplo: {
        t: 'En 300 pruebas con probabilidad 0,25, ¿se puede usar la normal? ¿Cuál?',
        pasos: [
          ['300 · 0,25 = 75', 'Éxitos esperados: 10 o más.'],
          ['300 · 0,75 = 225', 'Fracasos esperados: también 10 o más. Se puede.'],
          [`${raiz('75 · 0,75')} = 7,5`, 'El desvío.'],
          ['media 75 y desvío 7,5', 'La normal que se usa.'],
          [`${f('90 − 75', '7,5')} = 2`, 'Por ejemplo, 90 éxitos están a 2 desvíos de la media.']
        ]
      },
      cuidado: 'La altura de la curva no es una probabilidad. La probabilidad es un área.',
      videos: [['barras-y-campana', 'La curva de muchas pruebas']],
      ej: [
        {
          tipo: 'op', ini: [50, .1], rnd: () => { let a, b; do { a = 10 * azar(2, 30); b = elegir(.05, .1, .2, .5, .8, .9, .95); } while (a === 20 && b === .05 || Math.abs(a * Math.min(b, 1 - b) - 10) < .01); return [a, b]; },
          make: (a, b) => { const u = red(a * b, 1), v = red(a * (1 - b), 1), ok = u >= 10 && v >= 10 ? 0 : 1, G = `Se esperan ${n(u)} éxitos y ${n(v)} fracasos: ${ok ? 'uno de los dos no llega a 10' : 'los dos son 10 o más'}.`; return {
            q: `Se hacen ${a} pruebas con probabilidad de éxito ${n(b)}. ¿Se puede usar la normal?`, ok, ops: ['Sí', 'No'],
            pistas: ['¿Cuántos éxitos se esperan? ¿Y cuántos fracasos?', `Calculá ${M(`${a} · ${n(b)}`)} y ${M(`${a} · ${n(red(1 - b, 2))}`)}.`],
            err: [[1 - ok, G]], por: G
          }; }
        },
        {
          tipo: 'num', ini: [50, 8, 62], rnd: () => { const s = elegir(2, 4, 5, 8, 10), a = azar(20, 90); return [a, s, a + s * elegir(-2.5, -2, -1.5, -.5, .5, 1.5, 2, 2.5)]; },
          make: (a, s, v) => ({
            q: `Una variable normal tiene media ${a} y desvío ${s}. ¿Cuánto vale ${n(v)} estandarizado?`, r: (v - a) / s,
            pistas: ['¿A qué distancia está de la media?', `Dividí ${n(v - a)} por el desvío.`],
            err: [[v - a, 'Ahora hay que dividir por el desvío.'], [(a - v) / s, 'Es el valor menos la media: revisá el signo.']].filter(z => z[0] !== (v - a) / s),
            por: M(`${f(`${n(v)} − ${a}`, s)} = ${n((v - a) / s)}`) + '.'
          })
        },
        {
          tipo: 'op', ini: [3, 7], rnd: () => { let a, b; do { a = azar(1, 12); b = azar(1, 12); } while (a === b); return [a, b]; },
          make: (a, b) => { const ok = a < b ? 0 : 1; return {
            q: `Dos normales tienen la misma media. Una tiene desvío ${a} y la otra, ${b}. ¿Cuál es más alta?`, ok, ops: [`La de desvío ${a}`, `La de desvío ${b}`, 'Son iguales de altas'],
            pistas: ['El área total de las dos es 1.', '¿Cuál es más ancha?'],
            err: [[1 - ok, 'Esa es la más ancha. Con la misma área, tiene que ser más baja.'], [2, 'Tienen la misma área y distinto ancho.']],
            por: 'Con menos desvío es más angosta. Como el área es la misma, es más alta.'
          }; }
        },
        {
          tipo: 'num', ini: [40, 6, 12], rnd: () => [azar(30, 90), azar(2, 9), azar(3, 45)],
          make: (a, d, q1) => ({
            q: `Una variable normal tiene media ${a}. A la izquierda de ${a - d} está el ${q1} % del área. ¿Qué porcentaje hay a la derecha de ${a + d}? ¿Y entre los dos?`, r: [q1, 100 - 2 * q1], rot: ['A la derecha', 'Entre los dos'], u: '%',
            pistas: ['La curva es simétrica.', `${a - d} y ${a + d} están a la misma distancia de ${a}.`],
            err: [[[100 - q1, 100 - 2 * q1], `Ese es el porcentaje a la derecha de ${a - d}.`], [[q1, 100 - q1], 'Ahora hay que restar los dos costados.']],
            por: `Por simetría, ${q1} %. En el medio: ${M(`100 − 2 · ${q1} = ${100 - 2 * q1}`)}.`
          })
        },
        {
          tipo: 'txt', q: '¿Por qué una normal con más desvío es más baja?',
          modelo: 'Porque el área total es siempre 1. Con más desvío, los valores se reparten en un ancho mayor. Para que el área no cambie, la curva tiene que bajar.',
          mirar: ['Dice que el área total es 1.', 'Relaciona ancho y altura.']
        }
      ]
    },
    {
      id: 'tres', t: 'Áreas a uno, dos y tres desvíos', sec: 'Sección 2.1', pag: '177 y 178', antes: ['curva'],
      meta: 'Estimar probabilidades con 1, 2 y 3 desvíos, sin tabla.',
      esencial: [
        ['A menos de 1 desvío de la media está el 68 %.', ''],
        ['A menos de 2 desvíos, el 95 %.', ''],
        ['A menos de 3 desvíos, el 99,7 %.', ''],
        ['Lo que sobra se reparte en partes iguales a los dos costados.', 'Fuera de 2 desvíos queda el 5 %: 2,5 % de cada lado.'],
        ['Vale para toda variable normal.', 'Si no se sabe que es normal, Chebyshev asegura menos: al menos 75 % a menos de 2 desvíos.']
      ],
      fig: () => campana({ zonas: [zona(-1, 1)], rectas: [[-1, 0, -1, camp(1)], [1, 0, 1, camp(1)], [-2, 0, -2, camp(2)], [2, 0, 2, camp(2)]], textos: [[0, .15, '68 %'], [-1.45, .03, '13,5 %'], [1.45, .03, '13,5 %'], [-2.9, .055, '2,5 %'], [2.9, .055, '2,5 %'], [-2, -.045, '−2', ''], [-1, -.045, '−1', ''], [0, -.045, '0', ''], [1, -.045, '1', ''], [2, -.045, '2', '']], rot: 'Curva normal. Entre −1 y 1 desvío está el 68 %; entre 1 y 2, el 13,5 % de cada lado; más allá de 2, el 2,5 % de cada lado' }),
      ejemplo: {
        t: 'Unas plantas miden, en forma normal, 60 cm de media con desvío 5. ¿Qué parte mide entre 55 y 70?',
        pasos: [
          ['55 está a −1 desvío', `${M(`${f('55 − 60', 5)} = −1`)}.`],
          ['70 está a 2 desvíos', `${M(`${f('70 − 60', 5)} = 2`)}.`],
          ['68 / 2 = 34'.replace('68 / 2', f(68, 2)), 'Entre 55 y 60: la mitad del 68 %.'],
          [`${f(95, 2)} = 47,5`, 'Entre 60 y 70: la mitad del 95 %.'],
          ['34 + 47,5 = 81,5', 'El 81,5 % de las plantas.']
        ]
      },
      cuidado: '95 % es lo que está entre −2 y 2 desvíos. A la izquierda de 2 hay más: 97,5 %.',
      videos: [['tres-areas-normales', 'Tres números para recordar']],
      ej: [
        {
          tipo: 'num', ini: [80, 6, 2], rnd: () => [azar(30, 200), azar(2, 9), azar(1, 3)],
          make: (a, s, k) => ({
            q: `Una variable normal tiene media ${a} y desvío ${s}. ¿Qué porcentaje está entre ${a - k * s} y ${a + k * s}?`, r: [68, 95, 99.7][k - 1], u: '%',
            pistas: ['¿A cuántos desvíos de la media están los dos valores?', `Están a ${k} ${k > 1 ? 'desvíos' : 'desvío'} de cada lado.`],
            err: [68, 95, 99.7].filter((_, i) => i !== k - 1).map(v => [v, `Contá los desvíos: de ${a} a ${a + k * s} hay ${k}.`]),
            por: `A menos de ${k} ${k > 1 ? 'desvíos' : 'desvío'} está el ${n([68, 95, 99.7][k - 1])} %.`
          })
        },
        {
          tipo: 'num', ini: [70, 5, 1, 1], rnd: () => [azar(30, 200), azar(2, 9), azar(1, 3), elegir(1, -1)],
          make: (a, s, k, g) => { const r = [16, 2.5, .15][k - 1], c = [68, 95, 99.7][k - 1]; return {
            q: `Una variable normal tiene media ${a} y desvío ${s}. ¿Qué porcentaje es ${g > 0 ? 'mayor' : 'menor'} que ${a + g * k * s}?`, r, u: '%',
            pistas: [`¿A cuántos desvíos está ${a + g * k * s}?`, `Fuera de ${k} ${k > 1 ? 'desvíos' : 'desvío'} queda el ${n(red(100 - c, 1))} %, entre los dos costados.`],
            err: [[red(100 - c, 1), 'Ese es el porcentaje de los dos costados juntos. Falta la mitad.'], [c, 'Ese es el porcentaje del medio.']],
            por: M(`${f(`100 − ${n(c)}`, 2)} = ${n(r)}`) + ' %.'
          }; }
        },
        {
          tipo: 'num', ini: [40, 3, 2, 1], rnd: () => { let i, j; do { i = azar(0, 3); j = azar(0, 3); } while (i === j); return [azar(30, 200), azar(2, 9), i, j]; },
          make: (a, s, i, j) => { const h = [0, 34, 47.5, 49.85], r = red(h[i] + h[j], 2); return {
            q: `Una variable normal tiene media ${a} y desvío ${s}. ¿Qué porcentaje está entre ${a - i * s} y ${a + j * s}?`, r, u: '%',
            pistas: [`Partilo en dos: de ${a - i * s} a ${a}, y de ${a} a ${a + j * s}.`.replace(i ? /$^/ : /^.*$/, `Empieza en la media. ¿Hasta cuántos desvíos llega?`).replace(j ? /$^/ : /^.*$/, 'Termina en la media. ¿Desde cuántos desvíos empieza?'), 'Cada parte es la mitad del 68, del 95 o del 99,7 %.'],
            err: [[red(2 * r, 2), 'Hay que tomar la mitad de cada porcentaje.']],
            por: `${M(`${n(h[i])} + ${n(h[j])} = ${n(r)}`)} %.`
          }; }
        },
        {
          tipo: 'num', ini: [26, 50], rnd: () => { const a = azar(20, 150), s = azar(2, 12); return [a - 2 * s, a + 2 * s]; },
          make: (u, v) => ({
            q: `En una variable normal, el 95 % central está entre ${u} y ${v}. ¿Cuáles son la media y el desvío?`, r: [(u + v) / 2, (v - u) / 4], rot: ['Media', 'Desvío'],
            pistas: ['¿Dónde está el centro del intervalo?', 'De punta a punta hay 4 desvíos.'],
            err: [[[(u + v) / 2, (v - u) / 2], 'Esa es la mitad del intervalo: son 2 desvíos.'], [[(u + v) / 2, v - u], 'Ese es el ancho del intervalo: son 4 desvíos.']],
            por: `${M(`${f(`${u} + ${v}`, 2)} = ${n((u + v) / 2)}`)} y ${M(`${f(`${v} − ${u}`, 4)} = ${n((v - u) / 4)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien mide 10.000 tornillos. Su largo es normal. ¿Le tiene que llamar la atención encontrar unos 30 a más de 3 desvíos de la media? ¿Y encontrar 300?',
          modelo: 'Fuera de 3 desvíos queda el 0,3 %. En 10.000 tornillos son unos 30: es lo esperado. 300 es diez veces más: algo falla, o el largo no es normal.',
          mirar: ['Calcula el 0,3 % de 10.000.', 'Compara cada cantidad con 30.']
        }
      ]
    },
    {
      id: 'tabla', t: 'Probabilidades con la tabla normal', sec: 'Sección 3', pag: '178 y 179', antes: ['curva'],
      meta: 'Calcular la probabilidad de cualquier intervalo estandarizando y restando áreas.',
      esencial: [
        ['Estandarizá: restá la media y dividí por el desvío.', `Queda ${z_}, el valor medido en desvíos.`],
        [`La tabla da el área a la izquierda de ${z_}.`, 'Es la probabilidad de estar por debajo.'],
        ['A la derecha está lo que falta para 1.', ''],
        ['Los negativos salen por simetría.', 'A la izquierda de −1,5 hay lo mismo que a la derecha de 1,5.'],
        ['Entre dos valores, restá las dos áreas de la izquierda.', '']
      ],
      fig: () => campana({ zonas: [zona(-1.5, 2)], rectas: [[-1.5, 0, -1.5, camp(1.5)], [2, 0, 2, camp(2)]], textos: [[.2, .15, '0,9104'], [-1.5, -.045, '−1,5', ''], [2, -.045, '2', ''], [0, -.045, '0', '']], rot: 'Curva normal con el área entre −1,5 y 2 desvíos sombreada: 0,9104' }),
      ejemplo: {
        t: 'La espera de un trámite es normal, con media 25 minutos y desvío 4. ¿Qué probabilidad hay de esperar entre 19 y 33?',
        pasos: [
          [`${f('33 − 25', 4)} = 2`, 'Área a la izquierda: 0,9772.'],
          [`${f('19 − 25', 4)} = −1,5`, 'Negativo: usamos simetría.'],
          ['1 − 0,9332 = 0,0668', 'Área a la izquierda de −1,5.'],
          ['0,9772 − 0,0668 = 0,9104', 'Restamos lo que sobra a la izquierda.'],
          ['unas 91 de cada 100 veces', 'La respuesta en contexto.']
        ]
      },
      cuidado: 'Hacé siempre un dibujo de la curva y sombreá lo que te piden. Si sombreás más de la mitad, el resultado tiene que pasar de 0,5.',
      videos: [['area-entre-dos-valores', 'Restar lo que sobra']],
      ej: [
        {
          tipo: 'num', ini: [50, 4, 1.5], rnd: () => { let l; do l = [azar(20, 150), 2 * azar(1, 6), elegir(.5, 1, 1.5, 2, 2.5, 3)]; while (l[0] === 60 && l[1] === 8); return l; },
          make: (a, s, z) => ({
            q: `Una variable normal tiene media ${a} y desvío ${s}. ¿Qué probabilidad hay de que sea menor que ${a + z * s}?${TZ}`, r: Z[z],
            pistas: [`Estandarizá ${a + z * s}.`, `Da ${n(z)}. La tabla da el área a la izquierda.`],
            err: [[red(1 - Z[z], 4), 'Esa es la probabilidad de ser mayor.'], [z, `Ese es ${z_}. Ahora hay que buscar el área en la tabla.`]],
            por: `${M(`${z_} = ${n(z)}`)}: ${n(Z[z])}.`
          })
        },
        {
          tipo: 'num', ini: [90, 10, 1, 1], rnd: () => { let l; do l = [azar(40, 150), 2 * azar(1, 6), elegir(.5, 1, 1.5, 2, 2.5), azar(0, 1)]; while (l[0] === 60 && l[1] === 8); return l; },
          make: (a, s, z, k) => ({
            q: `Una variable normal tiene media ${a} y desvío ${s}. ¿Qué probabilidad hay de que sea ${k ? `mayor que ${a + z * s}` : `menor que ${a - z * s}`}?${TZ}`, r: red(1 - Z[z], 4),
            pistas: ['Dibujá la curva y sombreá lo que se pide. ¿Es más o menos que la mitad?', k ? 'La tabla da lo que hay a la izquierda. Falta lo de la derecha.' : `Es lo mismo que hay a la derecha de ${n(z)} desvíos.`],
            err: [[Z[z], 'Sombreá en un dibujo: lo pedido es menos de la mitad.']],
            por: M(`1 − ${n(Z[z])} = ${n(red(1 - Z[z], 4))}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [30, 6, -.5, 1.5], rnd: () => { const l = [-2.5, -2, -1.5, -1, -.5, 0, .5, 1, 1.5, 2, 2.5]; let i, j, a, s; do { i = azar(0, 9); j = azar(i + 1, 10); a = azar(40, 150); s = 2 * azar(1, 6); } while (a === 60 && s === 8); return [a, s, l[i], l[j]]; },
          make: (a, s, u, v) => ({
            q: `Una variable normal tiene media ${a} y desvío ${s}. ¿Qué probabilidad hay de que esté entre ${a + u * s} y ${a + v * s}?${TZ}`, r: red(area(v) - area(u), 4),
            pistas: ['Estandarizá los dos valores.', `Son ${n(u)} y ${n(v)}. Restá las áreas de la izquierda.`],
            err: [[red(area(v) + area(u), 4), 'Se restan, no se suman.'], [red(Z[Math.abs(v)] - Z[Math.abs(u)], 4), 'Revisá los signos: a la izquierda de un negativo hay menos de 0,5.']].filter(z => z[0] !== red(area(v) - area(u), 4) && z[0] > 0 && (u < 0 || z[1][0] === 'S')),
            por: M(`${n(area(v))} − ${n(area(u))} = ${n(red(area(v) - area(u), 4))}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [30, 5, 1.96], rnd: () => { let l; do l = [azar(20, 90), azar(2, 10), elegir(1, 1.64, 1.96, 2.5)]; while (l[0] === 40 && l[1] === 6); return l; },
          make: (a, s, z) => ({
            q: `Una variable normal tiene media ${a} y desvío ${s}. ¿Qué valor deja a su izquierda un área de ${n(Z[z])}?${TZ}`, r: red(a + z * s, 2),
            pistas: ['Buscá el área en la tabla. ¿A cuántos desvíos corresponde?', `${M(`${z_} = ${n(z)}`)}. Volvé a la variable: media más ${n(z)} desvíos.`],
            err: [[z, `Ese es ${z_}. Ahora hay que volver a la variable.`], [red(a - z * s, 2), 'Con un área mayor que 0,5, el valor está a la derecha de la media.']],
            por: M(`${a} + ${n(z)} · ${s} = ${n(red(a + z * s, 2))}`) + '.'
          })
        },
        {
          tipo: 'txt', q: `La tabla solo trae valores positivos de ${z_}. ¿Cómo encontrás el área a la izquierda de −2? ¿Por qué vale?`,
          modelo: 'La curva es simétrica. A la izquierda de −2 hay lo mismo que a la derecha de 2. La tabla dice que a la izquierda de 2 hay 0,9772, así que a la derecha hay 1 − 0,9772 = 0,0228.',
          mirar: ['Usa la simetría.', 'Resta de 1.']
        }
      ]
    },
    {
      id: 'barras', t: 'Aproximación normal de la binomial', sec: 'Sección 3.1', pag: '179 y 180', antes: ['tabla'],
      meta: 'Usar la normal para calcular probabilidades de una cantidad de éxitos, empezando en el borde de la barra.',
      esencial: [
        ['Una cantidad de éxitos es un número entero, pero la curva es continua.', `La barra de ${k_} va de ${M(`${k_} − 0,5`)} a ${M(`${k_} + 0,5`)}.`],
        ['Para que la barra entre completa, movete medio punto.', '"23 o más" empieza en 22,5. "23 o menos" termina en 23,5.'],
        ['Después, lo de siempre: estandarizar y buscar el área.', `Con media ${M('<i>np</i>')} y desvío ${M(raiz(`<i>np</i>(1 − ${p_})`))}.`]
      ],
      fig: () => { const v = u => Math.exp(-((u - 18) ** 2) / 18) / (3 * Math.sqrt(2 * Math.PI)), X = u => 20 + (u - 18.5) * 34, Y = q => 125 - q * 760; let s = ''; for (let k = 19; k <= 27; k++) s += R(X(k - .5) + .5, Y(v(k)), 33, 125 - Y(v(k)), k >= 23 ? 'g' : 'b') + T(X(k), 141, k); s += L(14, 125, 332, 125) + `<polyline class="nada gr" points="${Array.from({ length: 70 }, (_, i) => { const u = 18.5 + i * 9 / 69; return X(u) + ',' + Y(v(u)); }).join(' ')}"/>` + L(X(22.5), 24, X(22.5), 125, 'eje') + T(X(22.5), 18, '22,5', 'f'); return svg(340, 148, s, 'Barras de 19 a 27 con la curva normal encima. El corte está en 22,5, donde empieza la barra del 23'); },
      ejemplo: {
        t: 'En 36 tiros de moneda, ¿qué probabilidad hay de sacar 23 caras o más?',
        pasos: [
          ['36 · 0,5 = 18', `La media. El desvío es ${M(`${raiz('36 · 0,5 · 0,5')} = 3`)}.`],
          ['desde 22,5', 'Ahí empieza la barra del 23.'],
          [`${f('22,5 − 18', 3)} = 1,5`, 'Estandarizamos.'],
          ['1 − 0,9332 = 0,0668', 'Área a la derecha. La cuenta exacta da 0,0662.']
        ]
      },
      cuidado: '"Más de 23" no incluye el 23: empieza en 23,5. Leé bien si el número entra o no.',
      videos: [['corregir-medio-punto', 'La barra empieza antes']],
      ej: [
        {
          tipo: 'num', ini: [40, 0], rnd: () => [azar(12, 95), azar(0, 3)],
          make: (k, t) => ({
            q: `Se cuentan éxitos y se usa la normal. ¿En qué número se corta para "${[`${k} o más`, `${k} o menos`, `más de ${k}`, `menos de ${k}`][t]}"?`, r: t === 0 || t === 3 ? k - .5 : k + .5,
            pistas: [`¿La barra del ${k} entra o no entra?`, `La barra del ${k} va de ${n(k - .5)} a ${n(k + .5)}.`],
            err: [[t === 0 || t === 3 ? k + .5 : k - .5, `Así la barra del ${k} ${t < 2 ? 'queda afuera, y tiene que entrar' : 'entra, y tiene que quedar afuera'}.`], [k, 'Ese corte parte la barra por la mitad.']],
            por: `La barra del ${k} ${t < 2 ? 'entra' : 'no entra'}: se corta en ${n(t === 0 || t === 3 ? k - .5 : k + .5)}.`
          })
        },
        {
          tipo: 'num', ini: [196, .5, 7, 1.5], rnd: () => [...elegir([36, .5, 3], [324, .5, 9], [900, .5, 15], [196, .5, 7], [900, .1, 9], [484, .5, 11]), elegir(.5, 1.5, 2.5)],
          make: (a, b, s, z) => { const q1 = red(a * b), k = q1 + z * s + .5; return {
            q: `En ${a} pruebas con probabilidad ${n(b)}, la media es ${q1} y el desvío, ${s}. ¿Qué probabilidad hay de tener ${k} éxitos o más?${TZ}`, r: red(1 - Z[z], 4),
            pistas: [`¿Dónde empieza la barra del ${k}?`, `Estandarizá ${n(k - .5)}: da ${n(z)}.`],
            err: [[Z[z], `Esa es la probabilidad de tener menos de ${k}.`]],
            por: `${M(`${f(`${n(k - .5)} − ${q1}`, s)} = ${n(z)}`)}. ${M(`1 − ${n(Z[z])} = ${n(red(1 - Z[z], 4))}`)}.`
          }; }
        },
        {
          tipo: 'num', ini: [324, .5, 9, .5], rnd: () => [...elegir([36, .5, 3], [324, .5, 9], [900, .5, 15], [196, .5, 7], [900, .1, 9], [484, .5, 11]), elegir(.5, 1.5, 2.5)],
          make: (a, b, s, z) => { const q1 = red(a * b), d = z * s - .5; return {
            q: `En ${a} pruebas con probabilidad ${n(b)}, la media es ${q1} y el desvío, ${s}. ¿Qué probabilidad hay de tener entre ${q1 - d} y ${q1 + d} éxitos, incluidos los dos?${TZ}`, r: red(2 * Z[z] - 1, 4),
            pistas: ['Las dos barras de las puntas tienen que entrar.', `Va de ${n(q1 - d - .5)} a ${n(q1 + d + .5)}: ${n(z)} desvíos para cada lado.`],
            err: [[Z[z], 'Ahora hay que restar el costado izquierdo.'], [red(1 - Z[z], 4), 'Ese es un solo costado.']].filter(w => w[0] !== red(2 * Z[z] - 1, 4)),
            por: M(`1 − 2 · ${n(red(1 - Z[z], 4))} = ${n(red(2 * Z[z] - 1, 4))}`) + '.'
          }; }
        },
        {
          tipo: 'num', ini: [52], rnd: () => [azar(12, 95)],
          make: k => ({
            q: `¿Entre qué dos números está el área que representa exactamente ${k} éxitos?`, r: [k - .5, k + .5], rot: ['Desde', 'Hasta'],
            pistas: [`En una curva, el área sobre un solo punto es 0. ¿Qué ancho tiene la barra del ${k}?`, 'Tiene ancho 1 y está centrada en ese número.'],
            err: [[[k - 1, k + 1], 'Eso tiene ancho 2.'], [[k, k + 1], `La barra está centrada en ${k}.`]],
            por: `La barra va de ${n(k - .5)} a ${n(k + .5)}.`
          })
        },
        {
          tipo: 'txt', q: 'Con la altura de una persona no se corrige medio punto. Con la cantidad de caras, sí. ¿Por qué?',
          modelo: 'La altura puede tomar cualquier valor: es continua, como la curva. La cantidad de caras es un número entero, y en el gráfico es una barra de ancho 1. Para que la barra entre entera hay que empezar en su borde, medio punto antes.',
          mirar: ['Distingue valores enteros de continuos.', 'Explica el ancho de la barra.']
        }
      ]
    },
    {
      id: 'cuando', t: 'Cuándo usar el modelo normal', sec: 'Sección 4', pag: '180 y 181', antes: ['tres'],
      meta: 'Decidir cuándo no corresponde usar la curva normal.',
      esencial: [
        ['Lo que resulta de sumar muchas causas chicas e independientes suele parecerse a una normal.', 'Por ejemplo, los errores de una medición.'],
        ['Mirá la forma: un solo pico y simetría.', 'Una cola larga de un lado avisa que no sirve.'],
        ['Mirá si media menos 2 desvíos es un valor posible.', 'Si da un tiempo o un ingreso negativo, no sirve.'],
        ['Contá: cerca del 68 % a menos de 1 desvío y del 95 % a menos de 2.', ''],
        ['Si no es normal, usá frecuencias, la mediana o Chebyshev.', 'Chebyshev sigue valiendo, pero promete menos.']
      ],
      fig: () => { const v = [62, 78, 54, 34, 21, 13, 8, 5, 3]; let s = L(66, 96, 332, 96) + L(10, 96, 66, 96, 'eje'); v.forEach((h, i) => s += R(70 + i * 28, 96 - h, 27, h, 'g')); s += `<polyline class="nada eje" points="${Array.from({ length: 80 }, (_, i) => { const u = 12 + i * 4; return u + ',' + (96 - 52 * Math.exp(-(((u - 135) / 62) ** 2) / 2)); }).join(' ')}"/>` + L(70, 12, 70, 100) + T(70, 114, '0') + T(36, 114, 'imposible', '') + T(200, 24, 'cola larga', 'f izq'); return svg(340, 120, s, 'Barras altas cerca de 0 y una cola larga a la derecha. La curva normal punteada se mete en los valores negativos'); },
      ejemplo: {
        t: 'El tiempo que alguien mira cada video tiene media 40 segundos y desvío 35. ¿Se puede usar la normal?',
        pasos: [
          ['40 − 2 · 35 = −30', 'Media menos 2 desvíos.'],
          ['un tiempo no es negativo', 'La normal pondría parte del área donde no puede haber datos.'],
          ['no corresponde', 'Seguramente hay muchos tiempos cortos y unos pocos muy largos.'],
          ['mediana y frecuencias', 'Describen mejor estos datos.'],
          ['al menos 75 % a menos de 110 s', 'Lo que asegura Chebyshev, con 2 desvíos.']
        ]
      },
      cuidado: 'Que tengas la media y el desvío no quiere decir que la variable sea normal. Siempre se pueden calcular.',
      videos: [['no-todo-es-normal', 'No todo es normal']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 4)],
          make: k => { const Q = ['el peso de los alfajores que hace una misma máquina', 'lo que gana por mes cada persona de un país', 'los errores al medir muchas veces la misma mesa', 'la edad de quienes están en una plaza con juegos, chicos y abuelos', 'los minutos hasta que llega el próximo mensaje'][k], ok = [0, 1, 0, 2, 1][k], G = ['Es la suma de muchas causas chicas.', 'Hay un tope en 0 y unos pocos valores enormes.', 'Son muchas causas chicas e independientes.', 'Se mezclan dos grupos: aparecen dos picos.', 'Hay un tope en 0: muchos valores chicos y algunos muy grandes.'][k]; return {
            q: `¿Qué forma esperás para ${Q}?`, ok, ops: ['Parecida a una normal', 'Con una cola larga hacia la derecha', 'Con dos picos'],
            pistas: ['¿Hay un tope de un lado? ¿Hay grupos mezclados?', '¿Es el resultado de muchas causas chicas?'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: G
          }; }
        },
        {
          tipo: 'op', ini: [20, 15], rnd: () => { let l; do l = [5 * azar(4, 30), 5 * azar(1, 12)]; while (l[0] === 30 && l[1] === 25 || l[0] <= l[1] || l[0] === 2 * l[1]); return l; },
          make: (a, s) => { const v = a - 2 * s, ok = v < 0 ? 0 : 1, G = v < 0 ? `Media menos 2 desvíos da ${n(v)}: es imposible.` : `Media menos 2 desvíos da ${v}: es posible. Faltaría mirar la forma del gráfico.`; return {
            q: `Un tiempo de espera tiene media ${a} minutos y desvío ${s}. Con eso solo, ¿la normal queda descartada?`, ok, ops: ['Sí', 'No'],
            pistas: ['Calculá la media menos 2 desvíos.', '¿Puede haber un tiempo así?'],
            err: [[1 - ok, G]], por: G
          }; }
        },
        {
          tipo: 'num', ini: [500, 340, 474], rnd: () => { const N1 = 100 * azar(3, 9); return [N1, N1 / 100 * azar(60, 90), N1 / 100 * azar(91, 97)]; },
          make: (t, u, v) => ({
            q: `De ${t} datos, ${u} están a menos de 1 desvío de la media y ${v}, a menos de 2. ¿Qué porcentajes son? Compará con 68 y 95.`, r: [red(100 * u / t, 1), red(100 * v / t, 1)], rot: ['A menos de 1', 'A menos de 2'], u: '%',
            pistas: [`Dividí cada cantidad por ${t}.`, 'Pasalo a porcentaje.'],
            err: [], por: `${n(red(100 * u / t, 1))} % y ${n(red(100 * v / t, 1))} %. ${Math.abs(100 * u / t - 68) < 4 && Math.abs(100 * v / t - 95) < 3 ? 'Son parecidos a los de una normal.' : 'No se parecen a los de una normal.'}`
          })
        },
        {
          tipo: 'num', ini: [4], rnd: () => [elegir(2, 4, 5, 10, 20)],
          make: d => ({
            q: `No se sabe la forma de una lista. Según Chebyshev, ¿qué porcentaje, por lo menos, está a menos de ${d} desvíos de la media?`, r: 100 - 100 / d / d, u: '%',
            pistas: [`A ${d} desvíos o más hay, como mucho, ${M(f(1, pot('<i>d</i>', 2)))}.`, `${M(`${f(1, d * d)} = ${n(red(100 / d / d, 2))} %`)}. Falta lo que queda adentro.`],
            err: [[100 / d / d, 'Ese es el máximo que puede quedar afuera.']],
            por: M(`100 − ${n(red(100 / d / d, 2))} = ${n(red(100 - 100 / d / d, 2))}`) + ' %.'
          })
        },
        {
          tipo: 'txt', q: 'En un barrio, casi todas las casas tienen precios parecidos y dos valen veinte veces más. ¿Qué describe mejor el precio típico: la media o la mediana? ¿Usarías la normal?',
          modelo: 'La mediana. Las dos casas caras levantan mucho la media, y casi ninguna casa vale eso. No usaría la normal: el gráfico tiene una cola larga hacia la derecha y no es simétrico.',
          mirar: ['Explica cómo cambian la media los valores extremos.', 'Nombra la falta de simetría.']
        }
      ]
    }
  ],

  diag: [
    { t: 'media', q: 'Se hacen 200 pruebas con probabilidad 0,3. ¿Cuántos éxitos se esperan?', ok: 1, ops: ['100', '60', '30'], err: { 0: 'Eso sería con probabilidad 0,5.', 2: 'Hay que multiplicar 200 por 0,3.' } },
    { t: 'media', q: `En 25 pruebas con ${M(`${p_} = 0,2`)}, ¿cuál es el desvío?`, ok: 0, ops: ['2', '4', '5'], err: { 1: 'Esa es la varianza. Ahora sacá la raíz.', 2: 'Esa es la media.' } },
    { t: 'curva', q: 'En una curva normal, ¿qué representa la probabilidad de un intervalo?', ok: 2, ops: ['La altura de la curva', 'El ancho del intervalo', 'El área bajo la curva'], err: { 0: 'La altura no es una probabilidad.', 1: 'Dos intervalos del mismo ancho pueden tener probabilidades muy distintas.' } },
    { t: 'curva', q: 'Se hacen 40 pruebas con probabilidad 0,1. ¿Conviene usar la normal?', ok: 1, ops: ['Sí, porque son más de 30', 'No: se esperan solo 4 éxitos', 'Sí, siempre se puede'], err: { 0: 'No alcanza con contar pruebas: hacen falta 10 éxitos y 10 fracasos esperados.', 2: 'Con pocos éxitos esperados, el gráfico queda torcido.' } },
    { t: 'tres', q: '¿Qué porcentaje de una variable normal está a menos de 2 desvíos de la media?', ok: 0, ops: ['95 %', '68 %', '75 %'], err: { 1: 'Ese es el de 1 desvío.', 2: 'Eso asegura Chebyshev, sin saber que es normal.' } },
    { t: 'tres', q: 'Una variable normal tiene media 10 y desvío 1. ¿Qué porcentaje es mayor que 11?', ok: 2, ops: ['32 %', '68 %', '16 %'], err: { 0: 'Ese es el de los dos costados juntos.', 1: 'Ese es el del medio.' } },
    { t: 'tabla', q: `A la izquierda de ${M(`${z_} = 1`)} hay 0,8413. ¿Cuánto hay a la izquierda de −1?`, ok: 1, ops: ['−0,8413', '0,1587', '0,8413'], err: { 0: 'Un área no es negativa.', 2: 'A la izquierda de un negativo hay menos de la mitad.' } },
    { t: 'tabla', q: '¿Cómo se calcula la probabilidad de estar entre dos valores?', ok: 0, ops: ['Se restan las áreas de la izquierda', 'Se suman las áreas de la izquierda', 'Se restan los dos valores'], err: { 1: 'Así se cuenta dos veces lo de la izquierda.', 2: 'Hay que pasar a áreas.' } },
    { t: 'barras', q: 'Con la normal, ¿desde dónde se calcula "70 caras o más"?', ok: 2, ops: ['70', '70,5', '69,5'], err: { 0: 'Así la barra del 70 entra por la mitad.', 1: 'Así la barra del 70 queda afuera.' } },
    { t: 'barras', q: '¿Cuándo hace falta mover el corte medio punto?', ok: 0, ops: ['Cuando se cuentan éxitos', 'Siempre', 'Cuando la media no es entera'], err: { 1: 'Con una altura o un tiempo no hace falta: no hay barras.', 2: 'Depende de que la variable tome solo valores enteros.' } },
    { t: 'cuando', q: 'Un tiempo tiene media 10 minutos y desvío 12. ¿Es normal?', ok: 1, ops: ['Sí, porque tiene media y desvío', 'No: daría muchos tiempos negativos', 'Sí, si hay muchos datos'], err: { 0: 'Toda lista tiene media y desvío.', 2: 'Tener más datos no cambia la forma.' } },
    { t: 'cuando', q: 'No se sabe la forma del gráfico. ¿Qué vale igual?', ok: 2, ops: ['El 95 % a menos de 2 desvíos', 'La tabla de la normal', 'Chebyshev'], err: { 0: 'Eso vale para una normal.', 1: 'La tabla vale para una normal.' } }
  ],

  examen: [
    {
      temas: ['media'], q: ['Una vacuna produce fiebre en el 10 % de las personas. Se vacunan 400.', ['¿Cuántas se esperan con fiebre? ¿Con qué desvío?', 'En un pueblo hubo 61 de 400. ¿Es raro?']],
      res: [`<b>a)</b> ${M('400 · 0,1 = 40')} y ${M(`${raiz('40 · 0,9')} = 6`)}.`, `<b>b)</b> Está a ${M(`${f('61 − 40', 6)} = 3,5`)} desvíos: es muy raro. Conviene investigar.`],
      si: 'Mide la distancia en desvíos.', no: 'Decir que no es raro porque 61 es poco frente a 400.'
    },
    {
      temas: ['tres'], q: ['El peso de unos panes es normal, con media 80 g y desvío 3 g.', ['¿Qué parte pesa entre 74 y 86?', '¿Qué parte pesa menos de 77?', '¿Qué parte pesa entre 77 y 86?']],
      res: ['<b>a)</b> Son 2 desvíos para cada lado: 95 %.', `<b>b)</b> 1 desvío abajo: ${M(`${f('100 − 68', 2)} = 16`)} %.`, `<b>c)</b> ${M('34 + 47,5 = 81,5')} %.`],
      si: 'Traduce a desvíos y usa la simetría.', no: 'Contestar 32 % en b.'
    },
    {
      temas: ['tabla'], q: [`La duración de una batería es normal, con media 50 horas y desvío 4.${TZ}`, ['¿Qué probabilidad hay de que dure más de 56?', '¿Y entre 48 y 60?', '¿Qué duración supera el 5 % de las baterías?']],
      res: [`<b>a)</b> ${M(`${z_} = 1,5`)}: ${M('1 − 0,9332 = 0,0668')}.`, `<b>b)</b> ${M('0,9938 − 0,3085 = 0,6853')}. A la izquierda de −0,5 hay ${M('1 − 0,6915')}.`, `<b>c)</b> ${M(`${z_} = 1,64`)}: ${M('50 + 1,64 · 4 = 56,56')} horas.`],
      si: 'Dibuja, estandariza y resta.', no: 'Usar 0,6915 para el valor negativo.'
    },
    {
      temas: ['curva', 'barras'], q: [`Se tira una moneda 64 veces.${TZ}`, ['¿Se puede usar la normal? ¿Con qué media y desvío?', '¿Qué probabilidad aproximada hay de sacar 42 caras o más? Usá el valor de la tabla más cercano.']],
      res: ['<b>a)</b> Sí: se esperan 32 caras y 32 cecas. Media 32 y desvío 4.', `<b>b)</b> Desde 41,5: ${M(`${f('41,5 − 32', 4)} = 2,375`)}. El más cercano es 2,5: ${M('1 − 0,9938 = 0,0062')}, menos del 1 %.`],
      si: 'Empieza en 41,5.', no: 'Empezar en 42 o en 42,5.'
    },
    {
      temas: ['cuando'], q: ['Los mensajes que recibe cada persona por día tienen media 60 y desvío 50.', ['¿Usarías la normal? Da una razón con números.', 'Según Chebyshev, ¿qué parte de las personas, por lo menos, recibe menos de 160?']],
      res: [`<b>a)</b> No: ${M('60 − 2 · 50 = −40')}, y no puede haber una cantidad negativa.`, '<b>b)</b> 160 está a 2 desvíos. A menos de 2 desvíos hay, por lo menos, el 75 %.'],
      si: 'Encuentra el valor imposible.', no: 'Contestar 97,5 % con la regla de la normal.'
    },
    {
      temas: ['curva', 'tres'], q: ['Decí si es verdadero o falso y explicá.', ['En una normal, la mitad de los datos supera la media.', 'Si el desvío se duplica, entre la media y un desvío más hay el doble de área.', 'Fuera de 2 desvíos hay 2,5 % en total.']],
      res: ['<b>a)</b> Verdadero: es simétrica.', '<b>b)</b> Falso: medida en desvíos, el área es siempre la misma, 34 %.', '<b>c)</b> Falso: hay 5 % en total, 2,5 % de cada lado.'],
      si: 'Da una razón en cada caso.', no: 'Contestar sin explicar.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[12].resumen = {
  media: [
    ['Cuántos éxitos esperar', 'Multiplicá la cantidad de pruebas por la probabilidad. El desvío dice cuánto suele alejarse el resultado.', '100 tiros con probabilidad 0,8: media 80 y desvío {√(100 · 0,8 · 0,2) = 4}.', 'Media {np}. Desvío {√(np(1 − p))}.', 'Las pruebas tienen que ser independientes y con la misma probabilidad.']
  ],
  curva: [
    ['La curva normal', 'Con muchas pruebas, las barras siguen una curva en forma de campana. El área de un intervalo es su probabilidad.', 'La mitad del área está a cada lado de la media. Toda junta es 1.', '', 'Para una binomial, tienen que esperarse 10 éxitos y 10 fracasos o más.'],
    ['Medir en desvíos', 'Restá la media y dividí por el desvío.', 'Con media 75 y desvío 7,5, el 90 está a {[90 − 75/7,5] = 2} desvíos.', '{z = [x − m/σ]}', '']
  ],
  tres: [
    ['68, 95 y 99,7', 'Son los porcentajes que hay a menos de 1, 2 y 3 desvíos de la media.', 'Con media 60 y desvío 5, el 95 % está entre 50 y 70.', '', 'Lo que sobra se reparte por igual: más de 2 desvíos por encima hay 2,5 %.']
  ],
  tabla: [
    ['Área a la izquierda', 'La tabla dice cuánto hay por debajo de un valor medido en desvíos. A la derecha está lo que falta para 1.', 'A la izquierda de 1,5 hay 0,9332. A la derecha, 0,0668.', '', 'A la izquierda de −1,5 también hay 0,0668, por simetría.'],
    ['Entre dos valores', 'Restá las dos áreas de la izquierda.', 'Entre −1,5 y 2: {0,9772 − 0,0668 = 0,9104}.', '', '']
  ],
  barras: [
    ['Medio punto', 'Cuando se cuentan éxitos, cada número es una barra de ancho 1. Empezá en el borde de la barra.', '23 o más: desde 22,5.<br>Más de 23: desde 23,5.', 'La barra de {k} va de {k − 0,5} a {k + 0,5}.', '']
  ],
  cuando: [
    ['Cuándo no usarla', 'Si hay una cola larga, dos picos o valores imposibles, la normal no corresponde.', 'Media 40 y desvío 35: {40 − 2 · 35 = −30}. Un tiempo no es negativo.', '', 'Chebyshev sigue valiendo: a menos de 2 desvíos hay al menos 75 %.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[12].figs = { media: 0, curva: 0, tres: 0, tabla: 1, barras: 0, cuando: 0 };
