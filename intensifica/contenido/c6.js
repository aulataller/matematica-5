// Capítulo 6. La derivada
CAPS[6] = (() => {
const f = fr, h = '<i>h</i>', t = '<i>t</i>', d = v => `f ′(${v})`, x2 = pot(x, 2);
return {
  num: 6, titulo: 'Derivada e integral: ritmo de cambio y áreas', corto: 'la derivada', neg: true,
  mapa: [['instante'], ['derivada'], ['reglas'], ['signo'], ['optimo']],
  fuera: `Quedan fuera el estudio completo de una función (sección 4.1, páginas 93 y 94), la integral (sección 6, páginas 98 a 101), la prueba de la regla de ${m('<i>x</i><sup><i>n</i></sup>')} con el binomio de Newton (sección 3, página 91) y la tabla de la raíz cúbica (sección 2.2, página 90): si entran, estudialas del libro.`,
  previo: 'Este capítulo usa <a href="#5/hueco">los límites con 0 sobre 0</a> (capítulo 5). También la pendiente de una recta (Matemática 2, capítulo 6).',
  pregunta: '¿qué mide el velocímetro de un auto si en un instante el auto no avanza nada?',

  temas: [
    {
      id: 'instante', t: 'La velocidad en un instante', sec: 'Sección 1', pag: '87 y 88', antes: [],
      meta: 'Pasar de la velocidad promedio a la velocidad en un instante.',
      esencial: [
        ['La velocidad promedio es lo que se recorre dividido por lo que se tarda.', 'Hacen falta dos instantes.'],
        ['La velocidad en un instante es el límite de las velocidades promedio cuando el tiempo se achica.', 'No es un cociente con tiempo 0.'],
        [`Para calcularla, tomá un tiempo ${m(h)}, simplificá y después hacé tender ${m(h)} a 0.`, ''],
        ['En el gráfico, cada promedio es la pendiente de una secante: la recta que pasa por dos puntos.', 'Cuando los puntos se acercan, las secantes se acercan a la tangente.']
      ],
      fig: () => ejes({ ex: [0, 3.5, 1], ey: [-1, 10, 2], alto: 200, curvas: [[u => u * u]], rectas: [[.75, 0, 3.25, 10, 'eje'], [2 / 3, 0, 3.5, 8.5, 'eje'], [.5, 0, 3.5, 6]], puntos: [[1, 1, '', 9, 14], [2, 4, '', 9, -8], [3, 9, '', 9, -8]], nx: 't', rot: 'Gráfico de t al cuadrado. Por el punto (1; 1) pasan dos secantes punteadas y la tangente, que es menos inclinada' }),
      ejemplo: {
        t: `Un carrito recorre 4${pot(t, 2)} metros en ${t} segundos. ¿Qué velocidad lleva a los 3 s?`,
        pasos: [
          [f(`4${pot(`(3 + ${h})`, 2)} − 36`, h), `Lo que recorre en ${h} segundos, dividido por ${h}. A los 3 s recorrió 36 m.`],
          [f(`24${h} + 4${pot(h, 2)}`, h), 'Desarrollamos el cuadrado; los 36 se cancelan.'],
          [`24 + 4${h}`, `Simplificamos, con ${m(`${h} ≠ 0`)}.`],
          ['24 m/s', `El límite cuando ${h} tiende a 0.`]
        ]
      },
      cuidado: `No reemplaces ${h} por 0 antes de simplificar: queda 0 sobre 0 y no dice nada.`,
      videos: [['velocidad-de-un-instante', 'La velocidad de un instante']],
      ej: [
        {
          tipo: 'num', ini: [2, 1, 4], rnd: () => { const a = azar(1, 5); return [azar(2, 4), a, a + azar(1, 4)]; },
          make: (k, a, b) => ({
            q: `Una bici recorre ${m(`${k}${pot(t, 2)}`)} metros en ${t} segundos. ¿Cuál es su velocidad promedio entre los ${a} y los ${b} segundos?`, r: k * (a + b), u: 'm/s',
            pistas: ['¿Cuánto recorrió hasta cada instante?', `Recorrió ${m(`${k * b * b} − ${k * a * a}`)} metros. ¿En cuánto tiempo?`],
            err: [[k * (b * b - a * a), 'Esos son los metros. Ahora hay que dividir por el tiempo.']].filter(() => b - a > 1),
            por: m(`${f(k * b * b - k * a * a, b - a)} = ${k * (a + b)}`) + ' metros por segundo.'
          })
        },
        {
          tipo: 'num', ini: [12, 2], rnd: () => [azar(5, 40), azar(1, 6)],
          make: (v, c) => ({
            q: `Velocidades promedio entre los 3 segundos y otro instante cercano:${tabla(['Otro instante', 'Promedio (m/s)'], [['2,9', n(red(v - c / 10, 2))], ['2,99', n(red(v - c / 100, 2))], ['3,01', n(red(v + c / 100, 2))], ['3,1', n(red(v + c / 10, 2))]])}¿A qué velocidad se acercan?`, r: v, u: 'm/s',
            pistas: ['Mirá primero las dos filas del medio.', 'Es el número al que se acercan desde abajo y desde arriba.'],
            err: [], por: `Por los dos lados se acercan a ${v}. Esa es la velocidad a los 3 segundos.`
          })
        },
        {
          tipo: 'num', ini: [3, 4], rnd: () => { let k, a; do { k = azar(2, 7); a = azar(2, 8); } while (k === 5 || (k === 4 && a === 3)); return [k, a]; },
          make: (k, a) => ({
            q: `Un objeto recorre ${m(`${k}${pot(t, 2)}`)} metros en ${t} segundos. ¿Qué velocidad lleva justo a los ${a} segundos?`, r: 2 * k * a, u: 'm/s',
            pistas: [`Escribí el promedio entre ${a} y ${m(`${a} + ${h}`)}.`, `Al simplificar queda algo más ${m(`${k === 1 ? '' : k}${h}`)}. ¿Qué queda cuando ${h} tiende a 0?`],
            err: [[k * a * a, 'Esos son los metros recorridos, no la velocidad.'], [k * a, `Eso es el promedio desde el principio. Mirá solo cerca de los ${a} segundos.`]].filter(z => z[0] !== 2 * k * a),
            por: `El promedio es ${m(`${2 * k * a} + ${k}${h}`)}. Tiende a ${2 * k * a}.`
          })
        },
        {
          tipo: 'num', ini: [500, 2, 5], rnd: () => [azar(5, 9) * 100, azar(2, 4), azar(3, 9)],
          make: (c, k, a) => ({
            q: `En una pileta que se vacía quedan ${m(`${c} − ${k}${pot(t, 2)}`)} litros a los ${t} minutos. ¿A qué ritmo cambia la cantidad a los ${a} minutos? Poné el signo.`, r: -2 * k * a, u: 'L/min',
            pistas: ['La cantidad baja. ¿Qué signo tiene el cambio?', `Es el mismo cálculo que con ${m(`${k}${pot(t, 2)}`)}, con el signo cambiado.`],
            err: [[2 * k * a, 'El tamaño está bien. Pero la cantidad baja: el cambio es negativo.'], [c - k * a * a, 'Esos son los litros que quedan.']],
            por: `El promedio en ${h} minutos es ${m(`−${2 * k * a} − ${k}${h}`)}. Tiende a ${n(-2 * k * a)}: pierde ${2 * k * a} litros por minuto.`
          })
        },
        {
          tipo: 'txt', q: 'Un ciclista recorrió 18 km en una hora. ¿Se sabe qué velocidad llevaba a los 20 minutos? ¿Qué datos ayudarían?',
          modelo: 'No. 18 km/h es el promedio de toda la hora: pudo ir más rápido, más lento o estar parado. Ayudaría saber cuánto recorrió en intervalos muy cortos alrededor de los 20 minutos.',
          mirar: ['Distingue promedio de instante.', 'Pide datos cercanos a los 20 minutos.']
        }
      ]
    },
    {
      id: 'derivada', t: 'Derivada y recta tangente', sec: 'Sección 2', pag: '88 a 90', antes: ['instante'],
      meta: 'Calcular una derivada con la definición, escribir la recta tangente y reconocer dónde no hay derivada.',
      esencial: [
        ['La derivada en un punto es el límite de las pendientes de las secantes.', m(`${d(A)} = lím ${f(`f(${A} + ${h}) − f(${A})`, h)}`) + `, cuando ${h} tiende a 0.`],
        ['Es la pendiente de la recta tangente.', `La tangente en ${m(A)} es ${m(`<i>y</i> = ${d(A)}(${x} − ${A}) + f(${A})`)}.`],
        [`La derivada de ${m(x2)} es ${m(`2${x}`)}.`, 'Con una entrada cualquiera se obtienen de una vez las pendientes en todos los puntos.'],
        ['En una punta o en un salto no hay derivada.', 'Las secantes de un lado y del otro no se acercan a la misma pendiente.'],
        ['Si hay derivada, la función es continua.', `Al revés no vale: el valor absoluto es continuo en 0 y ahí tiene una punta.`]
      ],
      fig: () => ejes({ ex: [-1, 5, 1], ey: [-3, 6, 1], alto: 210, curvas: [[u => u * u - 3 * u + 1]], rectas: [[1.4, -3, 4.4, 6, 'eje']], puntos: [[3, 1, '(3; 1)', 9, 14]], nx: 'x', rot: 'Una parábola con su recta tangente punteada en el punto (3; 1)' }),
      ejemplo: {
        t: `Tangente a <i>y</i> = ${x2} − 3${x} + 1 en ${x} = 3`,
        pasos: [
          ['f(3) = 1', 'El punto es (3; 1).'],
          [f(`f(3 + ${h}) − 1`, h), 'Pendiente de la secante.'],
          [`${f(`3${h} + ${pot(h, 2)}`, h)} = 3 + ${h}`, `Reemplazamos ${x} por ${m(`3 + ${h}`)}, desarrollamos y simplificamos.`],
          [`${d(3)} = 3`, `Cuando ${h} tiende a 0.`],
          [`<i>y</i> = 3(${x} − 3) + 1`, `Pasa por el punto con esa pendiente. También es ${m(`3${x} − 8`)}.`]
        ]
      },
      cuidado: `${m(`f(${A})`)} es la altura del punto. ${m(d(A))} es la inclinación ahí. Son dos números distintos.`,
      videos: [['cuerda-y-tangente', 'El truco de la cuerda'], ['cuadrado-que-crece', '¿Cuánto crece un cuadrado?'], ['punta-sin-derivada', 'Una punta que no se borra']],
      ej: [
        {
          tipo: 'num', ini: [2, 4], rnd: () => { let b; do b = azar(-6, 7); while (!b || b === 5 || b === -3); return [b, azar(1, 6)]; },
          make: (b, a) => ({
            q: `Calculá con la definición la derivada de ${m(`f(${x}) = ${poli(1, b, 0)}`)} en ${a}.`, r: 2 * a + b,
            pistas: [`Escribí ${m(`f(${a} + ${h}) − f(${a})`)} y dividí por ${h}.`, `Al simplificar queda un número más ${h}.`],
            err: [[a * a + b * a, `Esa es la altura, ${m(`f(${a})`)}. Se pide la pendiente.`], [2 * a, `Falta lo que aporta ${m(poli(b, 0))}.`]].filter(z => z[0] !== 2 * a + b),
            por: `Queda ${m(`${n(2 * a + b)} + ${h}`)}, que tiende a ${n(2 * a + b)}.`
          })
        },
        {
          tipo: 'num', ini: [4], rnd: () => [elegir(5, 6, 7, 8, 9, -3, -5, -6, -7)],
          make: a => ({
            q: `La tangente a ${m(`<i>y</i> = ${x2}`)} en ${m(`${x} = ${n(a)}`)} se escribe ${m(`<i>y</i> = <i>mx</i> + <i>b</i>`)}. ¿Cuánto valen <i>m</i> y <i>b</i>?`, r: [2 * a, -a * a], rot: ['<i>m</i>', '<i>b</i>'],
            pistas: [`La pendiente es la derivada, ${m(`2${x}`)}.`, `Pasa por ${m(`(${n(a)}; ${a * a})`)}. Reemplazá para encontrar <i>b</i>.`],
            err: [[[2 * a, a * a], `${a * a} es la altura en ${n(a)}, no en 0. Desarrollá ${m(`${2 * a > 0 ? 2 * a : n(2 * a)}(${x}${mas(-a)}) + ${a * a}`)}.`]],
            por: `${m(`${n(2 * a)}(${x}${mas(-a)}) + ${a * a} = ${poli(2 * a, -a * a)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [1, 5], rnd: () => { let a = azar(-5, 4), b = a + azar(2, 7); return a === -1 && b === 2 ? [0, 6] : [a, b]; },
          make: (a, b) => ({
            q: `Una cuerda une los puntos de ${m(`<i>y</i> = ${x2}`)} con entradas ${n(a)} y ${n(b)}. ¿En qué entrada la tangente es paralela a la cuerda?`, r: F(a + b, 2),
            pistas: ['¿Qué pendiente tiene la cuerda?', `La pendiente de la cuerda es ${n(a + b)}. ¿Dónde vale eso ${m(`2${x}`)}?`],
            err: [[F(a + b, 1), 'Esa es la pendiente. Ahora hay que encontrar la entrada.']].filter(() => a + b),
            por: `${m(`2${x} = ${n(a + b)}`)}, así que ${m(`${x} = ${n((a + b) / 2)}`)}: justo en el medio.`
          })
        },
        {
          tipo: 'op', ini: [0, 4], rnd: () => [azar(0, 2), azar(1, 9)],
          make: (k, a) => { const M = [`A la izquierda las secantes tienen pendiente −1 y a la derecha, 1: hay una punta.`, `Pasa de ${a - 1} a ${a} de golpe: hay un salto.`, 'Es una parábola con vértice ahí: la tangente es horizontal.']; return {
            q: `¿Qué pasa con la derivada de ${m([`|${x} − ${a}|`, `[${x}]`, pot(`(${x} − ${a})`, 2)][k])} en ${a}?`, ok: k, ops: ['No tiene: hay una punta', 'No tiene: hay un salto', 'Tiene, y vale 0'],
            pistas: ['Imaginá el gráfico cerca de ese punto.', '¿Las secantes de los dos lados se acercan a la misma pendiente?'],
            err: [0, 1, 2].filter(i => i !== k).map(i => [i, M[k]]), por: M[k]
          }; }
        },
        {
          tipo: 'txt', q: `¿Por qué una función puede ser continua en un punto y no tener derivada ahí? Inventá un ejemplo que no sea el valor absoluto de ${x}.`,
          modelo: 'Ser continua solo pide que no haya cortes. Para tener derivada, las secantes de los dos lados tienen que acercarse a la misma pendiente. Por ejemplo, la función que vale 0 hasta 2 y 3(x − 2) desde ahí: es continua en 2, pero pasa de pendiente 0 a pendiente 3.',
          mirar: ['Compara las pendientes de los dos lados.', 'El ejemplo no tiene saltos y sí una punta.']
        }
      ]
    },
    {
      id: 'reglas', t: 'Reglas para derivar', sec: 'Sección 3', pag: '91 y 92', antes: ['derivada'],
      meta: `Derivar polinomios y ${m(f(1, x))} sin hacer el límite cada vez.`,
      esencial: [
        [`En una potencia, el exponente baja a multiplicar y queda uno menos.`, `La derivada de ${m('<i>x</i><sup><i>n</i></sup>')} es ${m(`<i>nx</i><sup><i>n</i> − 1</sup>`)}. La de ${m(pot(x, 5))} es ${m(`5${pot(x, 4)}`)}.`],
        ['La derivada de una constante es 0.', 'Su gráfico es horizontal: no cambia.'],
        ['Un número que multiplica queda multiplicando.', `La derivada de ${m(`4${pot(x, 3)}`)} es ${m(`4 · 3${x2} = 12${x2}`)}.`],
        ['Una suma se deriva término a término.', 'Con un producto no pasa lo mismo: primero desarrollalo.'],
        [`La derivada de ${m(f(1, x))} es ${m(`−${f(1, x2)}`)}.`, 'Es la misma regla, con exponente −1.']
      ],
      ejemplo: {
        t: `Derivá 4${pot(x, 3)} − 7${x2} + 5${x} − 2`,
        pasos: [
          [`4 · 3${x2} = 12${x2}`, `El 3 baja y queda ${x2}.`],
          [`−7 · 2${x} = −14${x}`, 'El 2 baja; el −7 sigue multiplicando.'],
          ['5', `La recta ${m(`5${x}`)} tiene siempre pendiente 5.`],
          ['0', 'El −2 es constante.'],
          [`12${x2} − 14${x} + 5`, 'La derivada.']
        ]
      },
      cuidado: `La derivada de un producto no es el producto de las derivadas. ${m(`${x} · ${x} = ${x2}`)} tiene derivada ${m(`2${x}`)}, no ${m('1 · 1')}.`,
      videos: [['el-exponente-baja', 'Derivar sin hacer el límite']],
      ej: [
        {
          tipo: 'op', ini: [6], rnd: () => [azar(4, 12)],
          make: k => ({
            q: `¿Cuál es la derivada de ${m(pot(x, k))}?`, ok: 1, ops: [m(`${k}${pot(x, k)}`), m(`${k}${pot(x, k - 1)}`), m(pot(x, k - 1))],
            pistas: [`¿Qué pasó con ${m(pot(x, 3))}, que dio ${m(`3${x2}`)}?`, 'El exponente hace dos cosas: baja y pierde uno.'],
            err: [[0, 'Ahora hay que restar 1 al exponente.'], [2, 'Falta que el exponente baje a multiplicar.']],
            por: `El ${k} baja a multiplicar y queda exponente ${k - 1}.`
          })
        },
        {
          tipo: 'num', ini: [3, -4, 6, 1], rnd: () => { const z = () => azar(2, 9) * elegir(1, -1); return [z(), z(), z(), z()]; },
          make: (a, b, c, e) => ({
            q: `La derivada de ${m(poli(a, b, c, e))} se escribe ${m(`<i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i>`)}. Completá.`, r: [3 * a, 2 * b, c], rot: ['<i>a</i>', '<i>b</i>', '<i>c</i>'],
            pistas: ['Derivá término a término.', 'La constante desaparece. ¿Qué pendiente tiene la recta del término con x?'.replace('con x', `con ${x}`)],
            err: [[[3 * a, 2 * b, c + e], 'La constante no aporta nada: su derivada es 0.'], [[a, b, c], 'Falta que los exponentes bajen a multiplicar.'], [[3 * a, 2 * b, 0], `La derivada de ${m(poli(c, 0))} es ${n(c)}, no 0.`]],
            por: m(poli(3 * a, 2 * b, c)) + '.'
          })
        },
        {
          tipo: 'num', ini: [2, 5, 3], rnd: () => { let a, b, c; do { a = azar(1, 4); b = azar(-6, 6); c = elegir(-2, -1, 1, 2, 3); } while (!b || (a === 1 && b === -3)); return [a, b, c]; },
          make: (a, b, c) => ({
            q: `¿Qué pendiente tiene la tangente a ${m(`<i>y</i> = ${poli(a, 0, b, 0)}`)} en ${m(`${x} = ${n(c)}`)}?`, r: 3 * a * c * c + b,
            pistas: ['La pendiente de la tangente es la derivada en ese punto.', `Derivá primero: ${m(poli(3 * a, 0, b))}. Después reemplazá.`],
            err: [[a * c ** 3 + b * c, 'Esa es la altura del punto. Hay que derivar antes de reemplazar.'], [3 * a * c * c, `Falta la derivada de ${m(poli(b, 0))}.`]].filter(z => z[0] !== 3 * a * c * c + b),
            por: `${m(`${3 * a} · ${c < 0 ? `(${n(c)})` : c}<sup>2</sup>${mas(b)} = ${n(3 * a * c * c + b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [12, 2], rnd: () => { let k, a; do { k = azar(2, 20); a = azar(1, 5); } while (k === 9); return [k, a]; },
          make: (k, a) => ({
            q: `Calculá la derivada de ${m(f(k, x))} en ${a}.`, r: F(-k, a * a),
            pistas: [`${m(`${f(k, x)} = ${k} · ${f(1, x)}`)}.`, `La derivada de ${m(f(1, x))} es ${m(`−${f(1, x2)}`)}. El ${k} sigue multiplicando.`],
            err: [[F(k, a * a), `Falta el signo: ${m(f(k, x))} decrece.`], [F(k, a), 'Ese es el valor de la función, no la derivada.']].filter(z => a > 1 || z[0].b !== a || true).slice(0, a === 1 ? 1 : 2),
            por: `${m(`−${f(k, a * a)}`)}${mcd(k, a * a) > 1 ? `, que es ${m(simple(-k, a * a))}` : ''}.`
          })
        },
        {
          tipo: 'txt', q: `${m(`${pot(x, 3)} + 5`)} y ${m(`${pot(x, 3)} − 8`)} tienen la misma derivada. ¿Por qué? ¿Cómo es un gráfico con respecto al otro?`,
          modelo: 'La derivada de una constante es 0, así que las dos dan 3x². Los gráficos son iguales, pero uno está 13 unidades más arriba. Al subir o bajar un gráfico, su inclinación en cada entrada no cambia.',
          mirar: ['Dice que la constante aporta 0.', 'Relaciona con mover el gráfico en vertical.']
        }
      ]
    },
    {
      id: 'signo', t: 'Crecimiento, decrecimiento y extremos', sec: 'Sección 4', pag: '92 a 95', antes: ['reglas'],
      meta: 'Usar el signo de la derivada para saber dónde crece una función y encontrar sus máximos y mínimos locales.',
      esencial: [
        ['Donde la derivada es positiva, la función crece. Donde es negativa, decrece.', 'El libro lo admite sin prueba.'],
        ['En un máximo o un mínimo interior, si hay derivada, vale 0.', 'La tangente es horizontal.'],
        ['Que la derivada sea 0 no alcanza: hay que mirar el cambio de signo.', `La derivada de ${m(pot(x, 3))} es 0 en 0, y ahí no hay máximo ni mínimo.`],
        ['De positiva a negativa, máximo local. De negativa a positiva, mínimo local.', 'Se dicen locales porque más lejos puede haber valores mayores o menores.']
      ],
      fig: () => ejes({ ex: [-1, 6, 1], ey: [-20, 20, 10], alto: 200, curvas: [[u => 2 * u ** 3 - 15 * u * u + 24 * u]], rectas: [[.2, 11, 1.8, 11, 'eje'], [3.2, -16, 4.8, -16, 'eje']], puntos: [[1, 11, '(1; 11)', 9, -8], [4, -16, '(4; −16)', -9, 16]], nx: 'x', rot: 'Una curva sube hasta (1; 11), baja hasta (4; −16) y vuelve a subir. En esos puntos la tangente es horizontal' }),
      ejemplo: {
        t: `¿Dónde crece 2${pot(x, 3)} − 15${x2} + 24${x}?`,
        pasos: [
          [`${d(x)} = 6${x2} − 30${x} + 24`, 'Derivamos.'],
          [`6(${x} − 1)(${x} − 4)`, 'Factorizamos: vale 0 en 1 y en 4.'],
          [`${d(0)} = 24, ${d(2)} = −12, ${d(5)} = 24`, 'Probamos un valor por tramo.'],
          ['crece, decrece, crece', 'Hasta 1, entre 1 y 4, y desde 4.'],
          ['f(1) = 11 y f(4) = −16', 'Máximo local en 1 y mínimo local en 4.']
        ]
      },
      cuidado: 'Para saber si la función crece mirá el signo de la derivada, no el de la función. Puede ser negativa y estar creciendo.',
      videos: [['signo-de-la-derivada', 'Lo que cuenta la tangente']],
      ej: [
        {
          tipo: 'op', ini: [-5, 2, 3], rnd: () => [azar(1, 9) * elegir(1, -1), azar(1, 8) * elegir(1, -1), azar(1, 7)],
          make: (v, s, a) => { const ok = s > 0 ? 0 : 1; return {
            q: `${m(`f(${a}) = ${n(v)}`)} y ${m(`${d(a)} = ${n(s)}`)}. ¿Qué hace la función cerca de ${a}?`, ok, ops: ['Crece', 'Decrece', 'Está en un máximo o un mínimo'],
            pistas: ['Uno de los dos números habla de la altura y el otro, de la inclinación.', 'Para crecer o decrecer importa la inclinación.'],
            err: [[1 - ok, `Mirá el signo de la derivada, ${n(s)}. El otro número es la altura.`], [2, 'En un máximo o un mínimo interior la derivada sería 0.']],
            por: `La derivada es ${s > 0 ? 'positiva' : 'negativa'}: la tangente ${s > 0 ? 'sube' : 'baja'}.`
          }; }
        },
        {
          tipo: 'num', ini: [3, -18, 5], rnd: () => { let a, r; do { a = elegir(1, 2, 3, -1, -2); r = azar(-6, 7); } while (!r || (a === 1 && r === 4)); return [a, -2 * a * r, azar(1, 9)]; },
          make: (a, b, c) => ({
            q: `¿En qué entrada vale 0 la derivada de ${m(poli(a, b, c))}?`, r: -b / 2 / a,
            pistas: ['Derivá primero.', `Resolvé ${m(`${poli(2 * a, b)} = 0`)}.`],
            err: [[b / 2 / a, 'Revisá el signo al despejar.'], [-b / a, `La derivada de ${m(poli(a, 0, 0))} es ${m(poli(2 * a, 0))}. Falta ese 2.`]],
            por: `${m(`${poli(2 * a, b)} = 0`)} da ${m(`${x} = ${n(-b / 2 / a)}`)}. Ahí hay un ${a > 0 ? 'mínimo' : 'máximo'}.`
          })
        },
        {
          tipo: 'num', ini: [2, 5], rnd: () => { let a, b; do { a = azar(-4, 4); b = a + azar(1, 5); } while (a * b === -3 && a + b === 2 || a === -b && a === -2 || a === 1 && (b === 3 || b === 4)); return [a, b]; },
          make: (a, b) => ({
            q: `Encontrá en qué entradas tiene un máximo local y un mínimo local ${m(poli(2, -3 * (a + b), 6 * a * b, 0))}.`, r: [a, b], rot: ['Máximo en', 'Mínimo en'],
            pistas: [`La derivada es ${m(poli(6, -6 * (a + b), 6 * a * b))}. ¿Dónde vale 0?`, 'Probá el signo antes, entre y después de las dos raíces.'],
            err: [[[b, a], 'Están al revés. En el máximo pasa de crecer a decrecer.']],
            por: `La derivada es ${m(`6(${a ? `${x}${mas(-a)}` : x})(${b ? `${x}${mas(-b)}` : x})`.replace(`(${x})`, `(${x})`))}: positiva, negativa, positiva. Máximo en ${n(a)} y mínimo en ${n(b)}.`
          })
        },
        {
          tipo: 'op', ini: [1, 5], rnd: () => [azar(0, 2), azar(-6, 9)],
          make: (k, a) => { const M = ['Crece antes y decrece después: máximo local.', 'Crece antes y después: no hay máximo ni mínimo.', 'Decrece antes y crece después: mínimo local.']; return {
            q: `En ${n(a)} la derivada vale 0. Antes es ${['positiva', 'positiva', 'negativa'][k]} y después, ${['negativa', 'positiva', 'positiva'][k]}. ¿Qué hay en ${n(a)}?`, ok: k, ops: ['Un máximo local', 'Ni máximo ni mínimo', 'Un mínimo local'],
            pistas: ['Traducí: ¿crece o decrece antes? ¿Y después?', 'Hacé un dibujo rápido con esa forma.'],
            err: [0, 1, 2].filter(i => i !== k).map(i => [i, M[k]]), por: M[k]
          }; }
        },
        {
          tipo: 'txt', q: `Alguien dice: "la derivada de ${m(`${pot(`(${x} − 2)`, 3)}`)} es 0 en 2, así que hay un máximo o un mínimo". ¿Qué le contestás?`,
          modelo: 'Que falta mirar el cambio de signo. La función es negativa antes de 2 y positiva después: crece de los dos lados. En 2 la tangente es horizontal, pero no hay máximo ni mínimo.',
          mirar: ['Dice que hace falta un cambio de signo.', 'Muestra que crece antes y después.']
        }
      ]
    },
    {
      id: 'optimo', t: 'Problemas de optimización', sec: 'Sección 5', pag: '95 a 97', antes: ['signo'],
      meta: 'Usar la derivada para encontrar el valor que hace máxima o mínima una cantidad.',
      esencial: [
        ['Elegí la variable: qué podés cambiar y entre qué valores.', ''],
        ['Escribí como función lo que querés hacer máximo o mínimo.', 'Con una sola variable. Si hay dos, usá el dato fijo para despejar una.'],
        ['Derivá y buscá dónde vale 0 o no existe.', 'Esos son los candidatos.'],
        ['Compará los candidatos y los extremos del intervalo.', 'El mayor o el menor valor puede estar en un borde.']
      ],
      fig: () => svg(340, 128, R(60, 12, 210, 84, 'g') + L(165, 12, 165, 96) + T(48, 58, x, 'f').replace(/<\/?i>/g, '') + T(177, 58, 'x', 'f izq') + T(282, 58, 'x', 'f') + T(165, 118, '60 − 1,5x', 'f'), 'Dos corrales iguales, uno al lado del otro. Tres lados miden x y los otros dos, 60 − 1,5x'),
      ejemplo: {
        t: 'Dos corrales pegados con 120 m de alambre: ¿qué medidas dan más área?',
        pasos: [
          [`${x} entre 0 y 40`, `Hay tres lados de ${x} y dos lados largos.`],
          [`${f(`120 − 3${x}`, 2)} = 60 − 1,5${x}`, 'Cada lado largo, con el alambre que queda.'],
          [`A(${x}) = 60${x} − 1,5${x2}`, 'El área: lo que queremos máximo.'],
          [`60 − 3${x} = 0`, `La derivada vale 0 si ${m(`${x} = 20`)}.`],
          ['20 m por 30 m: 600 m²', 'Antes de 20 crece y después decrece. En los extremos, 0 y 40, el área es 0.']
        ]
      },
      cuidado: `La derivada en 0 da la entrada, no el mejor valor. Fijate si te piden la medida (${x}) o la cantidad.`,
      videos: [['terreno-junto-al-rio', '200 metros de alambre']],
      ej: [
        {
          tipo: 'num', ini: [80, 2], rnd: () => { const b = azar(2, 5); return [2 * b * azar(5, 14), b]; },
          make: (a, b) => ({
            q: `Si un taller cobra ${x} miles de pesos cada remera, vende ${m(`${a} − ${b}${x}`)} por mes. ¿Con qué valor de ${x} recibe más plata?`, r: a / 2 / b,
            pistas: ['Escribí lo que recibe: precio por cantidad.', `Derivá ${m(poli(-b, a, 0))}.`],
            err: [[a / b, 'Con ese precio no vende ninguna.'], [a * a / 4 / b, `Eso es lo que recibe, en miles. Se pregunta por ${x}.`]],
            por: `La derivada es ${m(`${a} − ${2 * b}${x}`)}, que vale 0 en ${n(a / 2 / b)}. Antes es positiva y después, negativa.`
          })
        },
        {
          tipo: 'num', ini: [3, 4], rnd: () => { let a, r; do { a = azar(2, 6); r = azar(2, 9); } while (false); return [a, r]; },
          make: (a, r) => ({
            q: `El costo de un pedido es ${m(`${a}${x} + ${f(a * r * r, x)}`)}, con ${m(`${x} > 0`)}. ¿Qué valor de ${x} lo hace mínimo?`, r,
            pistas: [`La derivada de ${m(f(1, x))} es ${m(`−${f(1, x2)}`)}.`, `Resolvé ${m(`${a} = ${f(a * r * r, x2)}`)}.`],
            err: [[r * r, `Ese es ${m(x2)}. Ahora sacá la raíz.`], [2 * a * r, `Ese es el costo mínimo. Se pregunta por ${x}.`]].filter(z => z[0] !== r),
            por: `${m(`${x2} = ${r * r}`)}, así que ${m(`${x} = ${r}`)}. Antes la derivada es negativa y después, positiva: es un mínimo.`
          })
        },
        {
          tipo: 'num', ini: [180, 3], rnd: () => { const k = azar(3, 5); return [2 * k * azar(8, 20), k]; },
          make: (l, k) => ({
            q: `Contra un paredón largo se cercan ${k - 1} corrales iguales, en fila. Los ${k} lados que salen del paredón miden ${x}; el que queda enfrente, lo que sobra de ${l} m de alambre. ¿Qué ${x} da más área?`, r: l / 2 / k, u: 'm',
            pistas: [`El lado de enfrente mide ${m(`${l} − ${k}${x}`)}.`, `El área total es ${m(`${x}(${l} − ${k}${x})`)}. Desarrollá y derivá.`],
            err: [[l / k, 'Con esa medida no queda alambre para el frente.'], [l / 2, 'Ese es el lado de enfrente.']],
            por: `${m(`${l} − ${2 * k}${x} = 0`)} da ${m(`${x} = ${n(l / 2 / k)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 10, 8], rnd: () => { let a, c; do { a = azar(2, 6); c = a + azar(1, 7); } while (c === 2 * a); return [a, azar(5, 30), c]; },
          make: (a, k, c) => ({
            q: `¿Cuál es el valor más grande que toma ${m(poli(1, -2 * a, k))} entre 0 y ${c}, incluidos los dos?`, r: Math.max(k, c * c - 2 * a * c + k),
            pistas: ['¿Dónde vale 0 la derivada? ¿Es máximo o mínimo?', 'Calculá también el valor en los dos extremos.'],
            err: [[k - a * a, 'Ahí la derivada es 0, pero es el mínimo.'], [Math.min(k, c * c - 2 * a * c + k), 'Mirá también el otro extremo.']],
            por: `En ${a} vale ${n(k - a * a)}, en 0 vale ${k} y en ${c}, ${n(c * c - 2 * a * c + k)}. El mayor está en un extremo.`
          })
        },
        {
          tipo: 'txt', q: '¿Por qué no alcanza con buscar dónde la derivada vale 0 para encontrar el máximo en un intervalo?',
          modelo: 'Porque ahí puede haber un mínimo, o nada. Además, el valor más grande puede estar en un extremo del intervalo o en un punto sin derivada, como una punta. Por eso se comparan todos los candidatos.',
          mirar: ['Nombra los extremos del intervalo.', 'Dice que derivada 0 no asegura un máximo.']
        }
      ]
    }
  ],

  diag: [
    { t: 'instante', q: '¿Qué es la velocidad en un instante?', ok: 1, ops: ['Lo recorrido dividido por 0 segundos', 'El límite de las velocidades promedio en tiempos cada vez más cortos', 'El promedio de todo el viaje'], err: { 0: 'No se puede dividir por 0. Se usan tiempos cada vez más cortos.', 2: 'El promedio de todo el viaje no dice qué pasa en un momento.' } },
    { t: 'instante', q: `Al calcular una velocidad en un instante quedó ${m(`14 + 3${h}`)}. ¿Cuál es?`, ok: 2, ops: ['17', '3', '14'], err: { 0: `Eso es con ${m(`${h} = 1`)}. Falta que ${h} tienda a 0.`, 1: `El término con ${h} es el que desaparece.` } },
    { t: 'derivada', q: `¿Qué dice ${m(`${d(6)} = 4`)}?`, ok: 0, ops: ['Que en 6 la tangente tiene pendiente 4', 'Que el gráfico pasa por (6; 4)', 'Que la tangente en 4 tiene pendiente 6'], err: { 1: `Eso lo dice ${m('f(6) = 4')}. La derivada habla de la inclinación.`, 2: 'Están cambiados: 6 es la entrada.' } },
    { t: 'derivada', q: '¿Qué pasa con la derivada en una punta del gráfico?', ok: 1, ops: ['Vale 0', 'No existe', 'Es el promedio de las dos pendientes'], err: { 0: 'Para que valga 0 tiene que haber una tangente horizontal.', 2: 'No se promedian. Si los dos lados no coinciden, no hay límite.' } },
    { t: 'reglas', q: `¿Cuál es la derivada de ${m(`2${pot(x, 4)} + 9`)}?`, ok: 2, ops: [m(`8${pot(x, 3)} + 9`), m(`8${pot(x, 4)}`), m(`8${pot(x, 3)}`)], err: { 0: 'La derivada de una constante es 0.', 1: 'Ahora hay que restar 1 al exponente.' } },
    { t: 'reglas', q: `¿Cuál es la derivada de ${m(f(1, x))}?`, ok: 0, ops: [m(`−${f(1, x2)}`), m(f(1, x2)), '1'], err: { 1: `Falta el signo: ${m(f(1, x))} decrece.`, 2: `No es la derivada de ${x}. Es una potencia con exponente −1.` } },
    { t: 'signo', q: 'En un intervalo la derivada es negativa. ¿Qué hace la función ahí?', ok: 1, ops: ['Es negativa', 'Decrece', 'Tiene un mínimo'], err: { 0: 'La función puede ser positiva y estar bajando.', 2: 'En un mínimo interior la derivada, si existe, es 0.' } },
    { t: 'signo', q: 'En 7 la derivada vale 0. Antes es positiva y después, negativa. ¿Qué hay en 7?', ok: 2, ops: ['Un mínimo local', 'No se puede saber', 'Un máximo local'], err: { 0: 'Crece antes y decrece después: está arriba.', 1: 'Con el cambio de signo sí se sabe.' } },
    { t: 'optimo', q: 'Para hacer máxima una cantidad, ¿qué se deriva?', ok: 0, ops: ['La función que da esa cantidad', 'El dato que está fijo', 'La cantidad de alambre o de material, siempre'], err: { 1: 'El dato fijo sirve para despejar. Se deriva lo que se quiere máximo.', 2: 'Depende del problema: se deriva lo que se quiere hacer máximo o mínimo.' } },
    { t: 'optimo', q: 'En un intervalo cerrado, ¿dónde puede estar el valor más grande?', ok: 1, ops: ['Solo donde la derivada es 0', 'Donde la derivada es 0 o no existe, o en un extremo', 'Siempre en un extremo'], err: { 0: 'Ahora hay que mirar los extremos y los puntos sin derivada.', 2: 'También puede estar adentro.' } }
  ],

  examen: [
    {
      temas: ['instante'], q: [`Un tren arranca y a los ${t} segundos recorrió ${m(`3${pot(t, 2)} + 2${t}`)} metros.`, ['Calculá la velocidad promedio entre los 5 y los 6 segundos.', 'Calculá la velocidad a los 5 segundos con un límite.', '¿Cuándo va a 50 m/s?']],
      res: [`<b>a)</b> Recorrió 85 m y 120 m: ${m('120 − 85 = 35')} m/s.`, `<b>b)</b> ${m(`${f(`32${h} + 3${pot(h, 2)}`, h)} = 32 + 3${h}`)}: tiende a 32 m/s.`, `<b>c)</b> La derivada es ${m(`6${t} + 2`)}. Vale 50 a los 8 segundos.`],
      si: `Simplifica ${h} antes de hacerlo tender a 0.`, no: 'Dividir lo recorrido hasta los 5 segundos por 5.'
    },
    {
      temas: ['derivada'], q: [`Con ${m(`f(${x}) = ${x2} − 4${x}`)}:`, [`Escribí la recta tangente en ${m(`${x} = 5`)}.`, '¿En qué punto la tangente es horizontal?']],
      res: [`<b>a)</b> ${m(`${d(5)} = 6`)} y ${m('f(5) = 5')}: ${m(`<i>y</i> = 6(${x} − 5) + 5 = 6${x} − 25`)}.`, `<b>b)</b> ${m(`2${x} − 4 = 0`)}: en (2; −4), el vértice.`],
      si: 'Usa la derivada como pendiente y la altura del punto.', no: 'Usar 5 como pendiente porque f(5) = 5.'
    },
    {
      temas: ['reglas'], q: ['Derivá:', [m(`7${pot(x, 3)} − 2${x} + 9`), m(`(${x} − 1)(${x} + 5)`), m(`${f(6, x)} + ${x2}`)]],
      res: [`<b>a)</b> ${m(`21${x2} − 2`)}.`, `<b>b)</b> Desarrollamos: ${m(`${x2} + 4${x} − 5`)}. La derivada es ${m(`2${x} + 4`)}.`, `<b>c)</b> ${m(`−${f(6, x2)} + 2${x}`)}.`],
      si: 'Desarrolla el producto antes de derivar.', no: 'Contestar 1 en b, multiplicando las derivadas.'
    },
    {
      temas: ['signo'], q: [`Estudiá ${m(`f(${x}) = ${pot(x, 3)} − 6${x2} + 10`)}.`, ['¿Dónde crece y dónde decrece?', 'Encontrá sus extremos locales y cuánto vale en ellos.']],
      res: [`<b>a)</b> ${m(`${d(x)} = 3${x2} − 12${x} = 3${x}(${x} − 4)`)}. Es positiva antes de 0, negativa entre 0 y 4 y positiva desde 4: crece, decrece y crece.`, `<b>b)</b> Máximo local en 0, donde vale 10. Mínimo local en 4, donde vale ${m('64 − 96 + 10 = −22')}.`],
      si: 'Prueba el signo en cada tramo.', no: 'Dar los ceros de la derivada sin decir qué hay en cada uno.'
    },
    {
      temas: ['optimo'], q: ['Una huerta rectangular de 288 m² se apoya en un paredón. Hay que cercar los otros tres lados. ¿Qué medidas usan menos alambre? ¿Cuánto?'],
      res: [`Los dos lados que salen del paredón miden ${x}. El de enfrente, ${m(f(288, x))}.`, `Alambre: ${m(`2${x} + ${f(288, x)}`)}. Derivada: ${m(`2 − ${f(288, x2)}`)}.`, `Vale 0 si ${m(`${x2} = 144`)}: ${m(`${x} = 12`)}. Antes es negativa y después, positiva: es un mínimo.`, '12 m por 24 m, con 48 m de alambre.'],
      si: 'Escribe el alambre con una sola variable y controla que sea un mínimo.', no: 'Derivar el área, que está fija.'
    },
    {
      temas: ['derivada', 'signo'], q: [`Mirá ${m(`f(${x}) = |${x} − 3| + 1`)}.`, ['¿Es continua en 3?', '¿Tiene derivada en 3?', '¿Tiene un mínimo? ¿Contradice que en un mínimo la derivada vale 0?']],
      res: ['<b>a)</b> Sí: no hay cortes y vale 1.', '<b>b)</b> No: las pendientes son −1 a la izquierda y 1 a la derecha. Hay una punta.', '<b>c)</b> Sí, vale 1 en 3. No contradice: la derivada vale 0 en un mínimo interior solo si existe.'],
      si: 'Separa continuidad de derivada y nombra la condición.', no: 'Decir que la derivada en 3 es 0 porque hay un mínimo.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[6].resumen = {
  instante: [
    ['Promedio e instante', 'El promedio usa dos momentos. La velocidad en un instante es el número al que se acercan los promedios cuando los dos momentos se juntan.', 'Si recorre {t^2} metros, entre 1 y 3 segundos va a 4 m/s; entre 1 y 2, a 3. Justo en 1, a 2.', '', 'Simplificá {h} antes de hacerlo tender a 0.']
  ],
  derivada: [
    ['Qué es la derivada', 'Es la inclinación del gráfico en un punto: la pendiente de la recta tangente.', 'La derivada de {x^2} es {2x}: en 3, la pendiente es 6.', '{f ′(a)} = lím {[f(a + h) − f(a)/h]}, cuando {h} tiende a 0.', ''],
    ['La recta tangente', 'Pasa por el punto y tiene la pendiente que da la derivada.', '{y = x^2 − 3x + 1} en 3: altura 1 y pendiente 3.<br>{y = 3(x − 3) + 1}', '{y = f ′(a)(x − a) + f(a)}', ''],
    ['Dónde no hay', 'En una punta o en un salto no hay derivada: los dos lados no se ponen de acuerdo.', 'El valor absoluto en 0: pendiente −1 a la izquierda y 1 a la derecha.', '', 'Si hay derivada, la función es continua. Al revés no vale.']
  ],
  reglas: [
    ['Potencias', 'El exponente baja a multiplicar y queda uno menos.', '{x^5} da {5x^4}.', '{x^{n}} da {nx^{n − 1}}, con {n} natural.', 'Una constante da 0.'],
    ['Sumas y números que multiplican', 'Se deriva término a término. El número que multiplica queda.', '{4x^3 − 7x^2 + 5x − 2} da {12x^2 − 14x + 5}.', '{kf} da {kf ′}. {f + g} da {f ′ + g ′}.', 'Un producto no se deriva factor a factor: primero desarrollalo.'],
    ['Uno sobre equis', 'Es una potencia de exponente −1: vale la misma regla.', '{[1/x]} en 2 tiene derivada {−[1/4]}.', '{[1/x]} da {−[1/x^2]}.', '']
  ],
  signo: [
    ['Sube o baja', 'Derivada positiva: la función crece. Derivada negativa: decrece.', '{6(x − 1)(x − 4)} es negativa entre 1 y 4: ahí la función baja.', '', 'Mirá el signo de la derivada, no el de la función.'],
    ['Máximos y mínimos locales', 'Buscá dónde la derivada es 0 y mirá qué signo tiene antes y después.', 'De positiva a negativa, máximo. De negativa a positiva, mínimo.', '', 'Si no cambia de signo, no hay ni uno ni otro. Pasa con {x^3} en 0.']
  ],
  optimo: [
    ['El mejor valor', 'Escribí como función lo que querés máximo o mínimo. Derivá, buscá los ceros y compará.', 'Dos corrales con 120 m: el área es {60x − 1,5x^2}.<br>{60 − 3x = 0} da {x = 20}.', '', 'Controlá también los extremos del intervalo y los puntos sin derivada.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[6].figs = { instante: 0, derivada: 1, signo: 1, optimo: 0 };
