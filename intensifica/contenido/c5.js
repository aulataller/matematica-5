// Capítulo 5. Límite de funciones
CAPS[5] = (() => {
const sen = 'sen ', cos = 'cos ', x2 = pot(x, 2), f = fr;
return {
  num: 5, titulo: 'Límite de funciones: asíntotas y continuidad', corto: 'límite de funciones', neg: true,
  mapa: [['hueco'], ['laterales', 'lejos'], ['continua', 'seno']],
  fuera: 'Quedan fuera los límites con raíces (sección 1.1, páginas 73 y 74) y la prueba del seno sobre el arco con áreas (sección 4, páginas 80 y 81): si entran, estudialos del libro.',
  previo: 'Este capítulo usa el <a href="#4/limite">límite de una sucesión</a> (capítulo 4), las <a href="#1/salto">funciones por partes</a> (capítulo 1) y los <a href="#3/radian">radianes</a> (capítulo 3).',
  pregunta: 'si subís y bajás un cerro por el mismo sendero, ¿hay un punto por el que pasaste a la misma hora los dos días?',

  temas: [
    {
      id: 'hueco', t: 'Límite de una función en un punto', sec: 'Sección 1', pag: '72 a 74', antes: [],
      meta: 'Encontrar el límite de una función en un punto, aunque ahí no exista.',
      esencial: [
        ['El límite dice a qué se acercan las salidas cuando la entrada se acerca a un valor, por los dos lados.', 'No mira qué pasa justo en ese valor.'],
        ['Si al reemplazar da un número, ese es el límite.', `Vale para cocientes si el denominador no da 0. ${m(f(`${x} + 5`, x))} en 1 tiende a 6.`],
        ['Si queda 0 sobre 0, todavía no se sabe.', 'Hay que transformar: factorizar y simplificar.'],
        ['Después de simplificar, el gráfico es el de la función más simple con un hueco.', '']
      ],
      fig: () => ejes({ ex: [-1, 5, 1], ey: [0, 7, 1], alto: 180, curvas: [[u => u + 2]], puntos: [[2, 4, '(2; 4)', -9, -6, 1]], nx: 'x', rot: 'La recta y = x + 2 con un punto hueco en (2; 4)' }),
      ejemplo: {
        t: `Límite de ${f(`${x2} − 4`, `${x} − 2`)} cuando ${x} tiende a 2`,
        pasos: [
          ['0 sobre 0', 'Al reemplazar por 2 no se sabe nada.'],
          [`${x2} − 4 = (${x} − 2)(${x} + 2)`, '2 es raíz del numerador: hay un factor común.'],
          [`${x} + 2, con ${x} ≠ 2`, 'Simplificamos: cerca de 2, pero no en 2, el factor no es 0.'],
          ['2 + 2 = 4', 'A eso se acerca.'],
          ['con 2,01 da 4,01', 'Control en una entrada cercana.']
        ]
      },
      cuidado: '0 sobre 0 no es 0, ni 1, ni "no existe". Es un aviso de que falta transformar.',
      videos: [['limite-en-un-hueco', 'Lo que pasa alrededor']],
      ej: [
        {
          tipo: 'num', ini: [5], rnd: () => [azar(3, 12) * elegir(1, -1)],
          make: a => ({
            q: `Calculá el límite de ${m(f(`${x2} − ${a * a}`, `${x}${mas(-a)}`))} cuando ${x} tiende a ${n(a)}.`, r: 2 * a,
            pistas: ['Arriba hay una diferencia de cuadrados.', `${m(`${x2} − ${a * a} = (${x}${mas(-a)})(${x}${mas(a)})`)}. Simplificá.`],
            err: [[0, 'Queda 0 sobre 0, que no es 0. Hay que simplificar antes.'], [a, `Después de simplificar queda ${m(`${x}${mas(a)}`)}. Reemplazá ahí.`]],
            por: `Queda ${m(`${x}${mas(a)}`)}, y en ${n(a)} da ${n(2 * a)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 5], rnd: () => { let a, b; do { a = azar(-7, 7); b = azar(-7, 7); } while (!a || !b || a === b || a + b === 0); return [a, b]; },
          make: (a, b) => ({
            q: `Calculá el límite de ${m(f(`${x2} ${a + b > 0 ? '−' : '+'} ${Math.abs(a + b) === 1 ? '' : Math.abs(a + b)}${x}${mas(a * b)}`, `${x}${mas(-a)}`))} cuando ${x} tiende a ${n(a)}.`, r: a - b,
            pistas: [`${n(a)} es raíz de arriba. ¿Cuál es la otra?`, `Arriba es ${m(`(${x}${mas(-a)})(${x}${mas(-b)})`)}.`],
            err: [[0, 'Queda 0 sobre 0, que no es 0. Hay que simplificar antes.'], [b - a, 'Revisá los signos al reemplazar.'], [-b, `Ahora hay que reemplazar ${x} por ${n(a)}.`]].filter(z => z[0] !== a - b),
            por: `Simplificamos ${m(`${x}${mas(-a)}`)}. Queda ${m(`${x}${mas(-b)}`)}, que en ${n(a)} da ${n(a - b)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 4, 9], rnd: () => { const a = azar(1, 6); return [a, azar(2, 7), azar(8, 20)]; },
          make: (a, k, v) => ({
            q: `Una función vale ${m(`${k}${x}`)} si ${m(`${x} ≠ ${a}`)} y vale ${v === k * a ? v + 1 : v} en ${a}. ¿Cuál es su límite cuando ${x} tiende a ${a}?`, r: k * a,
            pistas: [`¿Cuánto da en ${n(a + .01)}? ¿Y en ${n(a - .01)}?`, `El valor en ${a} no cuenta para el límite.`],
            err: [[v === k * a ? v + 1 : v, `Ese es el valor en ${a}. El límite mira alrededor.`]],
            por: `Cerca de ${a} vale ${m(`${k}${x}`)}, que se acerca a ${m(`${k} · ${a} = ${k * a}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 7, 1], rnd: () => { let a, c; do { a = azar(-3, 6); c = azar(1, 8); } while (a + c === 0); return [a, azar(1, 9), c]; },
          make: (a, b, c) => ({
            q: `Calculá el límite de ${m(f(`${x} + ${b}`, `${x} + ${c}`))} cuando ${x} tiende a ${n(a)}.`, r: a + c > 0 ? F(a + b, a + c) : F(-a - b, -a - c),
            pistas: [`Reemplazá ${x} por ${n(a)}. ¿El denominador da 0?`, 'No da 0: el límite sale directo.'],
            err: [[F(b, c), 'Ese es el valor en 0.']].filter(z => a && b * (a + c) !== c * (a + b)),
            por: `El denominador no da 0: ${m(`${fr(a + b, a + c)}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien calculó ${m(f(`${pot(x, 2)} − 6`, `${x} − 2`))} en 2,01 y en 1,99. Le dieron cerca de −196 y 204. ¿Se puede tapar el hueco en 2 con un número? ¿En qué se diferencia de ${m(f(`${pot(x, 2)} − 4`, `${x} − 2`))}?`,
          modelo: 'No. En 2 el numerador da −2, no 0, así que x − 2 no es factor y no se simplifica. Cerca de 2 se divide algo cercano a −2 por algo muy chico: crece sin tope. En la otra, arriba también da 0 y se simplifica: el hueco se tapa con 4.',
          mirar: ['Mira cuánto da el numerador en 2.', 'Dice que en una se simplifica y en la otra no.']
        }
      ]
    },
    {
      id: 'laterales', t: 'Límites laterales', sec: 'Sección 2', pag: '74 a 77', antes: ['hueco'],
      meta: 'Comparar los límites por izquierda y por derecha, y reconocer asíntotas verticales.',
      esencial: [
        ['El límite por la izquierda mira solo las entradas menores. El de la derecha, solo las mayores.', `Se escriben con ${m(`${x} → a<sup>−</sup>`)} y ${m(`${x} → a<sup>+</sup>`)}.`],
        ['Hay límite si los dos lados dan lo mismo.', 'Si dan distinto, hay un salto y no hay límite.'],
        [`Si el denominador se acerca a 0 y el numerador no, el cociente crece o decrece sin tope.`, 'Hay una asíntota vertical.'],
        ['En una función racional: si el factor se simplifica por completo, hueco. Si queda abajo, asíntota.', '']
      ],
      fig: () => ejes({ ex: [-1, 5, 1], ey: [-1, 5, 1], alto: 190, curvas: [[u => u / 2 + 1, 'gr', -1, 2], [u => 5 - u / 2, 'gr', 2, 5]], puntos: [[2, 2, '2', 9, 14], [2, 4, '4', 9, -6, 1]], nx: 'x', rot: 'Un tramo llega al punto lleno (2; 2) por la izquierda. Otro sale del punto hueco (2; 4) hacia la derecha' }),
      ejemplo: {
        t: `¿Hueco o asíntota? ${f(`${x} + 3`, `${x2} − 9`)}`,
        pasos: [
          [`${x2} − 9 = (${x} − 3)(${x} + 3)`, 'Entradas prohibidas: 3 y −3.'],
          [f(1, `${x} − 3`), `Simplificamos ${m(`${x} + 3`)}, con ${m(`${x} ≠ −3`)}.`],
          [`en −3: ${m(`${f(1, -6)}`)}`, 'El factor desapareció: hay límite y un hueco.'],
          ['en 3: asíntota', 'El factor quedó abajo. A la derecha crece sin tope; a la izquierda decrece sin tope.']
        ]
      },
      cuidado: 'Que el denominador dé 0 no asegura una asíntota. Primero simplificá: puede ser un hueco.',
      videos: [['limites-laterales', 'Depende de qué lado']],
      ej: [
        {
          tipo: 'num', ini: [3, 2, 1, 4], rnd: () => [azar(1, 5), azar(1, 4), azar(-5, 5) || 2, azar(1, 9)],
          make: (a, k, b, c) => ({
            q: `${sist('f(x)', [[`${k === 1 ? '' : k}${x}${mas(b)}`, `${x} < ${a}`], [`${x} + ${c}`, `${x} ≥ ${a}`]])}¿Cuáles son los límites laterales en ${a}?`, r: [k * a + b, a + c], rot: ['Izquierda', 'Derecha'],
            pistas: [`Por la izquierda, las entradas son menores que ${a}. ¿Qué regla usan?`, `Reemplazá ${a} en cada regla.`],
            err: [[[a + c, k * a + b], 'Están al revés: por la izquierda se usan entradas menores.']].filter(() => k * a + b !== a + c),
            por: `Izquierda: ${m(`${k} · ${a}${mas(b)} = ${n(k * a + b)}`)}. Derecha: ${m(`${a} + ${c} = ${a + c}`)}. ${k * a + b === a + c ? 'Coinciden: hay límite.' : 'No coinciden: no hay límite.'}`
          })
        },
        {
          tipo: 'op', ini: [4], rnd: () => [azar(1, 9)],
          make: a => ({
            q: `¿Qué hace ${m(f(1, `${x} − ${a}`))} cuando ${x} se acerca a ${a} por la izquierda?`, ok: 1, ops: ['Crece sin tope', 'Decrece sin tope', 'Se acerca a 0'],
            pistas: [`Probá con ${n(a - .1)} y con ${n(a - .01)}.`, 'El denominador es negativo y cada vez más chico.'],
            err: [[0, 'Eso pasa por la derecha. A la izquierda el denominador es negativo.'], [2, 'Dividir por números cercanos a 0 da resultados enormes, no chicos.']],
            por: `En ${n(a - .1)} da −10 y en ${n(a - .01)}, −100.`
          })
        },
        {
          tipo: 'op', ini: [1, 5], rnd: () => { const a = azar(-6, 6), b = azar(-6, 6); return a === b ? [a, a + 2] : [a, b]; },
          make: (a, b) => ({
            q: `¿Qué hay en ${m(`${x} = ${n(a)}`)} en el gráfico de ${m(f(`(${x}${a ? mas(-a) : ''})(${x} + 10)`, `(${x}${a ? mas(-a) : ''})(${x}${b ? mas(-b) : ''})`))}?`, ok: 2, ops: ['Una asíntota vertical', 'Nada especial', 'Un hueco'],
            pistas: ['¿Se puede simplificar algo?', 'El factor que se anula ahí está arriba y abajo.'],
            err: [[0, `Eso pasa en ${n(b)}, donde el factor queda abajo.`], [1, 'Ahí la función no existe: el denominador da 0.']],
            por: 'El factor se simplifica y desaparece de abajo. Hay límite, pero la función no existe ahí: es un hueco.'
          })
        },
        {
          tipo: 'num', ini: [2, 5], rnd: () => [azar(1, 5), azar(2, 6)],
          make: (a, c) => ({
            q: `${sist('f(x)', [[`${c}${x}`, `${x} < ${a}`], [`${x} + <i>k</i>`, `${x} ≥ ${a}`]])}¿Para qué valor de <i>k</i> hay límite en ${a}?`, r: c * a - a,
            pistas: ['Los dos límites laterales tienen que ser iguales.', `${m(`${c * a} = ${a} + <i>k</i>`)}.`],
            err: [[c * a, `Ese es el límite por la izquierda. La otra regla ya aporta ${a}.`]],
            por: `Por la izquierda, ${c * a}. Por la derecha, ${m(`${a} + <i>k</i>`)}. Son iguales si ${m(`<i>k</i> = ${c * a - a}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Una función tiende a 7 por la izquierda de 3 y a 7 por la derecha, pero en 3 vale 1. ¿Tiene límite en 3? ¿Cuál?`,
          modelo: 'Sí, y es 7. Los dos límites laterales existen y son iguales. El valor en 3 no cuenta para el límite, porque el límite mira lo que pasa alrededor.',
          mirar: ['Compara los dos lados.', 'Dice que el valor en 3 no influye.']
        }
      ]
    },
    {
      id: 'lejos', t: 'Límites en el infinito y asíntotas', sec: 'Sección 3', pag: '77 a 80', antes: ['hueco'],
      meta: 'Ver qué hace una función cuando la entrada crece sin tope y encontrar sus asíntotas.',
      esencial: [
        ['Se trabaja como con las sucesiones: dividí arriba y abajo por la mayor potencia del denominador.', ''],
        [`Si la función tiende a L, la recta ${m('<i>y</i> = L')} es una asíntota horizontal.`, 'Grados iguales: cociente de los coeficientes principales. Mayor abajo: 0.'],
        ['Si arriba el grado es uno más, hay una asíntota oblicua.', 'Es una recta inclinada. Sale al dividir los polinomios.'],
        ['Una exponencial de base mayor que 1 termina ganándole a cualquier potencia.', `${m(f(`${x}<sup>5</sup>`, `2<sup>${x}</sup>`))} tiende a 0.`]
      ],
      fig: () => ejes({ ex: [0, 40, 10], ey: [0, 4, 1], alto: 160, curvas: [[u => (3 * u + 2) / (u + 5)]], rectas: [[0, 3, 40, 3, 'eje']], nx: 'x', rot: 'La curva de (3x + 2)/(x + 5) sube hacia la recta punteada y = 3' }),
      ejemplo: {
        t: `Asíntota oblicua de ${f(`${x2} + 4${x} + 1`, `${x} + 2`)}`,
        pasos: [
          ['grado 2 sobre grado 1', 'Uno más arriba: hay asíntota oblicua.'],
          [`(${x} + 2)(${x} + 2) = ${x2} + 4${x} + 4`, 'Dividimos los polinomios. El cociente es x + 2.'],
          [`resto −3`, `Porque ${m('1 − 4 = −3')}.`],
          [`${x} + 2 − ${f(3, `${x} + 2`)}`, 'La función es la recta menos algo que tiende a 0.'],
          [`<i>y</i> = ${x} + 2`, 'La asíntota.']
        ]
      },
      cuidado: `Una asíntota horizontal habla de lo que pasa lejos. Cerca del cero la curva la puede cruzar.`,
      videos: [['asintota-oblicua', 'Una recta escondida']],
      ej: [
        {
          tipo: 'num', ini: [9, 4, 2], rnd: () => [azar(1, 9), azar(1, 9), azar(2, 6)],
          make: (a, b, c) => ({
            q: `¿A qué tiende ${m(f(`${a === 1 ? '' : a}${x} − ${b}`, `${c}${x} + 1`))} cuando ${x} crece sin tope?`, r: F(a, c),
            pistas: [`Dividí arriba y abajo por ${x}.`, 'Los grados son iguales: mirá los coeficientes principales.'],
            err: [[F(-b, 1), 'Ese es el valor en 0. Se pregunta qué pasa lejos.'], [F(c, a), 'Diste vuelta la fracción.']].filter(z => z[0].a * c !== a * z[0].b),
            por: `Tiende a ${m(fr(a, c))}${mcd(a, c) > 1 ? `, que es ${m(simple(a, c))}` : ''}. Esa es la altura de la asíntota horizontal.`
          })
        },
        {
          tipo: 'num', ini: [2, 5], rnd: () => { let a, c; do { a = azar(2, 9); c = azar(-8, 8); } while (!c); return [a, c]; },
          make: (a, c) => ({
            q: `Encontrá las asíntotas vertical y horizontal de ${m(f(`${a}${x} + 1`, `${x}${mas(-c)}`))}.`, r: [c, a], rot: [x, '<i>y</i>'],
            pistas: ['Vertical: ¿dónde se anula el denominador?', `Horizontal: ¿a qué tiende cuando ${x} crece?`],
            err: [[[a, c], 'Están al revés.'], [[-c, a], 'Revisá el signo: el denominador tiene que dar 0.']].filter(z => z[0][0] !== c),
            por: `El denominador se anula en ${n(c)} y el numerador no. Lejos, tiende a ${m(fr(a, 1))}, o sea, ${a}.`
          })
        },
        {
          tipo: 'op', ini: [1], rnd: () => [azar(0, 2)],
          make: t => { const E = [f(`${x} + 8`, `${x2} + 1`), f(`${x2} + 8`, `${x} + 1`), f(`${x2} + 8`, `${x2} + 1`)][t], M = [`El grado mayor está abajo: tiende a 0. La asíntota es ${m('<i>y</i> = 0')}.`, 'Arriba el grado es uno más: al dividir queda una recta y un resto que tiende a 0.', `Los grados son iguales: tiende a 1. La asíntota es ${m('<i>y</i> = 1')}.`], O = [`Horizontal, ${m('<i>y</i> = 0')}`, 'Oblicua', `Horizontal, ${m('<i>y</i> = 1')}`]; return {
            q: `¿Qué asíntota tiene ${m(E)} hacia la derecha?`, ok: t, ops: O,
            pistas: ['Compará los grados.', 'Dividí por la mayor potencia del denominador y mirá qué queda.'],
            err: [0, 1, 2].filter(i => i !== t).map(i => [i, M[t]]), por: M[t]
          }; }
        },
        {
          tipo: 'num', ini: [12, 30], rnd: () => { const t = azar(15, 40); return [azar(3, t - 5), t]; },
          make: (g, t) => ({
            q: `Alguien acertó ${g} de ${t} tiros y desde ahí acierta todos. ¿Cuántos más tiene que acertar para que su promedio llegue al 80 %?`, r: Math.max(0, Math.ceil((.8 * t - g) / .2 - 1e-9)),
            pistas: [`Con ${x} aciertos más, el promedio es ${m(f(`${g} + ${x}`, `${t} + ${x}`))}.`, `Resolvé ${m(`${g} + ${x} = 0,8(${t} + ${x})`)}. Si no da entero, pensá para qué lado redondear.`],
            err: [[Math.ceil(.8 * t - g), 'Los tiros nuevos también cuentan en el total.']].filter(z => z[0] !== Math.max(0, Math.ceil((.8 * t - g) / .2 - 1e-9))),
            por: `${m(`0,2${x} = ${n(red(.8 * t - g, 1))}`)}, así que ${m(`${x} = ${n(red((.8 * t - g) / .2, 1))}`)}. Hacen falta ${Math.max(0, Math.ceil((.8 * t - g) / .2 - 1e-9))}. El promedio puede acercarse al 100 %, pero no llegar.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué la curva de ${m(`${x} + ${f(5, x)}`)} se pega a la recta ${m(`<i>y</i> = ${x}`)} lejos del cero?`,
          modelo: 'La diferencia entre la curva y la recta es 5/x. Cuando x crece o decrece sin tope, 5/x tiende a 0. La distancia vertical entre las dos se hace tan chica como se quiera.',
          mirar: ['Calcula la diferencia entre la curva y la recta.', 'Dice que esa diferencia tiende a 0.']
        }
      ]
    },
    {
      id: 'continua', t: 'Funciones continuas', sec: 'Sección 5', pag: '82 a 84', antes: ['laterales'],
      meta: 'Decidir si una función es continua y usarlo para asegurar que una ecuación tiene solución.',
      esencial: [
        ['Una función es continua en un punto si existe ahí, tiene límite y los dos números coinciden.', ''],
        ['Puede fallar de varias maneras.', 'Hueco, salto, asíntota o punto suelto.'],
        ['Los polinomios son continuos siempre. Las racionales, raíces, exponenciales, logaritmos y trigonométricas, donde existen.', ''],
        ['Una función continua en un intervalo no saltea valores.', 'Entre dos salidas, toma todas las intermedias.'],
        ['Teorema de Bolzano: si es continua en un intervalo y cambia de signo en los extremos, vale 0 en algún punto del medio.', 'Asegura que hay una raíz, pero no dice dónde.']
      ],
      fig: () => ejes({ ex: [0, 5, 1], ey: [-3, 4, 1], alto: 180, curvas: [[u => u * u * u / 10 - 2 + u * .2, 'gr', .5, 3.6]], puntos: [[.5, -1.8875, 'negativa', 8, 18], [3.6, 3.3856, 'positiva', -9, 0], [2.47, 0, 'acá vale 0', -9, -8]], nx: 'x', rot: 'Una curva continua que empieza negativa, termina positiva y corta el eje en un punto' }),
      ejemplo: {
        t: `¿Tiene solución ${pot(x, 3)} + ${x} = 5?`,
        pasos: [
          [`f(${x}) = ${pot(x, 3)} + ${x} − 5`, 'Pasamos todo a un miembro: buscamos dónde vale 0.'],
          ['es un polinomio', 'Es continua en todos los reales.'],
          ['f(1) = −3 y f(2) = 5', 'Signos distintos: hay una raíz entre 1 y 2.'],
          ['f(1,5) = −0,125', 'Sigue negativa: la raíz está entre 1,5 y 2.'],
          ['f(1,6) = 0,696', 'Está entre 1,5 y 1,6.']
        ]
      },
      cuidado: `Hace falta que sea continua en todo el intervalo. ${m(f(1, x))} vale −1 en −1 y 1 en 1, y nunca vale 0: en el medio tiene una asíntota.`,
      videos: [['sin-saltear-valores', 'Un instante de tu pasado']],
      ej: [
        {
          tipo: 'num', ini: [3, 4, 1], rnd: () => [azar(1, 5), azar(2, 5), azar(1, 9)],
          make: (a, c, b) => ({
            q: `${sist('f(x)', [[`${x2} + <i>k</i>`, `${x} < ${a}`], [`${c}${x} + ${b}`, `${x} ≥ ${a}`]])}¿Para qué valor de <i>k</i> es continua en ${a}?`, r: c * a + b - a * a,
            pistas: [`Las dos reglas tienen que dar lo mismo en ${a}.`, `${m(`${a * a} + <i>k</i> = ${c * a + b}`)}.`],
            err: [[c * a + b, `Ahora hay que restar lo que ya aporta ${m(x2)}.`]],
            por: `La segunda da ${c * a + b}. ${m(`<i>k</i> = ${c * a + b} − ${a * a} = ${n(c * a + b - a * a)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0, 3], rnd: () => [azar(0, 2), azar(1, 9)],
          make: (t, a) => { const E = [f(`${x2} − ${a * a}`, `${x} − ${a}`), f(1, `${x} − ${a}`), `[${x}]`][t], M = [`Se simplifica: hay límite, ${2 * a}, pero la función no existe ahí.`, 'El factor queda abajo: crece y decrece sin tope.', `La parte entera pasa de ${a - 1} a ${a}: los límites laterales son distintos.`]; return {
            q: `¿Por qué ${m(E)} no es continua en ${a}?`, ok: t, ops: ['Tiene un hueco', 'Tiene una asíntota', 'Tiene un salto'],
            pistas: ['Mirá qué pasa a cada lado.', '¿Tiene límite? ¿Existe en ese punto?'],
            err: [0, 1, 2].filter(i => i !== t).map(i => [i, M[t]]), por: M[t]
          }; }
        },
        {
          tipo: 'num', ini: [20], rnd: () => { let c; do c = azar(4, 120); while (Number.isInteger(Math.cbrt(c)) || [2, 10, 30, 68, 130].includes(c)); return [c]; },
          make: c => { let k = 0; while (k ** 3 + k < c) k++; return {
            q: `La ecuación ${m(`${pot(x, 3)} + ${x} = ${c}`)} tiene una solución. ¿Entre qué enteros seguidos está?`, r: [k - 1, k], rot: ['Menor', 'Mayor'],
            pistas: [`Calculá ${m(`${pot(x, 3)} + ${x}`)} en 1, 2, 3…`, `Buscá dónde pasa de menos de ${c} a más de ${c}.`],
            err: [],
            por: `En ${k - 1} da ${(k - 1) ** 3 + k - 1} y en ${k}, ${k ** 3 + k}. Es continua: en el medio vale ${c}.`
          }; }
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: t => { const S = ['la temperatura de un horno, de 20 °C a 180 °C', 'la cantidad de pasajeros de un colectivo, de 5 a 31', 'la altura de una planta, de 8 cm a 40 cm'][t], ok = t === 1 ? 1 : 0; return {
            q: `Se midió ${S}. ¿Se puede asegurar que en algún momento tomó cualquier valor intermedio?`, ok, ops: ['Sí', 'No'],
            pistas: ['¿Cambia sin saltos?', '¿Puede pasar de un valor a otro sin tomar los del medio?'],
            err: [[1 - ok, ok ? 'Pueden subir varios pasajeros juntos: salta de un número a otro.' : 'Cambia de a poco, sin saltos: no saltea valores.']],
            por: ok ? 'Salta de entero en entero, y hasta de a varios. No es continua.' : 'Es continua: no saltea valores.'
          }; }
        },
        {
          tipo: 'txt', q: `Mostrá, sin resolverla, que ${m(`2<sup>${x}</sup> = 7 − ${x}`)} tiene una solución entre 2 y 3.`,
          modelo: 'Miro f(x) = 2 elevado a x, más x, menos 7. Es continua, porque es suma de continuas. f(2) = 4 + 2 − 7 = −1 y f(3) = 8 + 3 − 7 = 4. Cambia de signo, así que vale 0 en algún punto entre 2 y 3.',
          mirar: ['Pasa todo a un miembro.', 'Dice que es continua.', 'Muestra los signos distintos.']
        }
      ]
    },
    {
      id: 'seno', t: 'Límite del seno sobre el arco', sec: 'Sección 4', pag: '80 a 82', antes: ['lejos'],
      meta: `Usar que el seno de un ángulo chico y el ángulo se parecen.`,
      esencial: [
        [`Con ${x} en radianes, ${m(f(`${sen}${x}`, x))} tiende a 1 cuando ${x} tiende a 0.`, `Al reemplazar queda 0 sobre 0, y no hay nada para factorizar.`],
        ['Se prueba por encierro: el cociente queda entre el coseno y 1.', `Cuando ${x} tiende a 0, el coseno tiende a 1, y lo que está en el medio también.`],
        ['Si adentro hay un múltiplo, multiplicá y dividí para que abajo quede lo mismo.', `${m(`${f(`${sen}(4${x})`, x)} = 4 · ${f(`${sen}(4${x})`, `4${x}`)}`)}, que tiende a 4.`],
        ['Para ángulos chicos, el seno es casi el ángulo.', `${m(`${sen}0,05 ≈ 0,04998`)}.`]
      ],
      fig: () => ejes({ ex: [-1.5, 1.5, .5], ey: [0, 1.2, .4], alto: 150, curvas: [[u => Math.abs(u) < 1e-9 ? 1 : Math.sin(u) / u], [Math.cos, 'eje'], [() => 1, 'eje']], puntos: [[0, 1, '', 9, -8, 1]], textos: [[1.42, .25, 'cos x', 'der'], [1.45, .84, 'sen x / x', 'f der']], rot: 'El cociente seno de x sobre x queda entre el coseno, abajo, y la recta 1, arriba. En 0 hay un hueco' }),
      ejemplo: {
        t: `Límite de ${f(`${sen}(6${x})`, `2${x}`)} cuando ${x} tiende a 0`,
        pasos: [
          ['0 sobre 0', 'Hay que transformar.'],
          [`${f(6, 2)} · ${f(`${sen}(6${x})`, `6${x}`)}`, `Armamos ${m(`6${x}`)} abajo, igual que adentro del seno.`],
          ['3 · 1 = 3', 'El segundo factor tiende a 1.'],
          ['en 0,01 da 2,998', 'Control con la calculadora en radianes.']
        ]
      },
      cuidado: 'Solo vale en radianes. Con la calculadora en grados, el cociente se acerca a 0,01745, no a 1.',
      videos: [['seno-sobre-x', 'Un cociente sin escapatoria']],
      ej: [
        {
          tipo: 'num', ini: [7], rnd: () => [azar(4, 15)],
          make: a => ({
            q: `¿A qué tiende ${m(f(`${sen}(${a}${x})`, `${a}${x}`))} cuando ${x} tiende a 0?`, r: 1,
            pistas: ['Adentro del seno y abajo hay lo mismo.', 'Es el seno de algo chico dividido por ese algo.'],
            err: [[a, `Eso pasa si abajo queda solo ${x}.`], [0, 'Queda 0 sobre 0, que no es 0.']],
            por: `Si llamamos ${m('u')} a ${m(`${a}${x}`)}, queda ${m(f(`${sen}u`, 'u'))}, que tiende a 1.`
          })
        },
        {
          tipo: 'num', ini: [5, 2], rnd: () => { let a, b; do { a = azar(2, 9); b = azar(2, 9); } while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: `¿A qué tiende ${m(f(`${sen}(${a}${x})`, `${b}${x}`))} cuando ${x} tiende a 0?`, r: F(a, b),
            pistas: [`Hace falta ${m(`${a}${x}`)} abajo.`, m(`${fr(a, b)} · ${f(`${sen}(${a}${x})`, `${a}${x}`)}`)],
            err: [[F(1, 1), `Eso pasa si abajo también hay ${m(`${a}${x}`)}.`], [F(b, a), 'Diste vuelta la fracción.']],
            por: `Es ${m(fr(a, b))} por algo que tiende a 1.`
          })
        },
        {
          tipo: 'op', ini: [3], rnd: () => [azar(2, 9)],
          make: k => ({
            q: `Sin calculadora: ¿cuál es la mejor aproximación de ${m(`${sen}0,0${k}`)}, en radianes?`, ok: 0, ops: [`0,0${k}`, '1', '0'],
            pistas: ['El ángulo es muy chico.', 'El seno es la altura; el ángulo, el arco. ¿Se parecen?'],
            err: [[1, 'El que se acerca a 1 es el cociente, no el seno.'], [2, `Es chico, pero no 0: se parece mucho a 0,0${k}.`]],
            por: 'Para ángulos chicos, la altura y el arco casi coinciden.'
          })
        },
        {
          tipo: 'txt', q: `¿Qué quiere decir que ${m(f(`${sen}${x}`, x))} queda "encerrado"? ¿Por qué eso alcanza para saber el límite?`,
          modelo: 'Para x cerca de 0, el cociente es mayor que cos x y menor que 1. Cuando x tiende a 0, cos x tiende a 1. El cociente está entre algo que se acerca a 1 y 1: no le queda otro lugar adonde ir.',
          mirar: ['Nombra las dos funciones que lo encierran.', 'Dice que las dos tienden a 1.']
        }
      ]
    }
  ],

  diag: [
    { t: 'hueco', q: `¿Cuál es el límite de ${m(f(`${x2} − 1`, `${x} − 1`))} cuando ${x} tiende a 1?`, ok: 1, ops: ['0', '2', 'No tiene, porque en 1 no existe'], err: { 0: '0 sobre 0 no es 0. Hay que simplificar antes.', 2: 'El límite mira alrededor de 1, no en 1.' } },
    { t: 'hueco', q: 'Al reemplazar quedó 0 sobre 0. ¿Qué quiere decir?', ok: 2, ops: ['Que el límite es 0', 'Que no hay límite', 'Que hay que transformar la expresión'], err: { 0: 'Puede dar cualquier número.', 1: 'Puede haber: todavía no se sabe.' } },
    { t: 'laterales', q: 'Por la izquierda de 4 una función tiende a 6 y por la derecha, a 9. ¿Cuál es su límite en 4?', ok: 0, ops: ['No tiene', '7,5', 'Depende de cuánto vale en 4'], err: { 1: 'No se promedian. Si los lados no coinciden, no hay límite.', 2: 'El valor en 4 no influye en el límite.' } },
    { t: 'laterales', q: `¿Dónde tiene una asíntota vertical ${m(f(`${x} − 2`, `(${x} − 2)(${x} − 5)`))}?`, ok: 1, ops: ['En 2 y en 5', 'Solo en 5', 'Solo en 2'], err: { 0: 'En 2 el factor se simplifica: hay un hueco.', 2: 'En 2 el factor se simplifica. El que queda abajo se anula en 5.' } },
    { t: 'lejos', q: `¿Cuál es la asíntota horizontal de ${m(f(`6${x} + 1`, `2${x} − 7`))}?`, ok: 2, ops: [m('<i>y</i> = 3,5'), m(`<i>y</i> = −${f(1, 7)}`), m('<i>y</i> = 3')], err: { 0: '3,5 es donde se anula el denominador: es la vertical.', 1: 'Ese es el valor en 0. Hay que mirar lejos.' } },
    { t: 'lejos', q: `¿Qué pasa con ${m(f(`${x2} + 1`, `${x} + 3`))} cuando ${x} crece sin tope?`, ok: 0, ops: ['Crece y se pega a una recta inclinada', 'Tiende a 1', 'Tiende a 0'], err: { 1: 'Eso sería con grados iguales. Arriba el grado es uno más.', 2: 'Eso sería con el grado mayor abajo.' } },
    { t: 'continua', q: '¿Cuándo una función es continua en un punto?', ok: 1, ops: ['Cuando existe en ese punto', 'Cuando existe, tiene límite y coinciden', 'Cuando tiene límite'], err: { 0: 'Puede existir y tener un salto.', 2: 'Puede tener límite y no existir ahí: es un hueco.' } },
    { t: 'continua', q: `${m('f')} es continua, ${m('f(2) = −4')} y ${m('f(5) = 1')}. ¿Qué se puede asegurar?`, ok: 2, ops: ['Que siempre crece', 'Que vale 0 en 3,5', 'Que vale 0 en algún punto entre 2 y 5'], err: { 0: 'Puede subir y bajar varias veces.', 1: 'El teorema dice que hay un punto, no cuál.' } },
    { t: 'seno', q: `¿A qué tiende ${m(f(`${sen}${x}`, x))} cuando ${x} tiende a 0, en radianes?`, ok: 0, ops: ['A 1', 'A 0', 'No tiene límite'], err: { 1: 'Arriba y abajo tienden a 0, pero el cociente no.', 2: 'Tiene: queda encerrado entre el coseno y 1.' } },
    { t: 'seno', q: `¿A qué tiende ${m(f(`${sen}(8${x})`, x))} cuando ${x} tiende a 0?`, ok: 1, ops: ['A 1', 'A 8', m(`A ${f(1, 8)}`)], err: { 0: `Eso pasa si abajo hay ${m(`8${x}`)}.`, 2: 'Es al revés: cerca de 0, el seno de 8x es casi 8x.' } }
  ],

  examen: [
    {
      temas: ['hueco'], q: ['Calculá cada límite.', [`${m(f(`${x2} − 7${x}`, `${x} − 7`))} cuando ${x} tiende a 7`, `${m(f(`${x2} + ${x} − 6`, `${x} − 2`))} cuando ${x} tiende a 2`, `${m(f(`${x} + 8`, `${x} − 1`))} cuando ${x} tiende a 4`]],
      res: [`<b>a)</b> Factor común ${x}: queda ${x}. El límite es 7.`, `<b>b)</b> ${m(`(${x} − 2)(${x} + 3)`)}: queda ${m(`${x} + 3`)}. El límite es 5.`, `<b>c)</b> El denominador no da 0: ${m(`${fr(12, 3)} = 4`)}.`],
      si: 'Simplifica cuando queda 0 sobre 0 y reemplaza directo cuando no.', no: 'Contestar 0 en a y en b.'
    },
    {
      temas: ['laterales', 'continua'], q: [sist('f(x)', [[`${x} + 6`, `${x} < 2`], [`${pot(x, 3)}`, `${x} ≥ 2`]]), ['Calculá los límites laterales en 2.', '¿Es continua en 2?', `Cambiá el 6 por otro número. ¿Qué pasa?`]],
      res: [`<b>a)</b> Izquierda: ${m('2 + 6 = 8')}. Derecha: ${m(`${pot(2, 3)} = 8`)}.`, '<b>b)</b> Sí: los dos lados dan 8 y también vale 8.', '<b>c)</b> Con otro número, el límite por la izquierda cambia y aparece un salto. Con 5, por ejemplo, daría 7 y 8.'],
      si: 'Compara los dos lados y el valor.', no: 'Decir que no es continua porque tiene dos reglas.'
    },
    {
      temas: ['laterales', 'lejos'], q: [`Estudiá ${m(f(`5${x} − 10`, `${x2} − 2${x}`))}.`, ['¿En qué entradas no existe?', '¿Dónde hay un hueco y dónde una asíntota vertical?', '¿Tiene asíntota horizontal?']],
      res: [`<b>a)</b> ${m(`${x}(${x} − 2) = 0`)}: en 0 y en 2.`, `<b>b)</b> ${m(`${f(`5(${x} − 2)`, `${x}(${x} − 2)`)}`)} es ${m(f(5, x))} si ${m(`${x} ≠ 2`)}. En 2 hay un hueco, a la altura 2,5. En 0, una asíntota.`, `<b>c)</b> Sí, ${m('<i>y</i> = 0')}: el grado mayor está abajo.`],
      si: 'Simplifica antes de decidir.', no: 'Poner asíntota en 0 y en 2.'
    },
    {
      temas: ['lejos'], q: [`Un club tiene ${x} socios. El gasto por socio es ${m(f(`600${x} + 9.000`, x))} pesos.`, ['¿A qué se acerca cuando los socios son muchísimos? ¿Qué significa?', '¿Con cuántos socios el gasto es de $650?']],
      res: [`<b>a)</b> A 600: ${m(`600 + ${f('9.000', x)}`)}, y la segunda parte tiende a 0. Los 9.000 fijos se reparten entre cada vez más.`, `<b>b)</b> ${m(`${f('9.000', x)} = 50`)}, así que son 180.`],
      si: 'Separa la parte fija y explica qué pasa con ella.', no: 'Decir que tiende a infinito porque hay más socios.'
    },
    {
      temas: ['continua'], q: [`Probá que ${m(`${pot(x, 3)} = 4${x} + 1`)} tiene una solución entre 2 y 3, y encerrala entre dos décimos.`],
      res: [`${m(`f(${x}) = ${pot(x, 3)} − 4${x} − 1`)} es continua. ${m('f(2) = −1')} y ${m('f(3) = 14')}: cambia de signo, así que vale 0 entre 2 y 3.`, `${m('f(2,1) ≈ −0,14')} y ${m('f(2,2) ≈ 0,85')}. Está entre 2,1 y 2,2.`],
      si: 'Nombra la continuidad y muestra el cambio de signo.', no: 'Dar un valor aproximado sin decir por qué hay solución.'
    },
    {
      temas: ['seno'], q: [`Cuando ${x} tiende a 0, calculá los límites de:`, [m(f(`${sen}(9${x})`, `3${x}`)), m(f(`${x}`, `${sen}${x}`)), m(f(`${sen}${x}`, x2))]],
      res: [`<b>a)</b> ${m(`3 · ${f(`${sen}(9${x})`, `9${x}`)}`)}: tiende a 3.`, '<b>b)</b> Es el inverso de algo que tiende a 1: tiende a 1.', `<b>c)</b> ${m(`${f(`${sen}${x}`, x)} · ${f(1, x)}`)}: el primer factor tiende a 1 y el segundo crece o decrece sin tope. No tiene límite.`],
      si: 'Arma el cociente conocido y mira qué queda.', no: 'Decir que todos dan 1.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[5].resumen = {
  hueco: [
    ['Qué mira el límite', 'A qué número se acercan las salidas cuando la entrada se acerca a un punto, por los dos lados.', '{[x^2 − 4/x − 2]} no existe en 2, pero cerca de 2 se acerca a 4.', '', 'No importa cuánto vale en el punto, ni si existe.'],
    ['Cuando da 0 sobre 0', 'No contestes todavía. Factorizá, simplificá y después reemplazá.', '{x^2 − 4 = (x − 2)(x + 2)}<br>Queda {x + 2}: en 2 da 4.', '', 'En el gráfico queda un hueco.']
  ],
  laterales: [
    ['Dos lados', 'Mirá por separado las entradas menores y las mayores. Si se acercan al mismo número, hay límite.', 'Por la izquierda, 2; por la derecha, 4: no hay límite. Hay un salto.', '', ''],
    ['¿Hueco o asíntota?', 'Simplificá. Si el factor que da 0 desaparece de abajo, hay un hueco. Si queda abajo, una asíntota vertical.', '{[x + 3/(x − 3)(x + 3)] = [1/x − 3]}<br>En {−3}, hueco. En 3, asíntota.', '', '']
  ],
  lejos: [
    ['Asíntota horizontal', 'Es la altura a la que se acerca la curva cuando {x} se hace muy grande. Compará los grados.', '{[3x + 2/x + 5]} se acerca a 3.', 'Grados iguales: cociente de los coeficientes principales.<br>Mayor abajo: 0.', ''],
    ['Asíntota oblicua', 'Si arriba el grado es uno más, dividí los polinomios. El cociente es la recta.', '{[x^2 + 4x + 1/x + 2] = x + 2 − [3/x + 2]}<br>La recta es {y = x + 2}.', '', 'Lo que sobra tiende a 0.']
  ],
  continua: [
    ['Sin cortes', 'Una función es continua si en cada punto existe, tiene límite y los dos coinciden.', 'Los polinomios lo son siempre. {[1/x]} no lo es en 0.', '', 'Falla con un hueco, un salto, una asíntota o un punto suelto.'],
    ['No saltea valores', 'Si es continua y pasa de negativa a positiva, en algún punto del medio vale 0.', '{f(1) = −3} y {f(2) = 5}: hay una raíz entre 1 y 2.', 'Si {f} es continua entre {a} y {b}, y {f(a)} y {f(b)} tienen signos distintos, {f(c) = 0} para algún {c} del medio.', 'Se llama teorema de Bolzano. No dice cuál es el punto.']
  ],
  seno: [
    ['Seno sobre ángulo', 'Para ángulos muy chicos, el seno y el ángulo casi coinciden. Su cociente se acerca a 1.', 'sen 0,1 da 0,0998, y dividido por 0,1 da 0,998.', '{[sen x/x]} tiende a 1 cuando {x} tiende a 0.', 'Solo en radianes.'],
    ['Cuando adentro hay un múltiplo', 'Hacé que abajo quede lo mismo que adentro del seno.', '{[sen (6x)/2x] = 3 · [sen (6x)/6x]}: tiende a 3.', '{[sen (ax)/bx]} tiende a {[a/b]}.', '']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[5].figs = { hueco: 0, laterales: 0, lejos: 0, continua: 1, seno: 0 };
