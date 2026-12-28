// Capítulo 13. Valor esperado y muestreo
CAPS[13] = (() => {
const f = fr, M = m, $ = v => (v < 0 ? '−' : '') + '$' + n(Math.abs(v)), p_ = '<i>p</i>', z_ = '<i>z</i>';
const Z = { 0: .5, .5: .6915, 1: .8413, 1.5: .9332, 1.64: .9495, 1.9: .9713, 1.96: .975, 2: .9772, 2.1: .9821, 2.5: .9938, 3: .9987, 3.5: .9998 };
const TZ = '<div class="tabla-z">' + tabla([z_, 'Izq.', z_, 'Izq.'], [['0', '0,5', '1,96', '0,975'], ['0,5', '0,6915', '2', '0,9772'], ['1', '0,8413', '2,1', '0,9821'], ['1,5', '0,9332', '2,5', '0,9938'], ['1,64', '0,9495', '3', '0,9987'], ['1,9', '0,9713', '3,5', '0,9998']]) + '</div>';
// Encuestas: personas y margen en puntos
const ENC = [[256, 6.25], [400, 5], [625, 4], [1600, 2.5], [2500, 2], [10000, 1], [64, 12.5]];
// Un segmento con su punto, en porcentaje (de 35 a 65)
const seg = (y, c, w, cl) => { const X = v => 20 + (v - 35) * 10; return L(X(c - w), y, X(c + w), y, cl || 'gr') + L(X(c - w), y - 4, X(c - w), y + 4) + L(X(c + w), y - 4, X(c + w), y + 4) + C(X(c), y, 4, 'n'); };
return {
  num: 13, titulo: 'Valor esperado y muestreo: juegos, seguros y encuestas', corto: 'valor esperado y muestreo', neg: true,
  mapa: [['esperado'], ['riesgo'], ['margen', 'azar'], ['mitad', 'errores']],
  fuera: `Queda fuera la prueba con letras de que duplicar la apuesta no da ganancia (sección 2, página 185): si entra, estudiala del libro.`,
  previo: 'Este capítulo usa la media y el desvío de una cantidad de éxitos y la tabla de la normal (capítulo 12).',
  pregunta: 'una encuesta da 52 % y otra, a la semana, da 50 %. ¿Cambió algo?',

  temas: [
    {
      id: 'esperado', t: 'Valor esperado', sec: 'Sección 1', pag: '184', antes: [],
      meta: 'Calcular el valor esperado y decidir si un juego es justo.',
      esencial: [
        ['El valor esperado es el promedio a la larga.', 'Puede ser un número que nunca sale en una sola jugada.'],
        ['Multiplicá cada resultado por su probabilidad y sumá.', 'Las probabilidades de todos los resultados suman 1.'],
        ['Descontá lo que se paga por jugar.', ''],
        ['Un juego es justo si la ganancia esperada, ya descontado lo que se paga, es 0.', '']
      ],
      fig: () => { let s = ''; for (let i = 0; i < 10; i++) s += R(20 + i * 30, 20, 27, 40, i === 0 ? 'n' : i < 4 ? 'g' : 'b'); s += T(33, 76, '$5.000') + T(108, 76, '$1.000') + T(243, 76, '$0'); return svg(340, 84, s, 'Diez casos iguales: en uno se cobran 5.000 pesos, en tres se cobran 1.000 y en seis no se cobra nada'); },
      ejemplo: {
        t: 'De cada 10 fichas, 1 paga $5.000, 3 pagan $1.000 y el resto, nada. Sacar una cuesta $1.000. ¿Es justo?',
        pasos: [
          ['5.000 · 0,1 = 500', 'Primer resultado por su probabilidad.'],
          ['1.000 · 0,3 = 300', 'Segundo resultado. El tercero suma 0.'],
          ['500 + 300 = 800', 'Se cobran $800 en promedio.'],
          ['800 − 1.000 = −200', 'Descontamos lo que se paga.'],
          ['no es justo', 'Se pierden $200 por jugada, en promedio.']
        ]
      },
      cuidado: 'No promedies los premios como si fueran igual de probables. Cada uno pesa según su probabilidad.',
      videos: [['promedio-a-la-larga', 'El promedio a la larga']],
      ej: [
        {
          tipo: 'num', ini: [400, 300000, 40000], rnd: () => [100 * elegir(2, 4, 5, 8, 10), 10000 * azar(20, 49), 10000 * azar(1, 9)],
          make: (a, b, c) => ({
            q: `Una rifa tiene ${n(a)} números. Hay un premio de ${$(b)} y otro de ${$(c)}. ¿Cuánto cobra en promedio cada número?`, r: (b + c) / a, u: 'pesos',
            pistas: ['¿Cuánto se paga en total en premios?', `Se reparten ${$(b + c)} entre ${n(a)} números.`],
            err: [[(b + c) / 2, 'Ese es el promedio de los dos premios. Casi todos los números cobran 0.']],
            por: M(`${f(`${n(b)} + ${n(c)}`, n(a))} = ${n((b + c) / a)}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [.2, 5000, 1500], rnd: () => { let l; do l = [elegir(.1, .2, .25, .3, .4), 1000 * azar(3, 12), 100 * azar(5, 30)]; while (red(l[0] * l[1], 2) === l[2]); return l; },
          make: (a, b, c) => { const r = red(a * b - c, 2); return {
            q: `Jugar cuesta ${$(c)}. Con probabilidad ${n(a)} se cobran ${$(b)}; si no, nada. ¿Cuál es la ganancia esperada? Si se pierde, escribila con signo menos.`, r, u: 'pesos',
            pistas: ['¿Cuánto se cobra en promedio?', `Se cobran ${$(red(a * b, 2))} en promedio. Ahora hay que descontar lo que se paga.`],
            err: [[red(a * b, 2), 'Ahora hay que descontar lo que cuesta jugar.'], [-r, 'Es lo cobrado menos lo pagado: revisá el signo.']],
            por: M(`${n(b)} · ${n(a)} − ${n(c)} = ${n(r)}`) + '.'
          }; }
        },
        {
          tipo: 'num', ini: [.25, 8000], rnd: () => [elegir(.05, .1, .2, .25, .4), 1000 * azar(2, 20)],
          make: (a, b) => ({
            q: `Un juego paga ${$(b)} con probabilidad ${n(a)}; si no, nada. ¿Qué precio lo hace justo?`, r: red(a * b, 2), u: 'pesos',
            pistas: ['En un juego justo, lo que se paga es igual a lo que se cobra en promedio.', `Multiplicá ${n(b)} por ${n(a)}.`],
            err: [[b, 'Así solo se empata cuando se gana.']], por: M(`${n(b)} · ${n(a)} = ${n(red(a * b, 2))}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [2, 5, 3], rnd: () => { const a = azar(1, 6), b = azar(1, 9 - a); return [a, b, 10 - a - b]; },
          make: (a, b, c) => ({
            q: `Cada día llegan 0, 1 o 2 pedidos, con probabilidades ${n(a / 10)}, ${n(b / 10)} y ${n(c / 10)}. ¿Cuántos se esperan por día? ¿Y en 20 días?`, r: [red((b + 2 * c) / 10, 2), red(2 * (b + 2 * c), 2)], rot: ['Por día', 'En 20 días'],
            pistas: ['Multiplicá cada cantidad por su probabilidad.', `${M(`0 · ${n(a / 10)} + 1 · ${n(b / 10)} + 2 · ${n(c / 10)}`)}.`],
            err: [[[1, 20], 'Ese es el promedio de 0, 1 y 2, sin mirar las probabilidades.']].filter(() => b + 2 * c !== 10),
            por: `Por día, ${n(red((b + 2 * c) / 10, 2))}. En 20 días, ${n(red(2 * (b + 2 * c), 2))}.`
          })
        },
        {
          tipo: 'txt', q: 'El valor esperado de un juego es $750, pero ningún premio es de $750. ¿Qué significa entonces ese número?',
          modelo: 'Es el promedio a la larga. En una sola jugada no se cobran $750. Pero si se juega muchas veces, lo cobrado dividido por la cantidad de jugadas se acerca a $750.',
          mirar: ['Dice que hacen falta muchas jugadas.', 'No dice que es lo más probable.']
        }
      ]
    },
    {
      id: 'riesgo', t: 'Valor esperado y riesgo', sec: 'Sección 2', pag: '185 y 186', antes: ['esperado'],
      meta: 'Comparar decisiones mirando el promedio y también lo peor que puede pasar.',
      esencial: [
        ['El promedio manda si la decisión se repite muchas veces y ninguna pérdida es grave.', 'Es el caso de una compañía de seguros.'],
        ['Si se decide una sola vez, mirá también el peor caso.', '¿Se podría soportar?'],
        ['Un seguro pierde en promedio y puede convenir igual.', 'Cambia una pérdida enorme por un gasto chico y seguro.'],
        ['Duplicar la apuesta no da ganancia.', 'Casi siempre se gana poco. Muy pocas veces se pierde muchísimo. En promedio, 0.']
      ],
      fig: () => svg(340, 120, T(30, 24, 'Ganar', 'f izq') + T(30, 74, 'Perder', 'f izq') + Array.from({ length: 31 }, (_, i) => R(20 + i * 9.6, 32, 9.6, 20, 'b')).join('') + R(20, 82, 297.6, 20, 'n') + T(200, 24, '31 veces de 32: $500', 'f') + T(200, 74, '1 vez de 32: $15.500', 'f'), 'Dos barras del mismo largo: 31 ganancias chicas de 500 pesos y una sola pérdida de 15.500 pesos'),
      ejemplo: {
        t: 'Apostás $500 a cara. Si perdés, duplicás la apuesta. Te alcanza para 5 apuestas. ¿Cuánto se gana en promedio?',
        pasos: [
          ['500 + 1.000 + 2.000 + 4.000 + 8.000', 'Lo que se pierde con 5 cecas seguidas: $15.500.'],
          [`${M(`${pot(`(${f(1, 2)})`, 5)} = ${f(1, 32)}`)}`, 'Probabilidad de esas 5 cecas.'],
          [`500 · ${f(31, 32)} = 484,375`, 'Si no, se ganan $500.'],
          [`15.500 · ${f(1, 32)} = 484,375`, 'La pérdida por su probabilidad.'],
          ['484,375 − 484,375 = 0', 'En promedio no se gana nada.']
        ]
      },
      cuidado: 'Que algo salga bien casi siempre no quiere decir que convenga. Hay que mirar también cuánto se pierde las otras veces.',
      videos: [['duplicar-la-apuesta', 'La apuesta que no puede fallar']],
      ej: [
        {
          tipo: 'num', ini: [600000, .05, 42000], rnd: () => { const v = 100000 * azar(4, 20), q1 = elegir(.02, .03, .04, .05); return [v, q1, red(v * q1 * elegir(1.2, 1.4, 1.5, 1.6), 0)]; },
          make: (a, b, c) => ({
            q: `Un celular vale ${$(a)}. La probabilidad de que lo roben en el año es ${n(b)}. El seguro cuesta ${$(c)}. ¿Cuál es la pérdida esperada sin seguro? ¿Cuánto más se paga, en promedio, con seguro?`, r: [red(a * b, 2), red(c - a * b, 2)], rot: ['Sin seguro', 'De más'], u: 'pesos',
            pistas: ['Multiplicá la pérdida por su probabilidad.', `Sin seguro se pierden ${$(red(a * b, 2))} en promedio. Compará con el precio del seguro.`],
            err: [[[red(a * b, 2), c], 'Lo segundo es el precio entero. Ahora hay que restar la pérdida esperada.']],
            por: `${M(`${n(a)} · ${n(b)} = ${n(red(a * b, 2))}`)} y ${M(`${n(c)} − ${n(red(a * b, 2))} = ${n(red(c - a * b, 2))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [200, 6], rnd: () => { let l; do l = [elegir(100, 200, 300, 500, 2000), azar(3, 8)]; while (l[0] === 1000 && l[1] === 7); return l; },
          make: (a, k) => ({
            q: `Se apuestan ${$(a)} a cara y, cada vez que se pierde, se duplica. Si salen ${k} cecas seguidas, ¿cuánto se perdió en total?`, r: a * (2 ** k - 1), u: 'pesos',
            pistas: ['Escribí las apuestas, una por una.', `La última es de ${$(a * 2 ** (k - 1))}. Sumá todas.`],
            err: [[a * 2 ** (k - 1), 'Esa es solo la última apuesta.'], [a * 2 ** k, 'Esa sería la apuesta siguiente.'], [a * k, 'Las apuestas se duplican: no son todas iguales.']],
            por: `Son ${k} apuestas: ${n(a)}, ${n(2 * a)}, ${n(4 * a)}... hasta ${n(a * 2 ** (k - 1))}. Suman ${n(a * (2 ** k - 1))}: la siguiente apuesta menos ${n(a)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: k => { const Q = ['Una persona asegura su única casa contra incendios. En promedio pierde plata.', 'Una empresa con 5.000 bicicletas en alquiler decide si asegura cada una contra robos.', 'Alguien pone todos sus ahorros en un negocio que casi siempre sale bien. Si sale mal, pierde todo.', 'Un kiosco compra cada día algunos diarios que quizás no venda.'][k], ok = [1, 0, 1, 0][k], G = ['Es una sola casa y la pérdida sería enorme: importa el peor caso.', 'La decisión se repite miles de veces y cada pérdida es chica para la empresa.', 'Lo hace una vez y perder todo es grave.', 'Se repite todos los días y la pérdida de cada día es chica.'][k]; return {
            q: `${Q} ¿Qué conviene mirar?`, ok, ops: ['Alcanza con el promedio', 'También el peor caso'],
            pistas: ['¿La decisión se repite muchas veces?', '¿Alguna pérdida es grave para quien decide?'],
            err: [[1 - ok, G]], por: G
          }; }
        },
        {
          tipo: 'num', ini: [200000, 40000, .5], rnd: () => [10000 * azar(10, 25), 10000 * azar(1, 9), elegir(.5, .6, .7, .8)],
          make: (a, b, q1) => { const r = red(a * q1 - b * (1 - q1), 2); return {
            q: `Un negocio gana ${$(a)} con probabilidad ${n(q1)} y pierde ${$(b)} si sale mal. ¿Cuál es el valor esperado?`, r, u: 'pesos',
            pistas: ['¿Qué probabilidad tiene perder?', `Es ${n(red(1 - q1, 2))}. La pérdida se resta.`],
            err: [[red(a * q1 + b * (1 - q1), 2), 'La pérdida se resta, no se suma.'], [red(a * q1, 2), 'Ahora hay que descontar lo que se pierde cuando sale mal.'], [a - b, 'Ahora hay que multiplicar cada resultado por su probabilidad.']].filter(z => z[0] !== r),
            por: M(`${n(a)} · ${n(q1)} − ${n(b)} · ${n(red(1 - q1, 2))} = ${n(r)}`) + '.'
          }; }
        },
        {
          tipo: 'txt', q: 'Si en promedio los seguros hacen perder plata a quien los paga, ¿por qué la compañía gana y el cliente también puede estar conforme?',
          modelo: 'La compañía tiene miles de clientes: su resultado se acerca al promedio, y el promedio le da ganancia. El cliente tiene un solo auto o una sola casa. Paga un poco más para no correr el riesgo de una pérdida que no podría afrontar.',
          mirar: ['Habla de las muchas repeticiones de la compañía.', 'Nombra el peor caso del cliente.']
        }
      ]
    },
    {
      id: 'margen', t: 'El margen de una encuesta', sec: 'Sección 3', pag: '187 y 188', antes: ['riesgo'],
      meta: 'Calcular el margen de una encuesta por sorteo y decir qué se puede concluir.',
      esencial: [
        ['Una encuesta pregunta a una parte, la muestra, para saber algo de toda la población.', 'La muestra se elige por sorteo.'],
        [`Con ${N} personas, el margen es ${M(f(1, raiz(N)))}.`, 'Vale para muestras grandes. Con 2.500 personas es 1 sobre 50: 2 puntos.'],
        ['Sumá y restá el margen al resultado.', 'Queda un intervalo.'],
        ['Unas 95 de cada 100 encuestas así dan un intervalo que contiene el valor verdadero.', 'No se sabe si la tuya es una de ellas.'],
        ['Si el intervalo incluye el 50 %, no se puede asegurar que haya mayoría.', '']
      ],
      fig: () => { const cs = [51, 48.5, 52, 49, 56.2, 50.5, 47]; return svg(340, 142, L(170, 8, 170, 118, 'eje') + cs.map((c, i) => seg(16 + i * 16, c, 5, c === 56.2 ? 'gr' : '')).join('') + T(170, 134, '50 % verdadero'), 'Siete encuestas con su margen, dibujadas como segmentos. Seis contienen el valor verdadero, 50 %, y una no'); },
      ejemplo: {
        t: 'Una encuesta por sorteo a 2.500 personas da 54 % a favor. ¿Se puede decir que hay mayoría?',
        pasos: [
          [`${f(1, raiz('2.500'))} = ${f(1, 50)} = 0,02`, 'El margen: 2 puntos.'],
          ['54 − 2 = 52', 'Límite de abajo.'],
          ['54 + 2 = 56', 'Límite de arriba.'],
          ['entre 52 % y 56 %', 'Todo el intervalo pasa de 50 %.'],
          ['sí, con 95 % de confianza', 'No es una certeza.']
        ]
      },
      cuidado: 'El margen se suma y se resta en puntos: 54 % con 2 puntos va de 52 % a 56 %. No se calcula el 2 % de 54.',
      videos: [['cuarenta-encuestas', 'Cuarenta encuestas']],
      ej: [
        {
          tipo: 'num', ini: [1600], rnd: () => [elegir(64, 256, 625, 1600, 2500, 6400, 10000)],
          make: a => { const r = 100 / Math.sqrt(a); return {
            q: `¿Qué margen tiene una encuesta por sorteo a ${n(a)} personas? En puntos de porcentaje.`, r, u: 'puntos',
            pistas: [`Calculá ${M(raiz(n(a)))}.`, `Es ${n(Math.sqrt(a))}. Pasá ${M(f(1, n(Math.sqrt(a))))} a porcentaje.`],
            err: [[Math.sqrt(a), 'Esa es la raíz. Ahora hay que hacer 1 sobre ese número.'], [r / 100, 'Eso está en decimal. Ahora hay que pasarlo a puntos.']],
            por: M(`${f(1, n(Math.sqrt(a)))} = ${n(r / 100)}`) + `: ${n(r)} puntos.`
          }; }
        },
        {
          tipo: 'num', ini: [400, 5, 38], rnd: () => { let l; do l = [...elegir(...ENC.slice(0, 6)), azar(25, 75)]; while (l[0] === 400 && l[2] === 52 || l[0] === 625 && l[2] === 47 || l[0] === 1600 && l[2] === 52 || l[0] === 10000 && l[2] === 52); return l; },
          make: (a, g, c) => ({
            q: `Una encuesta por sorteo a ${n(a)} personas da ${c} %. ¿Entre qué valores está el verdadero, con 95 % de confianza?`, r: [c - g, c + g], rot: ['Desde', 'Hasta'], u: '%',
            pistas: ['¿Cuál es el margen?', `Son ${n(g)} puntos.`],
            err: [[[c - g / 2, c + g / 2], 'El margen completo va para cada lado.']],
            por: `Margen: ${n(g)} puntos. ${M(`${c} − ${n(g)} = ${n(c - g)}`)} y ${M(`${c} + ${n(g)} = ${n(c + g)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [625, 4, 53], rnd: () => { let l; do l = [...elegir([400, 5], [625, 4], [1600, 2.5], [2500, 2]), azar(40, 60)]; while (Math.abs(l[2] - 50) === l[1] || l[2] === 50 || l[0] === 400 && l[2] === 52 || l[0] === 625 && l[2] === 47 || l[0] === 1600 && l[2] === 52); return l; },
          make: (a, g, c) => { const ok = c - g > 50 ? 0 : c + g < 50 ? 1 : 2, G = `Con ${n(g)} puntos de margen va de ${n(c - g)} % a ${n(c + g)} %.`; return {
            q: `Una encuesta por sorteo a ${n(a)} personas da ${c} % a favor. ¿Qué se puede decir, con 95 % de confianza?`, ok, ops: ['La mayoría está a favor', 'La mayoría no está a favor', 'No alcanza para saberlo'],
            pistas: ['Calculá el intervalo.', '¿El 50 % queda adentro o afuera?'],
            err: [0, 1, 2].filter(i => i !== ok).map(i => [i, G]), por: `${G} El 50 % queda ${ok === 2 ? 'adentro' : 'afuera'}.`
          }; }
        },
        {
          tipo: 'num', ini: [60], rnd: () => [20 * azar(1, 15)],
          make: a => ({
            q: `Se hacen ${a} encuestas por sorteo, cada una con su margen de 95 % de confianza. ¿Cuántas se espera que no contengan el valor verdadero?`, r: a / 20,
            pistas: ['¿Qué porcentaje queda afuera?', `Es el 5 % de ${a}.`],
            err: [[red(a * .95, 2), 'Esas son las que sí lo contienen.'], [0, 'El 95 % no es una certeza: algunas fallan.']],
            por: M(`${a} · 0,05 = ${a / 20}`) + '.'
          })
        },
        {
          tipo: 'txt', q: 'En una encuesta a 625 personas, una propuesta baja de 45 % a 43 %. Un diario titula "Cae el apoyo". ¿Qué le dirías?',
          modelo: 'El margen es de 4 puntos. La primera va de 41 % a 49 % y la segunda, de 39 % a 47 %. Los intervalos se superponen mucho: una diferencia de 2 puntos puede salir del sorteo. No prueba que haya caído, y tampoco prueba que no.',
          mirar: ['Calcula el margen.', 'No afirma que todo siga igual.']
        }
      ]
    },
    {
      id: 'mitad', t: 'Tamaño y elección de la muestra', sec: 'Sección 3.1', pag: '188 y 189', antes: ['margen'],
      meta: 'Decidir a cuántas personas preguntar y reconocer cuándo el sorteo falla.',
      esencial: [
        ['Para la mitad del margen hacen falta 4 veces más personas.', `Porque ${M(`${raiz('4<i>n</i>')} = 2${raiz(N)}`)}.`],
        [`Para lograr un margen dado, hacé 1 sobre el margen y elevá al cuadrado.`, `Con 2 puntos: ${M(`${pot(`(${f(1, '0,02')})`, 2)} = 2.500`)}.`],
        ['El tamaño de la población no importa, si es mucho mayor que la muestra.', ''],
        ['Un mal sorteo no se arregla con más gente.', 'Si contesta solo quien quiere, el margen no vale.']
      ],
      fig: () => svg(340, 112, seg(20, 50, 12.5) + seg(52, 50, 6.25) + seg(84, 50, 3.125) + T(6, 12, '64 personas', 'f izq') + T(6, 44, '256', 'f izq') + T(6, 76, '1.024', 'f izq') + T(170, 106, 'cada vez, el cuádruple de gente y la mitad del margen'), 'Tres segmentos: con 64 personas, 256 y 1.024. Cada uno mide la mitad que el anterior'),
      ejemplo: {
        t: 'Una encuesta a 256 personas tiene 6,25 puntos de margen. ¿A cuántas hay que preguntar para tener 2,5?',
        pasos: [
          ['2,5 puntos = 0,025', 'Pasamos el margen a decimal.'],
          [`${f(1, raiz(N))} = 0,025`, 'Lo que buscamos.'],
          [`${raiz(N)} = ${f(1, '0,025')} = 40`, 'Despejamos la raíz.'],
          [`${N} = ${pot(40, 2)} = 1.600`, 'Elevamos al cuadrado: 1.600 personas.']
        ]
      },
      cuidado: 'Con el doble de personas el margen no baja a la mitad. Baja mucho menos.',
      videos: [['mitad-del-margen', 'Más preciso sale caro']],
      ej: [
        {
          tipo: 'num', ini: [2], rnd: () => [elegir(1, 2, 2.5, 5, 6.25, 10, 12.5, 20)],
          make: g => ({
            q: `¿A cuántas personas hay que preguntar para tener un margen de ${n(g)} ${g === 1 ? 'punto' : 'puntos'}?`, r: red((100 / g) ** 2), u: 'personas',
            pistas: [`Escribí ${n(g)} ${g === 1 ? 'punto' : 'puntos'} como decimal.`, `${M(raiz(N) + ` = ${f(1, n(g / 100))} = ${n(100 / g)}`)}. Falta un paso.`],
            err: [[100 / g, `Esa es la raíz de ${N}. Ahora hay que elevar al cuadrado.`]],
            por: M(`${pot(n(100 / g), 2)} = ${n(red((100 / g) ** 2))}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [300, 2], rnd: () => { let l; do l = [100 * azar(2, 15), elegir(2, 3, 4)]; while (l[0] === 400 && l[1] === 2); return l; },
          make: (a, k) => ({
            q: `Se encuestó a ${n(a)} personas. ¿A cuántas habría que preguntar para que el margen sea ${['', '', 'la mitad', 'la tercera parte', 'la cuarta parte'][k]}?`, r: a * k * k, u: 'personas',
            pistas: ['El margen depende de la raíz de la cantidad de personas.', `La raíz tiene que ser ${k} veces mayor. ¿Y la cantidad?`],
            err: [[a * k, `Con ${k} veces más personas, la raíz no crece ${k} veces.`]],
            por: M(`${n(a)} · ${pot(k, 2)} = ${n(a * k * k)}`) + '.'
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: k => { const Q = ['Una radio pide que la llamen para opinar. Llaman 20.000 personas.', 'Se sortean 900 nombres de la lista completa de socios y contestan casi todos.', 'Para saber cuánto deporte hace un barrio se pregunta a 3.000 personas en la puerta de un gimnasio.', 'Se sortean 1.200 hogares de todo el país, que tiene 15 millones.'][k], ok = [1, 0, 1, 0][k], G = ['Llama solo quien quiere: no hay sorteo.', 'Hay sorteo y todos podían salir elegidos.', 'En un gimnasio se encuentra a quienes hacen deporte.', 'Hay sorteo. El tamaño del país no importa.'][k]; return {
            q: `${Q} ¿Vale la fórmula del margen?`, ok, ops: ['Sí', 'No: la muestra no se eligió por sorteo'],
            pistas: ['¿Cómo se eligió a quién preguntar?', '¿Todos tenían la misma posibilidad de salir?'],
            err: [[1 - ok, G]], por: G
          }; }
        },
        {
          tipo: 'op', ini: [500, 100000, 20000000], rnd: () => [100 * azar(3, 20), 100000 * azar(1, 5), 1000000 * azar(5, 40)],
          make: (a, b, c) => ({
            q: `Se sortean ${n(a)} personas en una ciudad de ${n(b)} habitantes y ${n(a)} en un país de ${n(c)}. ¿Qué encuesta tiene menor margen?`, ok: 2, ops: ['La de la ciudad', 'La del país', 'Tienen el mismo margen'],
            pistas: ['Mirá qué aparece en la fórmula del margen.', '¿Aparece el tamaño de la población?'],
            err: [[0, 'La población no aparece en la fórmula.'], [1, 'La población no aparece en la fórmula.']],
            por: `Las dos tienen ${M(f(1, raiz(n(a))))}. Las dos poblaciones son mucho mayores que la muestra.`
          })
        },
        {
          tipo: 'txt', q: 'Un sitio web publica una votación abierta: contestaron 50.000 personas. Otro equipo sorteó 400. ¿En cuál confiás más?',
          modelo: 'En la de 400. Se eligieron por sorteo, y se sabe el margen: 5 puntos. En la votación abierta contesta quien quiere, quizás varias veces. No representa a la población, y con más respuestas eso no se arregla.',
          mirar: ['Habla de cómo se eligió a cada grupo.', 'Dice que la cantidad no arregla un mal sorteo.']
        }
      ]
    },
    {
      id: 'azar', t: 'Prueba de hipótesis', sec: 'Sección 4', pag: '189 y 190', antes: ['riesgo'],
      meta: 'Decidir si un resultado se puede explicar por azar.',
      esencial: [
        ['Fijá el límite antes de mirar los datos.', 'Es común el 5 %.'],
        ['Suponé que no hay ningún efecto: todo fue azar.', 'Calculá la media y el desvío en ese caso.'],
        ['Buscá la probabilidad de un resultado así o más extremo.', 'No alcanza con el número exacto: cada uno, solo, es poco probable.'],
        ['Si es menor que el límite, se descarta la casualidad.', 'Si no, el azar alcanza para explicarlo.'],
        ['No es una prueba matemática.', 'Es una razón más fuerte o más débil.']
      ],
      fig: () => { const v = u => Math.exp(-((u - 50) ** 2) / 50) / (5 * Math.sqrt(2 * Math.PI)); let s = L(10, 110, 330, 110); for (let k = 35; k <= 65; k++) s += R(15 + (k - 35) * 10, 110 - v(k) * 1100, 9, v(k) * 1100, k >= 61 ? 'n' : 'g'); [40, 50, 61].forEach(k => s += T(19.5 + (k - 35) * 10, 126, k)); return svg(340, 132, s + T(292, 84, '1,8 %'), 'Barras centradas en 50. Las de 61 en adelante están oscuras y suman 1,8 %'); },
      ejemplo: {
        t: 'Alguien dice que adivina cara o ceca. En 900 tiros acierta 482. Con un límite de 5 %, ¿fue casualidad?',
        pasos: [
          ['900 · 0,5 = 450', `Aciertos esperados por azar. El desvío es ${M(`${raiz('450 · 0,5')} = 15`)}.`],
          [`${f('481,5 − 450', 15)} = 2,1`, '482 o más: la barra empieza en 481,5.'],
          ['1 − 0,9821 = 0,0179', 'Por azar pasa 1,8 % de las veces.'],
          ['1,8 % es menor que 5 %', 'Se descarta la casualidad.'],
          ['hay que repetir la prueba', 'Es una razón fuerte, no una certeza.']
        ]
      },
      cuidado: 'Que el azar alcance para explicarlo no prueba que fue azar. Quizás faltan datos.',
      videos: [['casualidad-o-no', '¿Casualidad o no?']],
      ej: [
        {
          tipo: 'num', ini: [900, .5, 15, 1.9], rnd: () => { let l; do l = [...elegir([100, .5, 5], [900, .5, 15], [36, .5, 3], [324, .5, 9], [196, .5, 7], [900, .1, 9]), elegir(.5, 1.5, 1.9, 2.1, 2.5)]; while (!Number.isInteger(red(l[0] * l[1] + l[3] * l[2] + .5, 4)) || l[0] === 100 && l[3] === 2.5); return l; },
          make: (a, b, s, z) => { const q1 = red(a * b), k = red(q1 + z * s + .5); return {
            q: `Si todo es azar, en ${a} pruebas con probabilidad ${n(b)} se esperan ${q1} aciertos, con desvío ${s}. ¿Qué probabilidad hay de tener ${k} o más?${TZ}`, r: red(1 - Z[z], 4),
            pistas: [`¿Dónde empieza la barra del ${k}?`, `Estandarizá ${n(k - .5)}: da ${n(z)}. Buscá lo que hay a la derecha.`],
            err: [[Z[z], `Esa es la probabilidad de tener menos de ${k}.`]],
            por: `${M(`${f(`${n(k - .5)} − ${q1}`, s)} = ${n(z)}`)}. ${M(`1 − ${n(Z[z])} = ${n(red(1 - Z[z], 4))}`)}.`
          }; }
        },
        {
          tipo: 'op', ini: [.03, 5], rnd: () => { let l; do l = [elegir(.002, .008, .012, .03, .04, .06, .08, .2), elegir(1, 5)]; while (red(l[0] * 100) === l[1]); return l; },
          make: (a, b) => { const ok = a * 100 < b ? 0 : 1, G = `${n(red(a * 100, 1))} % es ${ok ? 'mayor' : 'menor'} que ${b} %.`; return {
            q: `Se fijó un límite de ${b} %. Si no hubiera efecto, un resultado así o más extremo pasaría con probabilidad ${n(a)}. ¿Qué se decide?`, ok, ops: ['Se descarta la casualidad', 'El azar alcanza para explicarlo'],
            pistas: [`Escribí ${n(a)} como porcentaje.`, `¿${n(red(a * 100, 1))} % es menor que el límite?`],
            err: [[1 - ok, G]], por: G
          }; }
        },
        {
          tipo: 'num', ini: [400, 218], rnd: () => { const a = elegir(144, 256, 400, 1600), s = Math.sqrt(a) / 2; return [a, a / 2 + s * elegir(1, 1.5, 2, 2.5, 3)]; },
          make: (a, k) => { const s = Math.sqrt(a) / 2; return {
            q: `Una planta brota la mitad de las veces. Con un abono, brotaron ${n(k)} de ${n(a)}. Si el abono no hiciera nada, ¿a cuántos desvíos de la media estaría ese resultado?`, r: (k - a / 2) / s,
            pistas: ['Suponé que el abono no hace nada. ¿Cuántas se esperan? ¿Con qué desvío?', `Se esperan ${n(a / 2)}, con desvío ${n(s)}.`],
            err: [[k - a / 2, 'Esa es la diferencia. Ahora hay que dividir por el desvío.']].filter(z => z[0] !== (k - a / 2) / s),
            por: M(`${f(`${n(k)} − ${n(a / 2)}`, n(s))} = ${n((k - a / 2) / s)}`) + '.'
          }; }
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: k => ({
            q: `${['Se prueba si un método mejora las notas. Con el método aprobaron 40 de 60.', 'Se sospecha que una moneda da demasiadas caras. Salieron 130 en 220 tiros.', 'Se prueba si un repelente reduce las picaduras. Hubo 25 picados de 80.'][k]} ¿Qué probabilidad hay que calcular, suponiendo que no hay efecto?`,
            ok: [1, 1, 2][k], ops: [['Exactamente 40', '40 o más', '40 o menos'], ['Exactamente 130', '130 o más', '130 o menos'], ['Exactamente 25', '25 o más', '25 o menos']][k],
            pistas: ['¿Qué otros resultados también habrían llamado la atención?', '¿La sospecha apunta a muchos o a pocos?'],
            err: [[0, 'Un número exacto casi siempre es poco probable. No dice nada.'], [[2, 2, 1][k], 'Esos resultados apuntan para el otro lado.']],
            por: ['Buscamos una mejora: cuentan los valores más altos.', 'Se sospecha de más caras: cuentan los valores más altos.', 'Buscamos una baja: cuentan los valores más chicos.'][k]
          })
        },
        {
          tipo: 'txt', q: 'Una crema prometía mejorar la piel. De 100 personas mejoraron 70. ¿Alcanza para decir que la crema sirve? ¿Qué dato falta?',
          modelo: 'No alcanza. Ahora hay que saber cuántas mejoran sin la crema. Si sin crema también mejoran 70 de cada 100, no hizo nada. Lo más seguro es comparar con otro grupo, elegido por sorteo, que no la use.',
          mirar: ['Pide la comparación con quienes no la usan.', 'Habla de un sorteo.']
        }
      ]
    },
    {
      id: 'errores', t: 'Los dos tipos de error', sec: 'Sección 4.1', pag: '190 y 191', antes: ['azar'],
      meta: 'Distinguir falsa alarma de oportunidad perdida y no caer en la trampa de probar muchas veces.',
      esencial: [
        ['Falsa alarma: decir que hay efecto cuando fue azar.', ''],
        ['Oportunidad perdida: no detectar un efecto que existe.', ''],
        ['Un límite más exigente baja las falsas alarmas y sube las oportunidades perdidas.', 'Cuál es peor depende del caso.'],
        ['Si se hacen muchas pruebas, es esperable alguna falsa alarma.', 'Con un límite de 5 %, 1 de cada 20.'],
        ['Para "al menos una", calculá lo contrario.', 'Es 1 menos la probabilidad de que no haya ninguna.']
      ],
      fig: () => { let s = ''; for (let i = 0; i < 40; i++) s += R(35 + (i % 10) * 27, 10 + Math.floor(i / 10) * 24, 23, 20, i === 13 || i === 28 ? 'n' : 'b'); return svg(340, 128, s + T(170, 122, '40 pruebas sin efecto: se esperan 2 falsas alarmas'), 'Cuarenta casilleros, uno por prueba. Dos están marcados: son las falsas alarmas esperadas'); },
      ejemplo: {
        t: 'Se prueban 10 tés que no curan nada, con un límite de 5 %. ¿Qué probabilidad hay de que alguno parezca servir?',
        pasos: [
          ['0,95', 'Probabilidad de que un té no dé falsa alarma.'],
          [`${pot('0,95', 10)} ≈ 0,60`, 'Probabilidad de que ninguno la dé.'],
          ['1 − 0,60 = 0,40', 'Probabilidad de al menos una.'],
          ['40 %', 'No es raro que uno parezca servir, aunque ninguno sirve.']
        ]
      },
      cuidado: 'Quien muestra solo la prueba que dio bien engaña. Preguntá cuántas se hicieron.',
      videos: [['veinte-remedios', 'Veinte remedios inútiles']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: k => { const Q = ['Un detector de humo suena y no hay fuego.', 'Un fertilizante sirve, pero el ensayo concluye que no hay pruebas de que sirva.', 'Un ensayo dice que un juego mejora la memoria, y en realidad fue casualidad.', 'Una persona está enferma y el análisis no lo detecta.'][k], ok = [0, 1, 0, 1][k], G = ['Se avisó algo que no pasaba.', 'El efecto existía y no se detectó.', 'Se anunció un efecto que no existe.', 'Algo que existía no se detectó.'][k]; return {
            q: `${Q} ¿Qué error es?`, ok, ops: ['Falsa alarma', 'Oportunidad perdida'],
            pistas: ['¿Había algo o no había nada?', '¿Se avisó o no se avisó?'], err: [[1 - ok, G]], por: G
          }; }
        },
        {
          tipo: 'num', ini: [60, 5], rnd: () => { const b = elegir(1, 5, 10); return [b === 1 ? 100 * azar(1, 9) : 20 * azar(2, 15), b]; },
          make: (a, b) => ({
            q: `Se prueban ${a} productos que no tienen ningún efecto, con un límite de ${b} %. ¿Cuántas falsas alarmas se esperan?`, r: red(a * b / 100, 2),
            pistas: ['¿Con qué probabilidad da falsa alarma cada uno?', `Calculá el ${b} % de ${a}.`],
            err: [[0, 'Que ninguno sirva no evita las falsas alarmas.'], [red(a - a * b / 100, 2), 'Esos son los que no dan falsa alarma.']],
            por: M(`${a} · ${n(b / 100)} = ${n(red(a * b / 100, 2))}`) + '.'
          })
        },
        {
          tipo: 'num', ini: [2, 10], rnd: () => [azar(2, 3), elegir(10, 20)],
          make: (k, b) => { const q1 = 1 - b / 100, r = red(100 * (1 - q1 ** k), 4); return {
            q: `Se hacen ${k} pruebas independientes de algo que no tiene efecto, con un límite de ${b} %. ¿Qué probabilidad hay de tener al menos una falsa alarma?`, r, u: '%',
            pistas: ['Calculá primero la probabilidad de que no haya ninguna.', `Es ${M(pot(n(q1), k))}. Restala de 1.`],
            err: [[b * k, 'Sumar cuenta dos veces los casos con más de una falsa alarma.'], [red(100 * q1 ** k, 4), 'Esa es la probabilidad de que no haya ninguna.']],
            por: M(`1 − ${pot(n(q1), k)} = ${n(red(1 - q1 ** k, 6))}`) + `: ${n(r)} %.`
          }; }
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 3)],
          make: k => { const Q = ['El límite pasa de 5 % a 1 %. ¿Qué pasa con las falsas alarmas?', 'El límite pasa de 5 % a 1 %. ¿Qué pasa con las oportunidades perdidas?', 'El límite pasa de 5 % a 10 %. ¿Qué pasa con las falsas alarmas?', 'El límite pasa de 5 % a 10 %. ¿Qué pasa con las oportunidades perdidas?'][k], ok = [1, 0, 0, 1][k], G = ['Se necesita un resultado más raro: se avisa menos veces.', 'Se avisa menos veces: se escapan más efectos verdaderos.', 'Alcanza con un resultado menos raro: se avisa más veces.', 'Se avisa más veces: se escapan menos efectos verdaderos.'][k]; return {
            q: Q, ok, ops: ['Aumentan', 'Disminuyen'],
            pistas: ['¿Con ese límite es más fácil o más difícil descartar la casualidad?', 'Un error baja cuando el otro sube.'], err: [[1 - ok, G]], por: G
          }; }
        },
        {
          tipo: 'txt', q: 'Una publicidad dice: "Probado: la pulsera mejora el equilibrio". Averiguás que hicieron 30 pruebas y publicaron una. ¿Qué pensás?',
          modelo: 'Con un límite de 5 %, en 30 pruebas de algo inútil se esperan 1 o 2 falsas alarmas. Que una haya dado bien no prueba nada. Tendrían que mostrar las 30, o repetir esa prueba con datos nuevos.',
          mirar: ['Calcula cuántas falsas alarmas se esperan.', 'Pide ver todas las pruebas o repetir.']
        }
      ]
    }
  ],

  diag: [
    { t: 'esperado', q: 'Un juego paga $10.000 con probabilidad 0,1 y nada si no. ¿Cuánto se cobra en promedio?', ok: 2, ops: ['$5.000', '$10.000', '$1.000'], err: { 0: 'Ese es el promedio de 10.000 y 0, sin mirar las probabilidades.', 1: 'Eso se cobra una de cada 10 veces.' } },
    { t: 'esperado', q: '¿Cuándo es justo un juego?', ok: 0, ops: ['Cuando la ganancia esperada es 0', 'Cuando se gana la mitad de las veces', 'Cuando todos los premios son iguales'], err: { 1: 'También importa cuánto se gana y cuánto se pierde.', 2: 'Importan las probabilidades y el precio.' } },
    { t: 'riesgo', q: 'Un seguro cuesta más que la pérdida esperada. ¿Puede convenir?', ok: 1, ops: ['No, nunca', 'Sí, si no se podría soportar la pérdida', 'Sí, porque así se gana plata en promedio'], err: { 0: 'Cuando se decide una sola vez, importa también el peor caso.', 2: 'En promedio se pierde. La ventaja es otra.' } },
    { t: 'riesgo', q: 'Duplicás la apuesta cada vez que perdés a cara o ceca. En promedio, ¿qué pasa?', ok: 0, ops: ['No se gana ni se pierde', 'Se gana siempre', 'Se gana un poco'], err: { 1: 'Si se acaba el dinero, se pierde todo lo apostado.', 2: 'Las pocas pérdidas enormes compensan todas las ganancias chicas.' } },
    { t: 'margen', q: '¿Qué margen tiene una encuesta por sorteo a 100 personas?', ok: 1, ops: ['1 punto', '10 puntos', '100 puntos'], err: { 0: `El margen es 1 sobre la raíz de 100, no 1 sobre 100.`, 2: 'El margen es 1 sobre la raíz de 100: 0,1.' } },
    { t: 'margen', q: 'Una encuesta da 48 % con 3 puntos de margen. ¿Se puede asegurar que no hay mayoría?', ok: 2, ops: ['Sí, porque 48 es menor que 50', 'Sí, con toda certeza', 'No: el 50 % está dentro del intervalo'], err: { 0: 'Ahora hay que tener en cuenta el margen: llega hasta 51 %.', 1: 'Una encuesta nunca da certeza.' } },
    { t: 'mitad', q: 'Querés la mitad del margen. ¿A cuántas personas hay que encuestar?', ok: 1, ops: ['Al doble', 'Al cuádruple', 'A la mitad'], err: { 0: 'Con el doble, la raíz no llega a duplicarse.', 2: 'Con menos personas, el margen crece.' } },
    { t: 'mitad', q: 'En una votación web abierta contestan 100.000 personas. ¿Qué margen tiene?', ok: 0, ops: ['No se puede calcular: no hubo sorteo', 'Casi 0', '1 punto'], err: { 1: 'Muchas respuestas no arreglan un mal sorteo.', 2: 'La fórmula vale solo con sorteo.' } },
    { t: 'azar', q: 'Para ver si un resultado fue casualidad, ¿qué se supone primero?', ok: 2, ops: ['Que el efecto existe', 'Que los datos están mal', 'Que no hay ningún efecto'], err: { 0: 'Es al revés: se mira qué daría el azar solo.', 1: 'Se trabaja con los datos obtenidos.' } },
    { t: 'azar', q: 'Con un límite de 5 %, la probabilidad da 0,2. ¿Qué se concluye?', ok: 1, ops: ['Se descarta la casualidad', 'El azar alcanza para explicarlo', 'Se probó que fue azar'], err: { 0: '20 % es mayor que 5 %.', 2: 'Que alcance no prueba que haya sido eso.' } },
    { t: 'errores', q: 'Un remedio inútil parece servir en un ensayo. ¿Qué error es?', ok: 0, ops: ['Una falsa alarma', 'Una oportunidad perdida', 'Ninguno'], err: { 1: 'Eso sería no detectar un remedio que sirve.', 2: 'Se concluyó algo falso.' } },
    { t: 'errores', q: 'Se prueban 100 cosas inútiles con un límite de 5 %. ¿Cuántas parecerán servir?', ok: 2, ops: ['Ninguna', '1', 'Unas 5'], err: { 0: 'El límite acepta 5 falsas alarmas cada 100.', 1: 'Se espera el 5 % de 100, que son 5.' } }
  ],

  examen: [
    {
      temas: ['esperado'], q: ['En una kermés se saca una bolita. De cada 20, una paga $12.000 y cuatro pagan $2.000. Jugar cuesta $1.500.', ['¿Cuánto se cobra en promedio?', '¿El juego es justo?', '¿Cuánto gana la kermés, más o menos, con 300 jugadas?']],
      res: [`<b>a)</b> ${M('12.000 · 0,05 + 2.000 · 0,2 = 1.000')}: $1.000.`, '<b>b)</b> No: se pierden $500 por jugada, en promedio.', `<b>c)</b> ${M('300 · 500 = 150.000')}: unos $150.000.`],
      si: 'Descuenta el precio y explica el promedio.', no: 'Promediar los premios sin sus probabilidades.'
    },
    {
      temas: ['riesgo'], q: ['Una moto vale $3.000.000. La probabilidad de robo en el año es 0,03 y el seguro cuesta $125.000.', ['¿Cuál es la pérdida esperada sin seguro?', '¿Qué conviene mirar si es la única moto de una familia?', '¿Y si es una empresa con 2.000 motos?']],
      res: [`<b>a)</b> ${M('3.000.000 · 0,03 = 90.000')}: $90.000.`, '<b>b)</b> También el peor caso: perder $3.000.000 de una vez. Puede convenir pagar $35.000 más en promedio.', '<b>c)</b> El promedio: con tantas motos, el resultado se acerca al valor esperado.'],
      si: 'Distingue promedio y peor caso.', no: 'Contestar solo con el promedio en b.'
    },
    {
      temas: ['margen'], q: ['Una encuesta por sorteo a 1.600 personas da 46 % a favor de una obra.', ['¿Cuál es el margen?', '¿Entre qué valores está el verdadero, con 95 % de confianza?', '¿Se puede decir que la mayoría no está a favor?']],
      res: [`<b>a)</b> ${M(`${f(1, 40)} = 0,025`)}: 2,5 puntos.`, '<b>b)</b> Entre 43,5 % y 48,5 %.', '<b>c)</b> Sí, con 95 % de confianza: todo el intervalo está por debajo de 50 %.'],
      si: 'Calcula el intervalo y lo compara con 50.', no: 'Contestar solo porque 46 es menor que 50.'
    },
    {
      temas: ['mitad'], q: ['Un equipo encuestó por sorteo a 625 personas y quiere más precisión.', ['¿Cuántas necesita para la mitad del margen?', '¿Conviene cambiar el sorteo por 20.000 respuestas voluntarias en una red social?']],
      res: [`<b>a)</b> ${M('625 · 4 = 2.500')} personas.`, '<b>b)</b> No: contesta quien quiere. Ese error no se arregla con más respuestas.'],
      si: 'Multiplica por 4 y defiende el sorteo.', no: 'Contestar 1.250.'
    },
    {
      temas: ['azar'], q: [`Sin entrenamiento, la mitad de los perros cumple una orden. Con un entrenamiento nuevo la cumplieron 176 de 324. El límite es 5 %.${TZ}`, ['¿Qué se espera si el entrenamiento no hace nada? ¿Con qué desvío?', '¿Qué probabilidad hay de 176 o más por azar?', '¿Qué se decide?']],
      res: ['<b>a)</b> 162 perros, con desvío 9.', `<b>b)</b> ${M(`${f('175,5 − 162', 9)} = 1,5`)}: ${M('1 − 0,9332 = 0,0668')}.`, '<b>c)</b> 6,7 % es más que 5 %: el azar alcanza para explicarlo. No prueba que el entrenamiento sea inútil.'],
      si: 'Compara con el límite y no afirma de más.', no: 'Decir que se probó que no sirve.'
    },
    {
      temas: ['errores'], q: ['Un laboratorio prueba 80 plantas que no curan nada, con un límite de 5 %.', ['¿Cuántas falsas alarmas se esperan?', 'Publica solo una que "funcionó". ¿Le creés?', 'Si baja el límite a 1 %, ¿qué error crece?']],
      res: [`<b>a)</b> ${M('80 · 0,05 = 4')}.`, '<b>b)</b> No: se esperaban unas 4 aunque ninguna sirviera. Habría que repetir la prueba con esa planta.', '<b>c)</b> La oportunidad perdida: se escaparían más plantas que sí sirven.'],
      si: 'Cuenta las falsas alarmas esperadas y pide repetir la prueba.', no: 'Confiar porque pasó el límite.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[13].resumen = {
  esperado: [
    ['Valor esperado', 'Es lo que se cobra en promedio, a la larga. Multiplicá cada resultado por su probabilidad y sumá.', '$5.000 con probabilidad 0,1 y $1.000 con probabilidad 0,3:<br>{5.000 · 0,1 + 1.000 · 0,3 = 800}.', '', 'Puede ser un número que nunca sale.'],
    ['Juego justo', 'En promedio, nadie gana ni pierde: se paga lo mismo que se cobra.', 'Si se cobran $800 en promedio, el precio justo es $800.', '', '']
  ],
  riesgo: [
    ['Promedio y peor caso', 'Si se decide una sola vez y la pérdida puede ser grave, el promedio no alcanza.', 'Un seguro se paga aunque en promedio se pierda: evita lo que no se podría afrontar.', '', 'Si la decisión se repite muchas veces y las pérdidas son chicas, manda el promedio.'],
    ['Duplicar la apuesta', 'Se gana poco casi siempre y se pierde mucho muy pocas veces. En promedio, nada.', 'Con 5 apuestas desde $500: 31 veces de 32 se ganan $500; 1 vez se pierden $15.500.', '', '']
  ],
  margen: [
    ['Margen de una encuesta', 'Es cuánto puede alejarse el resultado del valor verdadero. Cuanta más gente, menor es.', 'Con 2.500 personas: {[1/√2.500] = 0,02}, 2 puntos.', 'Con {n} personas, {[1/√n]}.', 'Con sorteo y una muestra grande, pero mucho menor que la población. Se cumple unas 95 de cada 100 veces.']
  ],
  mitad: [
    ['La mitad del margen', 'Hay que preguntar a 4 veces más personas.', 'Con 256, el margen es 6,25 puntos. Con 1.024, 3,125.', '{[1/√(4n)] = [1/2] · [1/√n]}', 'Más respuestas no arreglan un mal sorteo.']
  ],
  azar: [
    ['¿Fue casualidad?', 'Suponé que no hay efecto. Mirá qué tan raro sería un resultado así o más extremo.', '482 aciertos o más en 900 tiros pasan 1,8 % de las veces. Con un límite de 5 %, se descarta la casualidad.', '', 'El límite se fija antes de mirar los datos.']
  ],
  errores: [
    ['Dos errores', 'Falsa alarma: creer en un efecto que no existe. Oportunidad perdida: no ver uno que existe.', 'Suena la alarma y no hay fuego. Hay fuego y no suena.', '', 'Si baja uno, sube el otro.'],
    ['Probar muchas veces', 'Con muchas pruebas, alguna va a dar bien por azar.', '100 pruebas inútiles con límite de 5 %: unas 5 falsas alarmas.', '', 'Preguntá siempre cuántas se hicieron.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[13].figs = { esperado: 0, riesgo: 1, margen: 0, mitad: 0, azar: 0, errores: 1 };
