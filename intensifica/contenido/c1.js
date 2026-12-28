// Capítulo 1. Funciones por partes
CAPS[1] = (() => {
return {
  num: 1, titulo: 'Funciones por partes: valor absoluto y parte entera', corto: 'funciones por partes', neg: true,
  mapa: [['partes'], ['salto', 'modulo'], ['entera', 'distancias'], ['intervalo']],
  fuera: 'Quedan fuera el redondeo con parte entera (sección 4.1, páginas 14 y 15) y los problemas de tarifas con tres tramos (página 10): si entran, estudialos del libro.',
  pregunta: 'si pasar de cierto sueldo hace pagar un impuesto, ¿conviene siempre aceptar un aumento?',

  temas: [
    {
      id: 'partes', t: 'Funciones definidas por partes', sec: 'Sección 1', pag: '7 y 8', antes: [],
      meta: 'Calcular salidas y entradas de una función que cambia de regla.',
      esencial: [
        ['Una función por partes tiene su dominio dividido en tramos, con una regla en cada uno.', 'Sigue siendo una sola función: cada entrada está en un solo tramo y tiene una sola salida.'],
        ['Primero mirás en qué tramo está la entrada. Después usás la regla de ese tramo.', 'Las otras reglas no se usan.'],
        ['Para ir de la salida a la entrada, probás en cada tramo.', 'Una solución vale solo si cae en el tramo de la regla que usaste.'],
        [`En una tarifa, ${m(`${x} − 4`)} cuenta lo que pasa de 4.`, 'No cuenta todo: solo el excedente.']
      ],
      fig: () => ejes({ ex: [0, 10, 2], ey: [0, 10, 2], alto: 170, curvas: [[[[0, 4], [4, 4]]], [[[4, 4], [10, 10]]]], puntos: [[0, 4, '', 9, -8, 1], [4, 4, '(4; 4)', 8, 16]], nx: 'x', rot: 'Un tramo horizontal a la altura 4 desde 0 hasta 4 y después un tramo que sube en línea recta hasta el punto (10; 10)' }),
      ejemplo: {
        t: `Un envío cuesta $4.000 hasta 4 kg. Si pesa más, se suman $1.000 por cada kilo que pasa de 4. ¿Qué paquete cuesta $9.000?`,
        pasos: [
          ['4.000 no es 9.000', 'En el primer tramo todas las salidas son 4.000: no hay solución ahí.'],
          [`4.000 + 1.000(${x} − 4) = 9.000`, 'Regla del segundo tramo.'],
          [`${x} − 4 = 5`, 'Restamos 4.000 y dividimos por 1.000.'],
          [`${x} = 9`, 'Es mayor que 4: está en su tramo, así que vale.']
        ],
        fin: 'El paquete pesa 9 kg.'
      },
      cuidado: `Si buscás un costo de $2.000, la segunda regla da ${m(`${x} = 2`)}. Pero 2 no es mayor que 4: no está en ese tramo. Ningún paquete cuesta $2.000.`,
      videos: [['una-regla-por-tramo', 'Una regla para cada tramo']],
      ej: [
        {
          tipo: 'num', ini: [3, 2, 7, 5], rnd: () => { const c = azar(1, 4); return [c, azar(2, 4), azar(5, 12), c + azar(1, 6)]; },
          make: (c, a, b, v) => ({
            q: `${sist('f(x)', [[`${a}${x}`, `${x} ≤ ${c}`], [`${x} + ${b}`, `${x} > ${c}`]])}Calculá ${m(`f(${v})`)}.`, r: v + b,
            pistas: [`¿${v} cumple ${m(`${x} ≤ ${c}`)} o ${m(`${x} > ${c}`)}?`, 'Está en el segundo tramo. Usá solo esa regla.'],
            err: [[a * v, `Usaste la primera regla, que vale hasta ${c}. ${v} está en el otro tramo.`], [a * v + v + b, 'Sumaste las dos reglas. A cada entrada le toca una sola.']],
            por: `${v} es mayor que ${c}, así que vale la segunda regla: ${m(`${v} + ${b} = ${v + b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [-3, 1, 5], rnd: () => [azar(-6, -2), azar(0, 3), azar(4, 9)],
          make: (v, c, b) => ({
            q: `${sist('g(x)', [[`${pot(x, 2)}`, `${x} ≤ ${c}`], [`${b} − ${x}`, `${x} > ${c}`]])}Calculá ${m(`g(${n(v)})`)}.`, r: v * v,
            pistas: [`¿En qué tramo está ${n(v)}?`, `Usá la primera regla. El cuadrado de ${n(v)} es ${m(`(${n(v)}) · (${n(v)})`)}.`],
            err: [[-v * v, 'El cuadrado de un número negativo es positivo.'], [b - v, 'Esa es la segunda regla. Mirá la condición de cada tramo.']],
            por: `${n(v)} es menor que ${c}: vale la primera regla. ${m(`${pot(v, 2)} = ${v * v}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 6000, 1500, 8], rnd: () => { const k = azar(2, 6); return [k, azar(4, 9) * 1000, elegir(500, 800, 1500, 1800), k + azar(2, 9)]; },
          make: (k, f, c, v) => ({
            q: `Un taller cobra ${m('$' + n(f))} por los arreglos de hasta ${k} horas. Si llevan más, suma ${m('$' + n(c))} por cada hora que pasa de ${k}. ¿Cuánto cuesta uno de ${v} horas?`, r: f + c * (v - k), u: 'pesos',
            pistas: [`¿Cuántas horas pasan de ${k}?`, `Son ${v - k} horas de más, y se suman a los ${n(f)}.`],
            err: [[f + c * v, `Cobraste ${v} horas de más. Solo ${v - k} pasan de ${k}.`], [c * (v - k), `Falta lo que cubre las primeras ${k} horas.`], [c * v, `Las primeras ${k} horas tienen un precio fijo.`]],
            por: `${m(`${n(f)} + ${n(c)} · (${v} − ${k}) = ${n(f + c * (v - k))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [5, 7000, 900, 6], rnd: () => [azar(2, 9), azar(3, 9) * 1000, azar(3, 12) * 100, azar(2, 10)],
          make: (k, f, c, e) => ({
            q: `Una tarifa es ${m('$' + n(f))} hasta ${k} km y suma ${m('$' + n(c))} por cada kilómetro que pasa de ${k}. Alguien pagó ${m('$' + n(f + c * e))}. ¿Cuántos kilómetros hizo?`, r: k + e, u: 'km',
            pistas: [`Pagó más de ${n(f)}: ¿en qué tramo está?`, `Resolvé ${m(`${n(f)} + ${n(c)}(${x} − ${k}) = ${n(f + c * e)}`)}.`],
            err: [[e, `Esos son los kilómetros que pasan de ${k}. Ahora hay que sumar los primeros ${k}.`]],
            por: `Pagó ${m(`${n(f + c * e)} − ${n(f)} = ${n(c * e)}`)} de más, que son ${e} kilómetros de excedente. En total, ${m(`${k} + ${e} = ${k + e}`)}, que es mayor que ${k}.`
          })
        },
        {
          tipo: 'txt', q: `${sist('h(x)', [[`${x} + 6`, `${x} < 0`], [`2${x} + 1`, `${x} ≥ 0`]])}Alguien busca las entradas con salida 9 y contesta "${m(`${x} = 3`)} y ${m(`${x} = 4`)}". ¿Las dos valen?`,
          modelo: `Vale solo 4. Con la primera regla, ${x} + 6 = 9 da ${x} = 3, pero esa regla se usa si ${x} es menor que 0, y 3 no lo es. Con la segunda, 2${x} + 1 = 9 da ${x} = 4, que es mayor que 0.`,
          mirar: ['Controla cada solución con la condición de su tramo.', 'Descarta el 3 y dice por qué.']
        }
      ]
    },
    {
      id: 'salto', t: 'Saltos en una función por partes', sec: 'Sección 2', pag: '8 a 10', antes: ['partes'],
      meta: 'Decidir si dos tramos se unen y medir el salto si no se unen.',
      esencial: [
        ['En la frontera se calculan las dos reglas, también la que no se usa ahí.', 'Si dan lo mismo, los tramos se unen. Si dan distinto, hay un salto.'],
        ['El salto mide la diferencia entre los dos valores.', 'Vale para tramos de recta o de parábola.'],
        ['El punto lleno pertenece al gráfico. El hueco, no.', 'El hueco marca adónde se acercan las salidas de ese lado.'],
        ['Cobrar la tarifa nueva solo sobre lo que excede evita el salto.', 'En la frontera el excedente es 0: no se agrega nada.']
      ],
      fig: () => ejes({ ex: [0, 8, 2], ey: [0, 8, 2], alto: 170, curvas: [[[[0, 0], [4, 6]]], [[[4, 4], [8, 8]]]], puntos: [[4, 6, 'lleno', -8, -8], [4, 4, 'hueco', 9, 16, 1]], rectas: [[4, 4.4, 4, 5.6, 'eje']], textos: [[4.3, 5.2, 'salto', 'f izq']], nx: 'x', rot: 'Un tramo sube hasta el punto lleno (4; 6). El otro empieza en el punto hueco (4; 4). Entre los dos hay un salto de 2' }),
      ejemplo: {
        t: `¿Hay salto? ${sist('f(x)', [[`3${x} − 1`, `${x} ≤ 2`], [`${pot(x, 2)} + 4`, `${x} > 2`]])}`,
        pasos: [
          ['La frontera es 2', 'Ahí cambia la regla.'],
          ['3 · 2 − 1 = 5', 'Valor de la primera regla. Es la que se usa en 2: punto lleno.'],
          [`${pot(2, 2)} + 4 = 8`, 'Valor de la segunda regla. En 2 no se usa: punto hueco.'],
          ['8 − 5 = 3', 'Dan distinto: hay un salto de 3, hacia arriba.']
        ]
      },
      cuidado: 'No alcanza con mirar que las dos reglas sean rectas. Dos rectas pueden no unirse: hay que calcular las dos en la frontera.',
      videos: [['cobrar-lo-que-excede', 'Un kWh más']],
      ej: [
        {
          tipo: 'num', ini: [3, 2, 1, 4], rnd: () => { let a; do a = [azar(1, 5), azar(2, 4), azar(-5, 5), azar(1, 9)]; while (a[1] * a[0] + a[2] <= a[0] + a[3] || !a[2]); return a; },
          make: (c, a, b, d) => { const u = a * c + b, v = c + d; return {
            q: `${sist('f(x)', [[`${x} + ${d}`, `${x} ≤ ${c}`], [`${a}${x}${mas(b)}`, `${x} > ${c}`]])}¿Cuánto mide el salto en ${m(`${x} = ${c}`)}? Si no hay, escribí 0.`, r: u - v,
            pistas: [`Reemplazá ${x} por ${c} en las dos reglas.`, 'El salto es la diferencia entre los dos valores.'],
            err: [[u, `Ese es el valor de la segunda regla. Ahora hay que compararlo con el de la primera.`], [v, 'Ese es el valor de la primera regla. Ahora hay que compararlo con el de la segunda.']],
            por: `La primera da ${m(`${c} + ${d} = ${v}`)}. La segunda, ${m(`${a} · ${c}${mas(b)} = ${u}`)}. El salto mide ${m(`${u} − ${v} = ${u - v}`)}.`
          }; }
        },
        {
          tipo: 'num', ini: [2, 3, 1], rnd: () => [azar(1, 5), azar(2, 5), azar(1, 9)],
          make: (c, a, b) => ({
            q: `${sist('f(x)', [[`${a}${x} + ${b}`, `${x} < ${c}`], [`${x} + ${N}`, `${x} ≥ ${c}`]])}¿Cuánto tiene que valer ${N} para que los dos tramos se unan?`, r: a * c + b - c,
            pistas: [`En ${m(`${x} = ${c}`)} las dos reglas tienen que dar lo mismo.`, `La primera da ${a * c + b}. Entonces ${m(`${c} + ${N} = ${a * c + b}`)}.`],
            err: [[a * c + b, `Ese es el valor de la primera regla. La segunda ya aporta ${c}.`], [b, `Con ${b} coinciden en 0, no en ${c}.`]],
            por: `${m(`${a} · ${c} + ${b} = ${a * c + b}`)}. Para que ${m(`${c} + ${N}`)} dé lo mismo, ${m(`${N} = ${a * c + b - c}`)}.`
          })
        },
        {
          tipo: 'op', ini: [50, 90, 70], rnd: () => { const p = azar(6, 12) * 10; return [elegir(20, 40, 50, 60), p, p - elegir(10, 20, 30)]; },
          make: (k, p, q) => ({
            q: `Una casa de fotos cobra ${m('$' + p)} por copia hasta ${k} copias. Si pedís más, todas cuestan ${m('$' + q)}. ¿Qué pasa al pedir una más que ${k}?`, ok: 1, ops: ['Se paga un poco más', 'Se paga menos en total', 'Se paga lo mismo'],
            pistas: [`Calculá el costo de ${k} copias y el de ${k + 1}.`, `Son ${m(`${k} · ${p}`)} y ${m(`${k + 1} · ${q}`)}.`],
            err: [[0, `Compará los totales: el precio nuevo vale para todas, no solo para la última.`], [2, 'Calculá los dos totales: no coinciden.']],
            por: `${k} copias cuestan ${m(`${k} · ${p} = ${n(k * p)}`)} pesos. ${k + 1} cuestan ${m(`${k + 1} · ${q} = ${n((k + 1) * q)}`)} pesos. Hay un salto hacia abajo.`
          })
        },
        {
          tipo: 'num', ini: [100, 80, 120, 150], rnd: () => { const k = elegir(50, 100, 150); return [k, azar(5, 9) * 10, azar(11, 18) * 10, k + azar(2, 9) * 10]; },
          make: (k, a, b, v) => ({
            q: `Una tarifa de luz cobra ${m('$' + a)} cada kWh hasta ${k} y ${m('$' + b)} por cada kWh que pasa de ${k}. ¿Cuánto se paga por ${v} kWh?`, r: k * a + (v - k) * b, u: 'pesos',
            pistas: [`Los primeros ${k} kWh se cobran a ${a}. ¿Cuántos quedan?`, `Quedan ${v - k}, a ${b} cada uno.`],
            err: [[v * b, `Cobraste todo a ${b}. Ese precio vale solo para lo que pasa de ${k}.`], [v * a, `Los que pasan de ${k} tienen otro precio.`], [(v - k) * b, `Faltan los primeros ${k} kWh.`]],
            por: `${m(`${k} · ${a} + ${v - k} · ${b} = ${n(k * a)} + ${n((v - k) * b)} = ${n(k * a + (v - k) * b)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Una comisión es el 3 % de las ventas hasta $1.000.000 y el 5 % solo sobre lo que pasa de esa cantidad. Sin graficar, explicá por qué no hay salto en $1.000.000.',
          modelo: 'Justo en $1.000.000 lo que excede es 0, así que el 5 % de lo que excede también es 0. La segunda regla da lo mismo que la primera: el 3 % de $1.000.000, que son $30.000. Como las dos dan igual en la frontera, los tramos se unen.',
          mirar: ['Dice que en la frontera el excedente vale 0.', 'Compara las dos reglas en ese punto.']
        }
      ]
    },
    {
      id: 'modulo', t: 'Función valor absoluto', sec: 'Sección 3', pag: '10 y 11', antes: ['partes'],
      meta: 'Escribir sin barras una expresión con valor absoluto y resolver ecuaciones con barras.',
      esencial: [
        [`El valor absoluto deja igual a los positivos y al 0, y cambia el signo de los negativos.`, `${m('|7| = 7')} y ${m('|−7| = 7')}.`],
        ['Para quitar las barras, buscá dónde lo de adentro vale 0.', `En ${m(`|2${x} − 8|`)} es en 4. De un lado queda igual; del otro se le cambia el signo a todo.`],
        ['En el gráfico, lo que está bajo el eje se refleja hacia arriba.', 'Lo que está por encima queda igual.'],
        [`${m(`|${x} − 5|`)} es la distancia entre ${x} y 5.`, 'Por eso una ecuación con barras suele tener dos soluciones: una a cada lado.']
      ],
      fig: () => ejes({ ex: [-1, 6, 1], ey: [-4, 5, 2], alto: 180, curvas: [[u => 2 * u - 4, 'eje', 0, 2], [u => Math.abs(2 * u - 4)]], puntos: [[2, 0, '']], nx: 'x', rot: 'Gráfico en forma de V con vértice en (2; 0). La parte de la recta que estaba bajo el eje aparece punteada y reflejada hacia arriba' }),
      ejemplo: {
        t: `Resolver |2${x} − 8| = 6`,
        pasos: [
          [`2${x} − 8 = 0 si ${x} = 4`, 'Ahí lo de adentro cambia de signo.'],
          [`2${x} − 8 = 6, ${x} = 7`, 'Tramo desde 4: queda igual. 7 es mayor que 4: vale.'],
          [`−2${x} + 8 = 6, ${x} = 1`, 'Tramo antes de 4: cambian todos los signos. 1 es menor que 4: vale.'],
          ['7 − 4 = 3 y 4 − 1 = 3', 'Control: las dos están a 3 de 4.']
        ]
      },
      cuidado: `Al quitar las barras de ${m(`|2${x} − 8|`)} en el tramo negativo se cambian los dos signos: ${m(`−2${x} + 8`)}. Cambiar solo el primero es un error común.`,
      videos: [['reflejar-bajo-el-eje', 'Barras que doblan un gráfico']],
      ej: [
        {
          tipo: 'num', ini: [3, 12], rnd: () => { const a = azar(2, 6); return [a, a * azar(1, 9) * elegir(1, -1)]; },
          make: (a, b) => ({
            q: `¿Para qué valor de ${x} cambia de signo lo que está entre barras en ${m(`|${a}${x}${mas(-b)}|`)}?`, r: b / a,
            pistas: ['Es donde lo de adentro vale 0.', `Resolvé ${m(`${a}${x}${mas(-b)} = 0`)}.`],
            err: [[-b / a, 'Revisá el signo: reemplazá y fijate si da 0.'], [b, `Ahora hay que dividir por ${a}.`], [-b, `Resolvé la ecuación: no es el número suelto.`]],
            por: `${m(`${a}${x} = ${n(b)}`)}, así que ${m(`${x} = ${n(b / a)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [3, 6], rnd: () => { const a = azar(2, 6); return [a, a * azar(1, 6)]; },
          make: (a, b) => ({
            q: `¿Cómo se escribe ${m(`|${a}${x} − ${b}|`)} sin barras si ${m(`${x} < ${b / a}`)}?`, ok: 2, ops: [m(`${a}${x} − ${b}`), m(`−${a}${x} − ${b}`), m(`−${a}${x} + ${b}`)],
            pistas: ['Probá con 0, que está en ese tramo. ¿Qué signo tiene lo de adentro?', 'Es negativo: se cambia el signo de toda la expresión.'],
            err: [[0, `Con ${m(`${x} = 0`)} daría −${b}, y un valor absoluto no es negativo.`], [1, `Cambiaste el signo de un solo término. Con ${m(`${x} = 0`)} da −${b}.`]],
            por: `En ese tramo lo de adentro es negativo. Se cambia el signo de todo: ${m(`−(${a}${x} − ${b}) = −${a}${x} + ${b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 9], rnd: () => { let a, b; do { a = azar(-6, 9); b = azar(2, 12); } while (!a); return [a, b]; },
          make: (a, b) => ({
            q: `Encontrá las dos soluciones de ${m(`|${x}${mas(-a)}| = ${b}`)}.`, r: [a - b, a + b], rot: ['La menor', 'La mayor'],
            pistas: [`${m(`|${x}${mas(-a)}|`)} es la distancia entre ${x} y ${n(a)}.`, `Buscá los números que están a ${b} de ${n(a)}, uno a cada lado.`],
            err: [[[a + b, a - b], 'Son esos. Escribí primero la menor.'], [[-a - b, -a + b], `Revisá desde dónde se mide: lo de adentro vale 0 en ${n(a)}.`]],
            por: `Desde ${n(a)}, ${b} hacia cada lado: ${m(`${n(a)} − ${b} = ${n(a - b)}`)} y ${m(`${n(a)} + ${b} = ${n(a + b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [3], rnd: () => [azar(2, 5)],
          make: a => ({
            q: `El gráfico de ${m(`${pot(x, 2)} − ${a * a}`)} está bajo el eje entre −${a} y ${a}. ¿Cuánto vale ${m(`|${pot(x, 2)} − ${a * a}|`)} en ${m(`${x} = 0`)}?`, ok: 0, ops: ['' + a * a, '−' + a * a, '0'],
            pistas: [`Calculá primero lo de adentro con ${m(`${x} = 0`)}.`, `Da −${a * a}. ¿Qué hacen las barras?`],
            err: [[1, 'Un valor absoluto nunca es negativo.'], [2, `Vale 0 en −${a} y en ${a}, no en 0.`]],
            por: `Lo de adentro da −${a * a}. Las barras lo cambian a ${a * a}: ese punto se refleja hacia arriba.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué ${m(`|${x} + 2| = −5`)} no tiene solución? Contestá con la idea de distancia.`,
          modelo: `|${x} + 2| es la distancia entre ${x} y −2. Una distancia es 0 o un número positivo, nunca −5. No hay ningún número que lo cumpla.`,
          mirar: ['Lee las barras como una distancia, o dice que nunca dan negativo.', 'No intenta resolverla quitando las barras.']
        }
      ]
    },
    {
      id: 'entera', t: 'Función parte entera', sec: 'Sección 4', pag: '13 a 15', antes: ['salto'],
      meta: 'Calcular la parte entera, contar grupos completos y saber cuándo hay que redondear hacia arriba.',
      esencial: [
        [`La parte entera ${m(`[${x}]`)} es el mayor entero que no supera a ${x}.`, `${m('[4,7] = 4')} y ${m('[6] = 6')}.`],
        [`${m(`[${x}] = 3`)} quiere decir ${m(`3 ≤ ${x} < 4`)}.`, 'El 3 está incluido; el 4, no.'],
        ['Con negativos, mirá hacia la izquierda en la recta.', `${m('[−1,4] = −2')}, porque −1 ya supera a −1,4.`],
        ['Sirve para contar grupos completos.', `Con 50 alfajores se llenan ${m('[8,33] = 8')} cajas de 6.`],
        ['Si la fracción se paga entera, se redondea hacia arriba.', 'Por 2 horas y media se cobran 3; por 2 horas justas, 2.']
      ],
      fig: () => ejes({ ex: [-2, 3, 1], ey: [-2, 2, 1], alto: 170, curvas: [-2, -1, 0, 1, 2].map(k => [[[k, k], [k + 1, k]]]), puntos: [-2, -1, 0, 1, 2].flatMap(k => [[k, k], [k + 1, k, '', 9, -8, 1]]), nx: 'x', rot: 'Escalera de la parte entera: escalones de largo 1, con punto lleno a la izquierda y hueco a la derecha' }),
      ejemplo: {
        t: '¿Cuántos múltiplos de 8 hay entre 1 y 150?',
        pasos: [
          ['8 · 1, 8 · 2, 8 · 3…', 'Los múltiplos son grupos completos de 8.'],
          [`${fr(150, 8)} = 18,75`, 'Cuántas veces entra el 8 en 150.'],
          ['[18,75] = 18', 'Contamos solo los grupos completos.'],
          ['8 · 18 = 144', 'Es el último. El siguiente, 152, ya se pasa.']
        ]
      },
      cuidado: 'La parte entera no es "borrar los decimales". Con positivos coincide, pero con −3,2 borrar da −3 y la parte entera es −4.',
      videos: [['parte-entera', 'Siempre hacia la izquierda']],
      ej: [
        {
          tipo: 'num', ini: [-6.4], rnd: () => [-azar(1, 9) - azar(1, 9) / 10],
          make: a => ({
            q: `Calculá la parte entera de ${n(a)}.`, r: Math.floor(a),
            pistas: ['Ubicalo en la recta. ¿Entre qué enteros está?', 'Elegí el de la izquierda: el mayor entero que no lo supera.'],
            err: [[Math.ceil(a), `${n(Math.ceil(a))} es mayor que ${n(a)}: ya lo supera.`], [-Math.floor(a), 'Revisá el signo.']],
            por: `${n(a)} está entre ${n(Math.floor(a))} y ${n(Math.ceil(a))}. El que no lo supera es ${n(Math.floor(a))}.`
          })
        },
        {
          tipo: 'num', ini: [200, 9], rnd: () => { let a, b; do { a = azar(8, 40) * 10; b = azar(4, 13); } while (a % b === 0); return [a, b]; },
          make: (a, b) => ({
            q: `¿Cuántos múltiplos de ${b} hay entre 1 y ${a}?`, r: Math.floor(a / b),
            pistas: [`¿Cuántas veces entra ${b} en ${a}?`, `La división da ${n(red(a / b, 2))}. Tomá la parte entera.`],
            err: [[Math.floor(a / b) + 1, `Contaste uno de más: ${m(`${b} · ${Math.floor(a / b) + 1} = ${b * (Math.floor(a / b) + 1)}`)}, que se pasa de ${a}.`]],
            por: `${m(`${a} ÷ ${b}`)} da ${n(red(a / b, 2))}, y su parte entera es ${Math.floor(a / b)}. El último múltiplo es ${m(`${b} · ${Math.floor(a / b)} = ${b * Math.floor(a / b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 15, 2800], rnd: () => [azar(1, 6), elegir(5, 10, 15, 25, 40, 50), azar(15, 45) * 100],
          make: (h, min, c) => ({
            q: `Un alquiler de monopatines cobra ${m('$' + n(c))} por hora o fracción. ¿Cuánto se paga por ${h} ${h === 1 ? 'hora' : 'horas'} y ${min} minutos?`, r: (h + 1) * c, u: 'pesos',
            pistas: ['"O fracción" quiere decir que la hora empezada se paga entera.', `Se pagan ${h + 1} horas.`],
            err: [[h * c, `Esos ${min} minutos también se pagan, como una hora entera.`], [(h + min / 60) * c, 'No se cobra en proporción: la hora empezada se paga entera.']],
            por: `Se pagan ${h + 1} horas: ${m(`${h + 1} · ${n(c)} = ${n((h + 1) * c)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [5], rnd: () => [azar(-4, 9)],
          make: a => ({
            q: `¿Qué números cumplen ${m(`[${x}] = ${n(a)}`)}?`, ok: 1, ops: [`Solo el ${n(a)}`, `Desde ${n(a)}, incluido, hasta antes de ${n(a + 1)}`, `Desde ${n(a)} hasta ${n(a + 1)}, los dos incluidos`],
            pistas: [`Probá con ${n(a + .5)}. ¿Cuál es su parte entera?`, `¿Y la de ${n(a + 1)}?`],
            err: [[0, `La parte entera de ${n(a + .5)} también es ${n(a)}.`], [2, `La parte entera de ${n(a + 1)} es ${n(a + 1)}, no ${n(a)}.`]],
            por: `Es ${m(`${n(a)} ≤ ${x} < ${n(a + 1)}`)}: un escalón entero, con el punto lleno a la izquierda.`
          })
        },
        {
          tipo: 'txt', q: `Para cobrar por hora o fracción, alguien usa ${m('[t] + 1')}. ¿En qué tiempos falla? Mostralo con un caso.`,
          modelo: 'Falla en los tiempos enteros. Por 4 horas justas da [4] + 1 = 5, y se tienen que pagar 4. Con 4 horas y 10 minutos sí da bien: 5.',
          mirar: ['Da un ejemplo con una cantidad justa de horas.', 'Compara lo que da la fórmula con lo que corresponde.']
        }
      ]
    },
    {
      id: 'distancias', t: 'Suma de valores absolutos', sec: 'Subsección 3.1', pag: '11 y 12', antes: ['modulo'],
      meta: 'Escribir una suma de valores absolutos por tramos y leer dónde es mínima.',
      esencial: [
        [`${m(`|${x} − 1| + |${x} − 6|`)} es la distancia a 1 más la distancia a 6.`, 'Pensalo como un punto sobre una ruta.'],
        ['Hay un cambio de regla en cada punto donde una barra vale 0.', 'Con dos barras quedan tres tramos.'],
        ['Entre los dos puntos, la suma es constante: es la distancia que los separa.', 'Las dos distancias arman el tramo entero.'],
        ['Afuera, la suma crece.', 'El pedazo hasta el punto más cercano se cuenta dos veces.']
      ],
      fig: () => ejes({ ex: [-1, 8, 1], ey: [0, 9, 2], alto: 170, curvas: [[u => Math.abs(u - 1) + Math.abs(u - 6)]], puntos: [[1, 5, '(1; 5)', 16, -9], [6, 5, '(6; 5)', 2, 20]], nx: 'x', rot: 'La suma de distancias a 1 y a 6 baja hasta (1; 5), sigue horizontal hasta (6; 5) y después sube' }),
      ejemplo: {
        t: `Escribir |${x} − 1| + |${x} − 6| por tramos`,
        pasos: [
          [`${x} < 1`, `Las dos barras cambian de signo: ${m(`(1 − ${x}) + (6 − ${x}) = 7 − 2${x}`)}.`],
          [`1 ≤ ${x} ≤ 6`, `Cambia solo la segunda: ${m(`(${x} − 1) + (6 − ${x}) = 5`)}.`],
          [`${x} > 6`, `No cambia ninguna: ${m(`(${x} − 1) + (${x} − 6) = 2${x} − 7`)}.`],
          ['7 − 2 · 1 = 5', `Control en 1: los tramos se unen. En 6, ${m('2 · 6 − 7 = 5')}.`]
        ]
      },
      cuidado: 'El mínimo no está solo en el punto del medio. Entre los dos puntos, cualquier lugar da la misma suma.',
      videos: [['entre-dos-depositos', '¿Dónde estacionar?']],
      ej: [
        {
          tipo: 'num', ini: [3, 8, 11], rnd: () => { const a = azar(1, 5), b = a + azar(3, 8); return [a, b, b + azar(1, 6)]; },
          make: (a, b, v) => ({
            q: `Calculá ${m(`|${x} − ${a}| + |${x} − ${b}|`)} en ${m(`${x} = ${v}`)}.`, r: 2 * v - a - b,
            pistas: ['Es la suma de dos distancias.', `De ${v} a ${a} hay ${v - a}. ¿Y de ${v} a ${b}?`],
            err: [[b - a, `Esa es la suma entre ${a} y ${b}. Pero ${v} está afuera.`]],
            por: `${m(`${v - a} + ${v - b} = ${2 * v - a - b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [4, 15], rnd: () => { const a = azar(1, 9); return [a, a + azar(4, 15)]; },
          make: (a, b) => ({
            q: `Dos escuelas están en los kilómetros ${a} y ${b} de una ruta. ¿Cuál es la menor suma de distancias que puede lograr una parada?`, r: b - a, u: 'km',
            pistas: ['Poné la parada entre las dos. ¿Qué arman juntas las dos distancias?', 'El tramo entero que separa a las escuelas.'],
            err: [[(a + b) / 2, 'Ese es el punto medio. Se pregunta por la suma de las distancias.'], [a + b, 'Sumaste los kilómetros. Hace falta la distancia entre las escuelas.']],
            por: `En cualquier punto entre las dos, las distancias suman ${m(`${b} − ${a} = ${b - a}`)}. Afuera suman más.`
          })
        },
        {
          tipo: 'num', ini: [2, 6, 3], rnd: () => { const a = azar(1, 6); return [a, a + azar(2, 8), azar(1, 5)]; },
          make: (a, b, e) => ({
            q: `Resolvé ${m(`|${x} − ${a}| + |${x} − ${b}| = ${b - a + 2 * e}`)}.`, r: [a - e, b + e], rot: ['La menor', 'La mayor'],
            pistas: [`Entre ${a} y ${b} la suma es ${b - a}. Las soluciones están afuera.`, `Sobran ${2 * e}. Afuera, el pedazo hasta el punto más cercano se cuenta dos veces.`],
            err: [[[a - 2 * e, b + 2 * e], `Lo que sobra se cuenta dos veces: hay que alejarse ${e}, no ${2 * e}.`], [[b + e, a - e], 'Son esas. Escribí primero la menor.']],
            por: `Sobran ${m(`${b - a + 2 * e} − ${b - a} = ${2 * e}`)}, y cada kilómetro hacia afuera agrega 2. Hay que alejarse ${e}: ${m(`${a} − ${e} = ${n(a - e)}`)} y ${m(`${b} + ${e} = ${b + e}`)}.`
          })
        },
        {
          tipo: 'op', ini: [2, 9], rnd: () => { const a = azar(1, 6); return [a, a + azar(4, 9)]; },
          make: (a, b) => ({
            q: `¿Cuántas soluciones tiene ${m(`|${x} − ${a}| + |${x} − ${b}| = ${b - a - 1}`)}?`, ok: 0, ops: ['Ninguna', 'Dos', 'Infinitas'],
            pistas: ['¿Cuál es la menor suma posible?', `Entre ${a} y ${b} la suma es ${b - a}.`],
            err: [[1, `Para eso la suma tendría que ser mayor que ${b - a}.`], [2, `Eso pasa si la suma es justo ${b - a}.`]],
            por: `La suma nunca baja de ${b - a}. ${b - a - 1} no se alcanza.`
          })
        },
        {
          tipo: 'txt', q: 'Tres kioscos están en los kilómetros 1, 5 y 20. Explicá por qué conviene poner el depósito en el kilómetro 5 para que la suma de las tres distancias sea mínima.',
          modelo: 'La distancia al 1 y al 20 suma siempre 19 si el depósito está entre los dos. Lo único que puede cambiar es la distancia al del medio, y es 0 si se pone en el 5. No importa cuán lejos esté el tercero.',
          mirar: ['Junta los dos kioscos de las puntas: suman siempre lo mismo.', 'Explica que solo queda elegir la distancia al del medio.']
        }
      ]
    },
    {
      id: 'intervalo', t: 'Valor absoluto y distancia', sec: 'Subsección 3.2', pag: '12 y 13', antes: ['distancias'],
      meta: 'Resolver ecuaciones e inecuaciones con un valor absoluto mirando distancias en la recta.',
      esencial: [
        [`${m(`|${x} − ${A}|`)} es la distancia de ${x} a ${A}.`, `${m(`|${x} + 5|`)} es ${m(`|${x} − (−5)|`)}: la distancia a −5.`],
        ['Igual a un número: los dos puntos que están a esa distancia.', 'Uno a cada lado del centro.'],
        ['Menor que un número: los que están cerca.', 'Es un solo intervalo, con el centro en el medio.'],
        ['Mayor que un número: los que están lejos.', 'Son dos tramos, uno para cada lado.'],
        [`Si ${x} tiene un factor positivo, se saca afuera.`, `${m(`|2${x} − 14| = 2 · |${x} − 7|`)}: el doble de la distancia a 7.`]
      ],
      fig: () => { const X = v => 20 + (v - 2) * 30, f = (y, t, l) => T(170, y - 16, t, 'f') + L(8, y, 332, y).replace('/>', ` ${PUNTA}/>`) + l.map(([a, b]) => `<line x1="${a === null ? 10 : X(a)}" y1="${y}" x2="${b === null ? 322 : X(b)}" y2="${y}" class="gr" style="stroke-width:5"/>`).join('') + [5, 7, 9].map(v => T(X(v), y + 21, v)).join('') + L(X(7), y - 5, X(7), y + 5); return svg(340, 206, f(32, 'a distancia 2 de 7', []) + C(X(5), 32, 5, 'n') + C(X(9), 32, 5, 'n') + f(102, 'a menos de 2', [[5, 9]]) + C(X(5), 102, 5, 'b') + C(X(9), 102, 5, 'b') + f(172, 'a 2 o más', [[null, 5], [9, null]]) + C(X(5), 172, 5, 'n') + C(X(9), 172, 5, 'n'), 'Tres rectas con centro en 7: los puntos 5 y 9; el intervalo entre 5 y 9; y los dos tramos de afuera'); },
      ejemplo: {
        t: `¿Para qué ${x} vale |3${x} + 6| < 12?`,
        pasos: [
          [`3 · |${x} + 2| < 12`, 'Sacamos el factor 3 afuera.'],
          [`|${x} + 2| < 4`, 'Dividimos por 3.'],
          [`|${x} − (−2)| < 4`, 'Es la distancia a −2: el centro es −2.'],
          ['de −6 a 2', 'Cuatro para cada lado del centro.'],
          ['(−6; 2)', 'A menos de 4. Los extremos están justo a 4: no entran.']
        ]
      },
      cuidado: `${m(`|${x}| > 5`)} no es solo ${m(`${x} > 5`)}. También están lejos del 0 los menores que −5.`,
      videos: [['cerca-y-lejos', 'El valor absoluto mide distancia']],
      ej: [
        {
          tipo: 'num', ini: [9, 5], rnd: () => [azar(-9, 12), azar(2, 8)],
          make: (a, d) => ({
            q: `Resolvé ${m(`|${x}${a ? mas(-a) : ''}| = ${d}`)}.`, r: [a - d, a + d], rot: ['Menor', 'Mayor'],
            pistas: [`¿Distancia a qué número es ${m(`|${x}${a ? mas(-a) : ''}|`)}?`, `Desde ${n(a)}, caminá ${d} para cada lado.`],
            err: [[[-a - d, -a + d], `Mirá el centro: es el número que hace 0 al valor absoluto, ${n(a)}.`], [[d - a, d + a], `El centro es ${n(a)} y la distancia, ${d}. Están cambiados.`]].filter(z => z[0].join() !== [a - d, a + d].join()),
            por: `Son los puntos a distancia ${d} de ${n(a)}: ${n(a - d)} y ${n(a + d)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 5, 6], rnd: () => { let k, a, d; do { k = azar(2, 5); a = azar(-8, 9); d = azar(2, 7); } while (!a || (k === 3 && a === -2)); return [k, a, d]; },
          make: (k, a, d) => ({
            q: `La solución de ${m(`|${k}${x}${mas(-k * a)}| < ${k * d}`)} es un intervalo. ¿Cuáles son sus extremos?`, r: [a - d, a + d], rot: ['Desde', 'Hasta'],
            pistas: [`Sacá el ${k} afuera del valor absoluto.`, `Queda ${m(`|${x}${mas(-a)}| < ${d}`)}.`],
            err: [[[a - k * d, a + k * d], `Falta dividir ${k * d} por ${k}.`], [[k * (a - d), k * (a + d)], `Esos son los valores de ${m(`${k}${x}`)}. Falta dividir por ${k}.`]],
            por: `Son los que están a menos de ${d} de ${n(a)}: ${m(`(${n(a - d)}; ${n(a + d)})`)}.`
          })
        },
        {
          tipo: 'op', ini: [6, 2], rnd: () => { const d = azar(2, 9); return [azar(3, 12), d]; },
          make: (a, d) => ({
            q: `¿Cuál es la solución de ${m(`|${x} − ${a}| ≥ ${d}`)}?`, ok: 2, ops: [m(`[${n(a - d)}; ${a + d}]`), m(`[${a + d}; +∞)`), m(`(−∞; ${n(a - d)}] ∪ [${a + d}; +∞)`)],
            pistas: ['¿Pide los que están cerca o los que están lejos?', `Desde ${a} se puede ir a la derecha y también a la izquierda.`],
            err: [[0, `Esos están a ${d} o menos. Se piden los que están a ${d} o más.`], [1, `Faltan los de la izquierda: ${n(a - d - 1)} también está a más de ${d} de ${a}.`]],
            por: `A ${d} o más de ${a}, para los dos lados. Los extremos entran, porque dice "mayor o igual".`
          })
        },
        {
          tipo: 'num', ini: [4, 20], rnd: () => { const a = azar(-9, 6); return [a, a + 2 * azar(2, 9)]; },
          make: (u, v) => ({
            q: `Los números del intervalo ${m(`[${n(u)}; ${n(v)}]`)} se escriben ${m(`|${x} − <i>c</i>| ≤ <i>d</i>`)}. ¿Cuánto valen <i>c</i> y <i>d</i>?`, r: [(u + v) / 2, (v - u) / 2], rot: ['<i>c</i>', '<i>d</i>'],
            pistas: ['El centro está justo en el medio.', `Es el promedio de ${n(u)} y ${n(v)}. ¿Cuánto hay desde ahí hasta un extremo?`],
            err: [[[(u + v) / 2, v - u], 'Ese es el largo entero. La distancia va del centro a un extremo: la mitad.']],
            por: `El centro es ${n((u + v) / 2)} y cada extremo está a ${n((v - u) / 2)}.`
          })
        },
        {
          tipo: 'txt', q: `${m(`|${x} − 8| < −3`)} y ${m(`|${x} − 8| > −3`)} se resuelven sin hacer cuentas. ¿Cuál es la solución de cada una? ¿Por qué?`,
          modelo: 'Un valor absoluto es una distancia: nunca es negativo. La primera no tiene solución, porque ninguna distancia es menor que −3. La segunda vale para todos los reales.',
          mirar: ['Dice que una distancia nunca es negativa.', 'Contesta las dos: ninguna y todos.']
        }
      ]
    }
  ],

  diag: [
    { t: 'partes', q: `${sist('f(x)', [[`${x} + 1`, `${x} ≤ 3`], [`4${x}`, `${x} > 3`]])}¿Cuánto vale ${m('f(3)')}?`, ok: 1, ops: ['12', '4', '16'], err: { 0: 'Usaste la segunda regla. En 3 vale la primera, porque dice ≤.', 2: 'Sumaste las dos reglas. A cada entrada le toca una sola.' } },
    { t: 'partes', q: `${sist('f(x)', [[`${x} + 5`, `${x} < 0`], [`3${x}`, `${x} ≥ 0`]])}¿Qué entradas tienen salida 6?`, ok: 0, ops: ['Solo el 2', 'El 1 y el 2', 'Solo el 1'], err: { 1: 'El 1 sale de la primera regla, pero no es menor que 0: no está en su tramo.', 2: 'El 1 no es menor que 0. Esa regla no se usa ahí.' } },
    { t: 'salto', q: `${sist('f(x)', [[`2${x}`, `${x} ≤ 5`], [`${x} + 3`, `${x} > 5`]])}¿Qué pasa en ${m(`${x} = 5`)}?`, ok: 2, ops: ['Los tramos se unen', 'Hay un salto de 5', 'Hay un salto de 2'], err: { 0: 'La primera regla da 10 y la segunda, 8: no coinciden.', 1: 'El salto es la diferencia entre los valores de las dos reglas: 10 y 8.' } },
    { t: 'salto', q: 'Una tarifa cobra más caro solo lo que pasa de 100 kWh. ¿Qué pasa con el gráfico en 100?', ok: 0, ops: ['Los tramos se unen', 'Salta hacia arriba', 'Salta hacia abajo'], err: { 1: 'Saltaría si el precio nuevo valiera para todo el consumo. En 100, el excedente es 0.', 2: 'En 100 el excedente es 0: las dos reglas dan lo mismo.' } },
    { t: 'modulo', q: `¿Cómo se escribe ${m(`|${x} − 6|`)} sin barras si ${x} es menor que 6?`, ok: 1, ops: [m(`${x} − 6`), m(`6 − ${x}`), m(`${x} + 6`)], err: { 0: 'Con 0 daría −6, y un valor absoluto no es negativo.', 2: 'Se cambia el signo de toda la expresión, no solo el del 6.' } },
    { t: 'modulo', q: `¿Cuáles son las soluciones de ${m(`|${x} − 3| = 7`)}?`, ok: 2, ops: ['Solo 10', '−10 y 10', '−4 y 10'], err: { 0: 'Hay otro número a distancia 7 de 3, del otro lado.', 1: 'La distancia se mide desde 3, no desde 0.' } },
    { t: 'entera', q: '¿Cuál es la parte entera de −5,1?', ok: 1, ops: ['−5', '−6', '5'], err: { 0: '−5 es mayor que −5,1: ya lo supera.', 2: 'La parte entera de un negativo es negativa.' } },
    { t: 'entera', q: 'Una cochera cobra por hora o fracción. ¿Cuántas horas se pagan por 3 horas justas y por 3 horas y 5 minutos?', ok: 0, ops: ['3 y 4', '4 y 4', '3 y 3'], err: { 1: 'En 3 horas justas no hay ninguna fracción empezada: se pagan 3.', 2: 'Los 5 minutos ya empiezan otra hora, que se paga entera.' } },
    { t: 'distancias', q: `¿Cuánto vale ${m(`|${x} − 2| + |${x} − 10|`)} si ${x} está entre 2 y 10?`, ok: 2, ops: ['Depende del punto', '12', 'Siempre 8'], err: { 0: 'Cuando te alejás de uno, te acercás lo mismo al otro.', 1: 'Las dos distancias arman el tramo de 2 a 10, que mide 8.' } },
    { t: 'distancias', q: `¿Cuántas reglas hacen falta para escribir ${m(`|${x} + 1| + |${x} − 4|`)} por tramos?`, ok: 0, ops: ['Tres', 'Dos', 'Cuatro'], err: { 1: 'Hay dos cambios de signo, en −1 y en 4. Dejan tres tramos.', 2: 'Dos cortes dividen la recta en tres tramos.' } },
    { t: 'intervalo', q: `¿Qué números cumplen ${m(`|${x} − 10| < 3`)}?`, ok: 2, ops: ['Los menores que 13', '7 y 13', 'Los que están entre 7 y 13'], err: { 0: 'El 2 es menor que 13 y está a 8 de 10. Mirá la distancia para los dos lados.', 1: 'Esos dos están justo a distancia 3. Se piden los que están a menos.' } },
    { t: 'intervalo', q: `${m(`|${x} + 6|`)} es una distancia. ¿De ${x} a qué número?`, ok: 1, ops: ['A 6', 'A −6', 'A 0'], err: { 0: `Con ${m(`${x} = 6`)} da 12, y la distancia de 6 a 6 es 0.`, 2: `Con ${m(`${x} = 0`)} da 6, y tendría que dar 0.` } }
  ],

  examen: [
    {
      temas: ['partes', 'salto'], q: [sist('f(x)', [[`5 − ${x}`, `${x} ≤ 2`], [`${pot(x, 2)} − 3`, `${x} > 2`]]), [`Calculá ${m('f(−1)')}, ${m('f(2)')} y ${m('f(4)')}.`, `¿Hay un salto en ${m(`${x} = 2`)}? ¿Cuánto mide?`, 'Buscá todas las entradas con salida 6.']],
      res: [`<b>a)</b> ${m('5 − (−1) = 6')}, ${m('5 − 2 = 3')} y ${m(`${pot(4, 2)} − 3 = 13`)}.`, `<b>b)</b> Sí. La primera regla da 3 y la segunda, ${m(`${pot(2, 2)} − 3 = 1`)}. El salto mide 2, hacia abajo.`, `<b>c)</b> En el primer tramo, ${m(`5 − ${x} = 6`)} da ${m(`${x} = −1`)}, que es menor que 2: vale. En el segundo, ${m(`${pot(x, 2)} = 9`)} da 3 y −3. Vale solo 3. Son −1 y 3.`],
      si: 'Elige bien la regla y en c descarta el −3 con la condición del tramo.', no: 'En c, contestar −1, 3 y −3.'
    },
    {
      temas: ['salto'], q: ['El gas cuesta $400 por m³ hasta 30 m³. Lo que pasa de 30, y solo eso, cuesta $650 por m³.', [`Escribí el costo por partes para un consumo ${x}.`, '¿Cuánto se paga por 42 m³?', 'Una casa pagó $18.500. ¿Cuánto consumió?', 'Mostrá con una cuenta que no hay salto.']],
      res: [`<b>a)</b> ${m(`400${x}`)} hasta 30; ${m(`12.000 + 650(${x} − 30)`)} si pasa de 30.`, `<b>b)</b> ${m('12.000 + 650 · 12 = 19.800')}. Son $19.800.`, `<b>c)</b> Es más de 12.000: segundo tramo. ${m(`650(${x} − 30) = 6.500`)}, así que ${m(`${x} = 40`)}. Consumió 40 m³.`, `<b>d)</b> En 30 la primera regla da ${m('400 · 30 = 12.000')}. La segunda da ${m('12.000 + 650 · 0 = 12.000')}. Coinciden.`],
      si: `Escribe el excedente como ${m(`${x} − 30`)} y le suma lo de los primeros 30.`, no: 'Cobrar los 42 m³ a $650.'
    },
    {
      temas: ['modulo'], q: ['', [`Escribí por partes ${m(`|3${x} − 12|`)}.`, `Resolvé ${m(`|3${x} − 12| = 9`)}.`, `¿Cuántas soluciones tiene ${m(`|3${x} − 12| = 0`)}? ¿Y ${m(`|3${x} − 12| = −3`)}?`]],
      res: [`<b>a)</b> Cambia de signo en 4: ${m(`3${x} − 12`)} si ${m(`${x} ≥ 4`)}; ${m(`−3${x} + 12`)} si ${m(`${x} < 4`)}.`, `<b>b)</b> ${m(`3${x} = 21`)}, ${m(`${x} = 7`)}, que es mayor que 4. ${m(`−3${x} = −3`)}, ${m(`${x} = 1`)}, que es menor que 4. Son 1 y 7.`, '<b>c)</b> La primera, una: 4. La segunda, ninguna, porque un valor absoluto no es negativo.'],
      si: 'Encuentra el punto donde cambia el signo y controla cada solución.', no: 'En b, dar solo el 7.'
    },
    {
      temas: ['distancias'], q: ['En una ruta hay dos puestos de peaje, en los kilómetros 12 y 30. Una grúa se estaciona en el kilómetro ' + x + '.', ['Escribí la suma de las distancias a los dos puestos con valores absolutos.', '¿Cuál es el menor valor de esa suma y dónde se logra?', '¿En qué lugares la suma es 24?']],
      res: [`<b>a)</b> ${m(`|${x} − 12| + |${x} − 30|`)}.`, '<b>b)</b> 18 km, en cualquier punto entre el 12 y el 30.', `<b>c)</b> Sobran ${m('24 − 18 = 6')}. Afuera cada kilómetro agrega 2: hay que alejarse 3. Son los kilómetros 9 y 33.`],
      si: 'Dice que el mínimo se logra en todo el tramo, no en un solo punto.', no: 'Contestar solo el punto medio, 21.'
    },
    {
      temas: ['entera'], q: ['', ['Calculá la parte entera de 8,9, de −8,9 y de −8.', '¿Cuántos múltiplos de 12 hay entre 1 y 500?', 'Un colectivo escolar lleva 45 personas. ¿Cuántos hacen falta para 200? ¿Se redondea como en b?']],
      res: ['<b>a)</b> 8, −9 y −8.', `<b>b)</b> ${m('500 ÷ 12')} da 41,67. Hay 41.`, `<b>c)</b> ${m('200 ÷ 45')} da 4,44. Hacen falta 5: con 4 quedan personas sin viajar. Se redondea hacia arriba, no hacia abajo.`],
      si: 'Distingue cuándo se cuentan grupos completos y cuándo hay que cubrir a todos.', no: 'Decir que la parte entera de −8,9 es −8.'
    },
    {
      temas: ['salto', 'partes'], q: ['Un premio dice: "si vendés 30 o más, te pagamos $700 por cada venta; si vendés menos, $500 por cada una".', ['¿Cuánto se cobra por 29 ventas y por 30?', 'Alguien dice que la venta número 30 vale $700. ¿Tiene razón?']],
      res: [`<b>a)</b> ${m('29 · 500 = 14.500')} y ${m('30 · 700 = 21.000')}.`, `<b>b)</b> No. Con esa venta se cobran ${m('21.000 − 14.500 = 6.500')} pesos más, porque cambia el precio de todas. Hay un salto.`],
      si: 'Compara los dos totales y explica por qué hay salto.', no: 'Mirar solo el precio de una venta.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[1].resumen = {
  partes: [
    ['Primero el tramo, después la regla', 'Mirá en qué tramo está la entrada y usá solo la regla de ese tramo.', 'Un envío cuesta $4.000 hasta 4 kg y suma $1.000 por cada kilo de más. Por 9 kg: {4.000 + 1.000 · (9 − 4) = 9.000}.', '', 'Aunque tenga varias reglas, es una sola función: cada entrada tiene una sola salida.'],
    ['De la salida a la entrada', 'Probá con cada regla. Quedate solo con las soluciones que caen en su tramo.', 'Si una regla vale para {x > 4} y te da {x = 2}, esa solución no sirve.', '', '']
  ],
  salto: [
    ['¿Se unen los tramos?', 'Calculá las dos reglas en el punto donde cambian. Si dan lo mismo, se unen. Si dan distinto, hay un salto.', 'Una regla da 6 y la otra 4: hay un salto de {6 − 4 = 2}.', '', 'Vale para tramos de recta o de parábola.'],
    ['Punto lleno y punto hueco', 'El lleno es la salida de verdad. El hueco marca adónde se acerca el otro tramo.', '', '', ''],
    ['Cobrar solo lo que excede', 'A lo que ya se pagó en la frontera se le suma la tarifa nueva por lo que pasa de ahí. Así no hay salto.', 'Hasta 100 kWh a $80 y el resto a $120. Por 150 kWh: {100 · 80 + 120 · (150 − 100) = 14.000}.', 'costo en la frontera + tarifa nueva · ({x} − frontera)', '']
  ],
  modulo: [
    ['Qué hacen las barras', 'Dejan igual a los positivos y al 0. A los negativos les cambian el signo.', '{|5| = 5} y {|−5| = 5}', '{|x| = x} si {x ≥ 0}<br>{|x| = −x} si {x < 0}', ''],
    ['Quitar las barras', 'Buscá dónde lo de adentro vale 0. De un lado queda igual; del otro, cambiá todos los signos.', '{|2x − 4|} cambia en 2.<br>Desde 2: {2x − 4}<br>Antes de 2: {−2x + 4}', '', 'En el gráfico, lo que estaba bajo el eje se refleja hacia arriba.'],
    ['Barras como distancia', 'Buscá los números que están a esa distancia, uno de cada lado.', '{|x − 3| = 7}: desde 3, 7 para cada lado. Son {−4} y {10}.', '{|x − a|} es la distancia entre {x} y {a}.', 'Una distancia no puede ser negativa.']
  ],
  entera: [
    ['La parte entera', 'Es el mayor entero que no se pasa del número. En la recta, el primero hacia la izquierda.', '{[2,8] = 2}, {[5] = 5} y {[−2,8] = −3}', '{[x] = n} quiere decir {n ≤ x < n + 1}, con {n} entero.', 'Con negativos no es borrar los decimales.'],
    ['Contar grupos completos', 'Dividí y tomá la parte entera.', 'Múltiplos de 7 hasta 100: {[14,28] = 14}.', '', 'Si lo que sobra también se cobra o hay que ubicarlo, redondeá hacia arriba.']
  ],
  distancias: [
    ['Entre dos puntos, la suma no cambia', 'Si estás entre los dos, las distancias arman todo el tramo. Es la suma más chica posible.', 'Entre 1 y 6, la suma de distancias es siempre {6 − 1 = 5}.', 'Si {a ≤ x ≤ b}: {|x − a| + |x − b| = b − a}', ''],
    ['Afuera, crece de a 2', 'Por cada unidad que te alejás hacia afuera, te alejás de los dos puntos.', 'En 8: {|8 − 1| + |8 − 6| = 7 + 2 = 9}', '', 'Para escribirla por tramos, hay un corte en cada punto: quedan tres reglas.']
  ],
  intervalo: [
    ['Valor absoluto y distancia', 'El valor absoluto de una resta dice a qué distancia están los dos números.', '{|x − 7| = 2}: a distancia 2 de 7 están 5 y 9.', '{|a − b|} es la distancia entre {a} y {b}.', 'Con una suma, el centro es negativo: {|x + 5|} es la distancia a −5.'],
    ['Cerca o lejos', 'Menor que un número: los que están cerca del centro, un intervalo. Mayor: los que están lejos, dos tramos.', '{|x − 7| < 2} da los números entre 5 y 9.', 'Los que cumplen {|x − c| < d} van de {c − d} a {c + d}.', 'Los extremos entran si la desigualdad acepta el igual.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[1].figs = { partes: 0, salto: 0, modulo: 1, entera: 0, distancias: 0, intervalo: 0 };
