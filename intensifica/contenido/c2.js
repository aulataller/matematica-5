// Capítulo 2. Composición de funciones y función inversa
CAPS[2] = (() => {
const cadena = (l, rot) => { const w = 340 / l.length; return svg(340, 62, l.map(([t, f], i) => R(i * w + 6, 8, w - 44, 30, i % 2 ? 'b' : 'g') + T(i * w + 6 + (w - 44) / 2, 28, t, 'f') + (f ? L(i * w + w - 36, 23, i * w + w + 3, 23).replace('/>', ` ${PUNTA}/>`) + T(i * w + w - 17, 54, f) : '')).join(''), rot); };
const lin = (a, b) => `${a === 1 ? '' : a === -1 ? '−' : n(a)}${x}${b ? mas(b) : ''}`;
const inv = f => `${f}<sup>−1</sup>`;
return {
  num: 2, titulo: 'Composición de funciones y función inversa', corto: 'composición de funciones y función inversa', neg: true,
  mapa: [['componer'], ['dominio', 'inversa'], ['grafico'], ['log']],
  fuera: 'Quedan fuera la inversa de una función homográfica (sección 2.2, página 23) y el cambio a base 10 de una exponencial (problemas de la sección 4, página 30): si entran, estudialos del libro.',
  previo: 'Este capítulo usa la idea de <a href="#1/partes">función</a> y dominio (capítulo 1).',
  pregunta: 'un descuento y un impuesto, ¿dan lo mismo en cualquier orden?',

  temas: [
    {
      id: 'componer', t: 'Composición de funciones', sec: 'Secciones 1 y 1.1', pag: '18 a 20', antes: [],
      meta: 'Aplicar dos funciones, una después de la otra, y escribir la fórmula de la compuesta.',
      esencial: [
        [`Componer es aplicar una función y, a lo que sale, aplicarle otra.`, `Si primero va ${m('f')} y después ${m('g')}, se escribe ${m(`g(f(${x}))`)}, o ${m(`(g ∘ f)(${x})`)}.`],
        [`La que se aplica primero está más cerca de la ${x}.`, 'Se lee de adentro hacia afuera.'],
        ['Para la fórmula, poné toda la primera expresión en el lugar de la variable de la segunda.', 'Usá paréntesis.'],
        ['El orden importa.', 'Casi siempre, cambiar el orden cambia el resultado. Que coincidan en un número no alcanza.']
      ],
      fig: () => cadena([['4', 'por 3'], ['12', 'más 5'], ['17']], 'El 4 se multiplica por 3 y da 12; al 12 se le suma 5 y da 17'),
      ejemplo: {
        t: `Con f(${x}) = 3${x} y g(${x}) = ${x} + 5, escribir los dos órdenes`,
        pasos: [
          [`g(f(${x})) = g(3${x})`, `Primero ${m('f')}: sale ${m(`3${x}`)}.`],
          [`g(3${x}) = 3${x} + 5`, `${m('g')} suma 5 a lo que recibe.`],
          [`f(g(${x})) = f(${x} + 5)`, `Ahora primero ${m('g')}: sale ${m(`${x} + 5`)}.`],
          [`3(${x} + 5) = 3${x} + 15`, `${m('f')} multiplica por 3 todo lo que recibe.`]
        ],
        fin: 'Dan rectas distintas: el orden importa.'
      },
      cuidado: `${m(`g(f(${x}))`)} no es el producto ${m(`g(${x}) · f(${x})`)}. No se multiplican las funciones: la salida de una es la entrada de la otra.`,
      videos: [['orden-al-componer', 'Restar antes o después']],
      ej: [
        {
          tipo: 'num', ini: [4, 3, 6], rnd: () => [azar(2, 7), azar(1, 9), azar(-4, 9)],
          make: (a, b, v) => ({
            q: `${m(`f(${x}) = ${a}${x}`)} y ${m(`g(${x}) = ${x} + ${b}`)}. Calculá ${m(`g(f(${n(v)}))`)}.`, r: a * v + b,
            pistas: ['¿Cuál se aplica primero? La que está más cerca del número.', `${m(`f(${n(v)}) = ${n(a * v)}`)}. Ahora aplicale ${m('g')}.`],
            err: [[a * (v + b), `Aplicaste primero ${m('g')}. La de adentro es ${m('f')}.`], [a * v * (v + b), 'Multiplicaste las dos salidas. Hay que usar la salida de una como entrada de la otra.']],
            por: `${m(`f(${n(v)}) = ${n(a * v)}`)} y ${m(`g(${n(a * v)}) = ${n(a * v + b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [2, 3], rnd: () => [azar(2, 6), azar(2, 9)],
          make: (a, b) => ({
            q: `${m(`f(${x}) = ${x} + ${b}`)} y ${m(`g(${x}) = ${a}${x}`)}. ¿Cuál es la fórmula de ${m(`g(f(${x}))`)}?`, ok: 2, ops: [m(`${a}${x} + ${b}`), m(`${a}${pot(x, 2)} + ${a * b}${x}`), m(`${a}${x} + ${a * b}`)],
            pistas: [`Primero se suma ${b}. Después se multiplica todo por ${a}.`, `Es ${m(`${a}(${x} + ${b})`)}.`],
            err: [[0, `Multiplicaste antes de sumar: eso es ${m(`f(g(${x}))`)}. Falta el paréntesis.`], [1, 'Multiplicaste una función por la otra. Componer es encadenarlas.']],
            por: `${m(`${a}(${x} + ${b}) = ${a}${x} + ${a * b}`)}.`
          })
        },
        {
          tipo: 'op', ini: [3], rnd: () => [azar(2, 9)],
          make: b => ({
            q: `¿Qué le hace ${m(`f(${x} − ${b})`)} al gráfico de ${m(`f(${x})`)}?`, ok: 0, ops: [`Lo corre ${b} a la derecha`, `Lo corre ${b} a la izquierda`, `Lo baja ${b}`],
            pistas: [`¿Para qué ${x} lo de adentro vale 0?`, `Para ${m(`${x} = ${b}`)}: ahí pasa lo que antes pasaba en 0.`],
            err: [[1, `Lo de adentro vale 0 recién en ${m(`${x} = ${b}`)}, que está a la derecha.`], [2, `Eso lo hace ${m(`f(${x}) − ${b}`)}: resta después, no antes.`]],
            por: `Lo que pasaba en 0 pasa ahora en ${b}. Todo el gráfico se corre ${b} a la derecha.`
          })
        },
        {
          tipo: 'num', ini: [30, 7, 4], rnd: () => [azar(3, 8) * 10, azar(2, 9), azar(2, 9)],
          make: (v, c, t) => ({
            q: `Una canilla larga ${v} litros por minuto. Cada litro cuesta ${m('$' + c)}. Escribí en tu hoja el costo en función del tiempo. ¿Cuánto cuesta dejarla abierta ${t} minutos?`, r: v * c * t, u: 'pesos',
            pistas: ['Primero, los litros a partir del tiempo. Después, el costo a partir de los litros.', `En ${t} minutos salen ${v * t} litros.`],
            err: [[v * t, 'Esos son los litros. Falta el costo.'], [c * t, 'Ahora hay que pasar los minutos a litros.']],
            por: `La compuesta es ${m(`${c} · ${v}t = ${v * c}t`)}. Con ${t} minutos, ${m(`${v * c} · ${t} = ${n(v * c * t)}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Con "elevar al cuadrado" y "multiplicar por 3", alguien probó con 0, le dio igual en los dos órdenes y dijo que el orden no importa. ¿Qué le contestás?`,
          modelo: 'Un solo caso no alcanza. Con 2, elevar y después multiplicar da 4 · 3 = 12. Multiplicar y después elevar da 6 al cuadrado, que es 36. Con un número que dé distinto ya se sabe que el orden importa.',
          mirar: ['Muestra un número en el que dan distinto.', 'Dice que un caso de igualdad no prueba que pase siempre.']
        }
      ]
    },
    {
      id: 'dominio', t: 'Qué entradas sirven', sec: 'Sección 1.2', pag: '20 y 21', antes: ['componer'],
      meta: 'Encontrar el dominio de una función compuesta.',
      esencial: [
        ['Una entrada sirve si pasa los dos controles.', 'La primera función la tiene que aceptar, y la segunda tiene que aceptar lo que sale de la primera.'],
        ['La raíz cuadrada acepta solo números mayores o iguales que 0.', 'Entonces, lo que va adentro tiene que ser mayor o igual que 0.'],
        ['En un cociente, el denominador no puede ser 0.', 'Se sacan las entradas que lo anulan.']
      ],
      fig: () => cadena([['5', `menos 2`], ['3', 'raíz'], ['sí']], 'El 5 menos 2 da 3, y la raíz lo acepta'),
      ejemplo: {
        t: `Dominio de ${raiz(`${pot(x, 2)} − 4`)}`,
        pasos: [
          [`${pot(x, 2)} − 4`, 'Se calcula primero. Acepta cualquier número.'],
          [`${pot(x, 2)} − 4 ≥ 0`, 'La raíz pide que lo de adentro sea mayor o igual que 0.'],
          [`${x} ≤ −2 o ${x} ≥ 2`, 'La parábola es negativa entre sus ceros, −2 y 2. Afuera, no.'],
          ['Con 3: 9 − 4 = 5', 'Control: 3 sirve. Con 0 daría −4, y no sirve.']
        ]
      },
      cuidado: `En ${m(raiz(`5 − ${x}`))} no hace falta que ${x} sea positivo. Hace falta que ${m(`5 − ${x}`)} no sea negativo: −4 sirve, porque da 9.`,
      videos: [['dos-controles', 'Los dos controles']],
      ej: [
        {
          tipo: 'num', ini: [3, 12], rnd: () => { const a = azar(2, 6); return [a, a * azar(1, 8) * elegir(1, -1)]; },
          make: (a, b) => ({
            q: `¿Cuál es la menor entrada que acepta ${m(raiz(`${a}${x}${mas(-b)}`))}?`, r: b / a,
            pistas: ['Lo de adentro tiene que ser mayor o igual que 0.', `Resolvé ${m(`${a}${x}${mas(-b)} = 0`)}.`],
            err: [[-b / a, 'Revisá el signo: reemplazá y fijate qué queda adentro.'], [b, `Ahora hay que dividir por ${a}.`], [0, `Con 0 queda ${n(-b)} adentro de la raíz.`]].filter(z => z[0] !== b / a),
            por: `${m(`${a}${x} ≥ ${n(b)}`)}, así que ${m(`${x} ≥ ${n(b / a)}`)}. La menor es ${n(b / a)}, que da raíz de 0.`
          })
        },
        {
          tipo: 'op', ini: [4], rnd: () => [azar(3, 9)],
          make: a => ({
            q: `¿Cuál es el dominio de ${m(raiz(`${a * a} − ${pot(x, 2)}`))}?`, ok: 1, ops: [m(`${x} ≤ ${a}`), m(`−${a} ≤ ${x} ≤ ${a}`), m(`${x} ≤ −${a} o ${x} ≥ ${a}`)],
            pistas: [`Probá con 0 y con ${a + 1}.`, `Probá también con −${a + 1}. ¿Queda negativo?`],
            err: [[0, `−${a + 1} también es menor que ${a}, y da un número negativo adentro.`], [2, `Con ${a + 1} queda ${m(`${a * a} − ${(a + 1) ** 2}`)}, que es negativo.`]],
            por: `Lo de adentro es mayor o igual que 0 entre −${a} y ${a}.`
          })
        },
        {
          tipo: 'num', ini: [7, 3], rnd: () => { let a, b; do { a = azar(-9, 9); b = azar(-9, 9); } while (!a || a === b); return [a, b]; },
          make: (a, b) => ({
            q: `${m(`f(${x}) = ${x}${mas(a)}`)} y ${m(`g(${x}) = ${fr(1, x)}`)}. ¿Qué entrada no acepta ${m(`g(f(${x}))`)}?`, r: -a,
            pistas: [`La compuesta es ${m(fr(1, `${x}${mas(a)}`))}.`, '¿Cuándo el denominador vale 0?'],
            err: [[0, `${m('g')} no acepta el 0, pero recibe lo que sale de ${m('f')}, no ${x}.`], [a, 'Revisá el signo: el denominador tiene que dar 0.']],
            por: `El denominador ${m(`${x}${mas(a)}`)} vale 0 en ${n(-a)}. Esa entrada no sirve.`
          })
        },
        {
          tipo: 'txt', q: `Alguien dice que ${m(raiz(`${x} − 10`))} acepta el 4 porque "4 es positivo y la raíz acepta positivos". ¿Dónde está el error?`,
          modelo: 'La raíz no recibe el 4: recibe 4 − 10, que es −6. Eso es negativo y no lo acepta. Hace falta que x − 10 sea mayor o igual que 0, o sea, x mayor o igual que 10.',
          mirar: ['Dice que la raíz recibe la salida de la primera función.', 'Calcula 4 − 10.']
        }
      ]
    },
    {
      id: 'inversa', t: 'Función inversa', sec: 'Sección 2', pag: '21 a 24', antes: ['componer'],
      meta: 'Decidir si una función se puede deshacer y encontrar su inversa.',
      esencial: [
        ['La inversa va de la salida a la entrada.', `Si ${m('f(3) = 11')}, entonces ${m(`${inv('f')}(11) = 3`)}.`],
        ['Se deshace en el orden contrario, con las operaciones contrarias.', 'Lo último que se hizo es lo primero que se deshace.'],
        ['Para tener inversa, cada salida tiene que venir de una sola entrada.', 'Una función así se llama inyectiva. En el gráfico, ninguna recta horizontal la corta dos veces.'],
        ['Si siempre crece, o siempre decrece, tiene inversa.', `${pot(x, 2)} en todos los reales no tiene: el 25 viene de 5 y de −5.`],
        [`En ${m(inv('f'))}, el −1 no es un exponente.`, `No es ${m(fr(1, 'f'))}.`]
      ],
      fig: () => cadena([['5', 'por 4'], ['20', 'menos 3'], ['17']], 'Ida: por 4 y menos 3') + cadena([['17', 'más 3'], ['20', 'entre 4'], ['5']], 'Vuelta: más 3 y dividido 4'),
      ejemplo: {
        t: `Encontrar la inversa de f(${x}) = 4${x} − 3`,
        pasos: [
          [`${'<i>y</i>'} = 4${x} − 3`, 'Llamamos <i>y</i> a la salida.'],
          [`<i>y</i> + 3 = 4${x}`, 'Sumamos 3: deshacemos lo último.'],
          [`${fr('<i>y</i> + 3', 4)} = ${x}`, 'Dividimos por 4.'],
          [`${inv('f')}(${x}) = ${fr(`${x} + 3`, 4)}`, `Llamamos ${x} a la entrada de la nueva función.`],
          ['f(5) = 17', `Control: ${m(`${inv('f')}(17) = ${fr(20, 4)}`)}, que es 5.`]
        ]
      },
      cuidado: `Para deshacer ${m(`4${x} − 3`)} no se divide por 4 primero y se suma 3 después. Eso da ${m(`${fr(17, 4)} + 3`)}, que no es 5.`,
      videos: [['ida-y-vuelta', 'Volver sobre los pasos']],
      ej: [
        {
          tipo: 'num', ini: [5, 4, 7], rnd: () => { let v; do v = azar(-6, 12); while (!v); return [azar(2, 9), azar(1, 15) * elegir(1, -1), v]; },
          make: (a, b, v) => ({
            q: `${m(`f(${x}) = ${lin(a, b)}`)}. Calculá ${m(`${inv('f')}(${n(a * v + b)})`)}.`, r: v,
            pistas: [`¿Qué entrada tiene salida ${n(a * v + b)}?`, `Resolvé ${m(`${lin(a, b)} = ${n(a * v + b)}`)}.`],
            err: [[a * (a * v + b) + b, `Aplicaste ${m('f')} otra vez. Hay que volver.`], [a * v, `Ahora hay que dividir por ${a}.`]].filter(z => z[0] !== v),
            por: `${m(`${a}${x} = ${n(a * v)}`)}, así que ${m(`${x} = ${n(v)}`)}. Control: ${m(`f(${n(v)}) = ${n(a * v + b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [3, 8], rnd: () => [azar(2, 9), azar(1, 12)],
          make: (a, b) => ({
            q: `¿Cuál es la inversa de ${m(`f(${x}) = ${a}${x} + ${b}`)}?`, ok: 0, ops: [m(fr(`${x} − ${b}`, a)), m(`${fr(x, a)} − ${b}`), m(fr(1, `${a}${x} + ${b}`))],
            pistas: [`¿Qué fue lo último que hizo ${m('f')}? Eso se deshace primero.`, `Primero se resta ${b}. Después se divide todo por ${a}.`],
            err: [[1, `Dividiste antes de restar. Lo último que se hizo fue sumar ${b}.`], [2, 'El −1 de la inversa no es un exponente.']],
            por: `Restamos ${b} y dividimos por ${a}. Control: ${m(`f(1) = ${a + b}`)}, y ${m(`${fr(`${a + b} − ${b}`, a)} = 1`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: '¿Cuál de estas funciones tiene inversa en todos los reales?', ok: 1, ops: [m(`${pot(x, 2)} + 1`), m(`7 − 2${x}`), m(`|${x}|`)],
            pistas: ['Buscá dos entradas con la misma salida.', 'Probá con 1 y con −1 en cada una.'],
            err: [[0, 'Con 1 y con −1 da 2: el 2 no sabe a quién volver.'], [2, 'Con 1 y con −1 da 1.']],
            por: `${m(`7 − 2${x}`)} decrece siempre: entradas distintas dan salidas distintas.`
          })
        },
        {
          tipo: 'num', ini: [2500, 400, 9], rnd: () => [azar(15, 40) * 100, azar(3, 9) * 100, azar(4, 25)],
          make: (f, c, k) => ({
            q: `Un flete cobra ${m('$' + n(f))} fijos y ${m('$' + n(c))} por kilómetro. Escribí en tu hoja los kilómetros en función del precio. ¿Cuántos se hicieron si costó ${m('$' + n(f + c * k))}?`, r: k, u: 'km',
            pistas: [`Al precio se le resta primero lo fijo.`, `Queda ${m('$' + n(c * k))}. Dividí por lo que cuesta cada kilómetro.`],
            err: [[c * k, `Eso es lo que se pagó por los kilómetros. Ahora hay que dividir por ${n(c)}.`]],
            por: `${m(`${fr(`${n(f + c * k)} − ${n(f)}`, c)} = ${k}`)}.`
          })
        },
        {
          tipo: 'txt', q: '¿La función que a cada estudiante le asigna su nota final tiene inversa? Explicalo.',
          modelo: 'En general, no. Dos estudiantes pueden tener la misma nota, por ejemplo 8. A partir del 8 no se sabe a quién volver. Tendría inversa solo si no hubiera dos notas iguales.',
          mirar: ['Dice que dos entradas pueden tener la misma salida.', 'Explica por qué eso impide volver.']
        }
      ]
    },
    {
      id: 'grafico', t: 'El gráfico de la inversa', sec: 'Sección 3', pag: '24 a 26', antes: ['inversa'],
      meta: 'Obtener el gráfico de la inversa y elegir una parte del dominio cuando no hay inversa.',
      esencial: [
        [`Si (2; 7) está en el gráfico de ${m('f')}, (7; 2) está en el de ${m(inv('f'))}.`, 'Se cambia el orden de las coordenadas.'],
        [`Los dos gráficos son simétricos respecto de la recta ${m(`<i>y</i> = ${x}`)}.`, 'Es como doblar la hoja por esa recta.'],
        ['El dominio de una es la imagen de la otra.', 'Entradas y salidas cambian de lugar.'],
        ['Si no tiene inversa, se puede elegir una parte del dominio en la que sí.', `${m(pot(x, 2))} con ${m(`${x} ≥ 0`)} tiene inversa: ${m(raiz(x))}.`]
      ],
      fig: () => ejes({ ex: [0, 5, 1], ey: [0, 5, 1], igual: 1, curvas: [[u => u * u, 'gr'], [Math.sqrt, 'gr'], [u => u, 'eje']], puntos: [[2, 4, '(2; 4)', -8, 0], [4, 2, '(4; 2)', 2, 20]], rectas: [[2, 4, 4, 2, 'eje']], nx: 'x', rot: 'Media parábola y raíz cuadrada, simétricas respecto de la recta punteada y = x. El punto (2; 4) y el (4; 2) son pareja' }),
      ejemplo: {
        t: `Restringir f(${x}) = (${x} − 1)<sup>2</sup> + 2 y encontrar la inversa`,
        pasos: [
          [`${x} ≥ 1`, 'El vértice está en 1. Desde ahí, siempre crece: es inyectiva.'],
          [`<i>y</i> − 2 = (${x} − 1)<sup>2</sup>`, 'Restamos 2.'],
          [`${raiz('<i>y</i> − 2')} = ${x} − 1`, `La raíz positiva, porque ${m(`${x} − 1 ≥ 0`)}.`],
          [`${inv('f')}(${x}) = 1 + ${raiz(`${x} − 2`)}`, `Sumamos 1 y cambiamos los nombres. Acepta ${m(`${x} ≥ 2`)}.`],
          ['f(4) = 11', `Control: ${m(`1 + ${raiz(9)} = 4`)}.`]
        ]
      },
      cuidado: `Cambiar el dominio cambia la inversa. Si en ${m(pot(x, 2))} elegís los negativos, la inversa es ${m(`−${raiz(x)}`)}.`,
      videos: [['media-parabola', 'Media parábola alcanza']],
      ej: [
        {
          tipo: 'num', ini: [-3, 8], rnd: () => { let a, b; do { a = azar(-9, 9); b = azar(-9, 9); } while (a === b); return [a, b]; },
          make: (a, b) => ({
            q: `El gráfico de ${m('f')} pasa por ${m(`(${n(a)}; ${n(b)})`)}. ¿Qué punto está seguro en el gráfico de ${m(inv('f'))}?`, r: [b, a], rot: [x, '<i>y</i>'],
            pistas: [`${m('f')} lleva ${n(a)} en ${n(b)}. ¿Qué hace la inversa?`, 'Cambiá el orden de las coordenadas.'],
            err: [[[a, b], `Ese es el punto de ${m('f')}.`], [[-a, -b], 'No se cambian los signos: se cambia el orden.']],
            por: `La inversa lleva ${n(b)} en ${n(a)}: el punto es ${m(`(${n(b)}; ${n(a)})`)}.`
          })
        },
        {
          tipo: 'op', ini: [1, 6, 3, 9], rnd: () => { const a = azar(0, 4), c = azar(-3, 9); return [a, a + azar(2, 6), c, c + azar(3, 8)]; },
          make: (a, b, c, d) => ({
            q: `${m('f')} crece, tiene dominio ${m(`[${a}; ${b}]`)} e imagen ${m(`[${n(c)}; ${n(d)}]`)}. ¿Qué dominio tiene ${m(inv('f'))}?`, ok: 1, ops: [m(`[${a}; ${b}]`) + ' ', m(`[${n(c)}; ${n(d)}]`), 'No se puede saber'],
            pistas: [`¿Qué números recibe la inversa?`, `Recibe las salidas de ${m('f')}.`],
            err: [[0, `Esas son las salidas de ${m(inv('f'))}, no sus entradas.`], [2, `Sus entradas son las salidas de ${m('f')}, y las conocemos.`]],
            por: 'Dominio e imagen se intercambian.'
          })
        },
        {
          tipo: 'num', ini: [3, 10], rnd: () => { const a = azar(2, 5); return [a, (a - 1) * azar(1, 6)]; },
          make: (a, b) => ({
            q: `¿En qué valor de ${x} se cortan ${m(`<i>y</i> = ${a}${x} − ${b}`)} y su inversa?`, r: F(b, a - 1),
            pistas: [`El punto está en la recta ${m(`<i>y</i> = ${x}`)}.`, `Resolvé ${m(`${a}${x} − ${b} = ${x}`)}.`],
            err: [[F(b, a), `Ahí la recta corta al eje ${x}. Hay que buscar el corte con ${m(`<i>y</i> = ${x}`)}.`]],
            por: `${m(`${a === 2 ? '' : a - 1}${x} = ${b}`)}, así que ${m(`${x} = ${simple(b, a - 1)}`)}. En ese punto las dos coordenadas son iguales.`
          })
        },
        {
          tipo: 'op', ini: [4, 1], rnd: () => [azar(2, 8), azar(1, 9)],
          make: (a, b) => ({
            q: `¿Con qué dominio tiene inversa ${m(`f(${x}) = (${x} − ${a})<sup>2</sup> + ${b}`)}?`, ok: 2, ops: ['Todos los reales', m(`${x} ≥ 0`), m(`${x} ≥ ${a}`)],
            pistas: ['¿Dónde está el vértice?', 'Elegí una parte en la que solo crezca.'],
            err: [[0, `${a - 1} y ${a + 1} dan la misma salida.`], [1, `Entre 0 y ${a} decrece y después crece: ${a - 1} y ${a + 1} dan la misma salida.`]],
            por: `El vértice está en ${a}. Desde ahí la función siempre crece.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué los puntos (3; 8) y (8; 3) están a la misma distancia de la recta ${m(`<i>y</i> = ${x}`)}, uno de cada lado?`,
          modelo: 'El punto medio entre los dos es (5,5; 5,5), que está en la recta. La pendiente del segmento es (3 − 8)/(8 − 3) = −1, perpendicular a la recta, que tiene pendiente 1. Entonces la recta es la mediatriz del segmento.',
          mirar: ['Calcula el punto medio y ve que está en la recta.', 'Usa las pendientes para decir que son perpendiculares.']
        }
      ]
    },
    {
      id: 'log', t: 'El logaritmo deshace la potencia', sec: 'Sección 4', pag: '27 a 29', antes: ['grafico'],
      meta: 'Usar el logaritmo como inversa de la exponencial para averiguar el tiempo.',
      esencial: [
        [`El logaritmo de base ${m('a')} es la inversa de ${m(`${A}<sup>${x}</sup>`)}.`, `${m(`${pot(2, 5)} = 32`)} dice lo mismo que ${m('log<sub>2</sub> 32 = 5')}.`],
        ['Contesta: ¿a qué exponente hay que elevar la base?', ''],
        ['Solo acepta números positivos.', `Una potencia de base positiva nunca da 0 ni negativo.`],
        ['Con la calculadora se divide.', `${m(`log<sub>2</sub> 50 = ${fr('log 50', 'log 2')}`)}.`],
        ['Si la cantidad depende del tiempo con una exponencial, el logaritmo da el tiempo a partir de la cantidad.', '']
      ],
      fig: () => ejes({ ex: [-2, 5, 1], ey: [-2, 5, 1], igual: 1, curvas: [[u => 2 ** u], [u => u > 0 ? Math.log2(u) : NaN, 'gr', .01, 5], [u => u, 'eje']], puntos: [[0, 1, '(0; 1)', -8, -4], [1, 0, '(1; 0)', 6, 18], [2, 4, '(2; 4)', -8, 0], [4, 2, '(4; 2)', 0, 20]], nx: 'x', rot: 'La exponencial de base 2 y el logaritmo de base 2, simétricos respecto de la recta punteada y = x' }),
      ejemplo: {
        t: 'Hay 500 bacterias y se duplican cada hora. ¿Cuándo hay 12.000?',
        pasos: [
          [`${n(500)} · 2<sup>t</sup> = 12.000`, 'La cantidad a las t horas.'],
          ['2<sup>t</sup> = 24', 'Dividimos por 500.'],
          ['t = log<sub>2</sub> 24', 'El logaritmo de base 2 deshace la potencia.'],
          [`t = ${fr('log 24', 'log 2')} ≈ 4,6`, 'Con la calculadora. Son unas 4 horas y 35 minutos.'],
          [`${pot(2, 4)} = 16 y ${pot(2, 5)} = 32`, 'Control: 24 está en el medio.']
        ]
      },
      cuidado: `${m(fr('log 24', 'log 2'))} no es ${m('log 12')}. Se divide un logaritmo por otro; no se dividen los números de adentro.`,
      videos: [['tiempo-de-una-sopa', 'La sopa, leída al revés']],
      ej: [
        {
          tipo: 'num', ini: [3, 4], rnd: () => { const a = azar(2, 6); return [a, azar(2, a < 4 ? 5 : 3)]; },
          make: (a, k) => ({
            q: `Calculá sin calculadora ${m(`log<sub>${a}</sub> ${n(a ** k)}`)}.`, r: k,
            pistas: [`¿A qué exponente hay que elevar ${a} para que dé ${n(a ** k)}?`, `Probá: ${m(`${pot(a, 2)} = ${a * a}`)}…`],
            err: [[a ** k / a, `Dividiste por ${a}. Se busca un exponente.`]].filter(z => z[0] !== k),
            por: `${m(`${pot(a, k)} = ${n(a ** k)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [5, 9], rnd: () => [azar(3, 9), azar(11, 30)],
          make: (a, k) => ({
            q: `¿Cuánto es ${m(`log<sub>${a}</sub> (${a}<sup>${k}</sup>)`)}?`, ok: 2, ops: ['' + a * k, '' + a, '' + k],
            pistas: ['No hace falta calcular la potencia.', 'El logaritmo pregunta por el exponente, y está a la vista.'],
            err: [[0, 'No se multiplica: el logaritmo deshace la potencia.'], [1, 'Esa es la base.']],
            por: 'Ir y volver deja el número como estaba.'
          })
        },
        {
          tipo: 'num', ini: [200, 3, 4], rnd: () => { const q = azar(2, 4); return [azar(2, 9) * 100, q, azar(2, 5)]; },
          make: (c, q, t) => ({
            q: `Una noticia tiene ${c} lecturas y cada hora se multiplican por ${q}. ¿Al cabo de cuántas horas llega a ${n(c * q ** t)}?`, r: t, u: 'horas',
            pistas: [`${m(`${c} · ${q}<sup>t</sup> = ${n(c * q ** t)}`)}. Dividí por ${c}.`, `Queda ${m(`${q}<sup>t</sup> = ${n(q ** t)}`)}.`],
            err: [[q ** t, `Esas son las veces que creció. Falta el exponente.`], [q ** t / q, `No crece siempre lo mismo: se multiplica por ${q} cada hora.`]].filter(z => z[0] !== t),
            por: `${m(`${q}<sup>t</sup> = ${n(q ** t)}`)}, y ${m(`${pot(q, t)} = ${n(q ** t)}`)}. Son ${t} horas.`
          })
        },
        {
          tipo: 'num', ini: [2, 90], rnd: () => { const a = azar(2, 5); let b; do b = azar(7, 200); while (Math.abs(Math.log(b) / Math.log(a) % 1) < .06); return [a, b]; },
          make: (a, b) => ({
            q: `Calculá ${m(`log<sub>${a}</sub> ${b}`)} con la calculadora. Redondeá a un decimal.`, r: red(Math.log(b) / Math.log(a), 1),
            pistas: ['Se divide el logaritmo del número por el logaritmo de la base.', `${m(fr(`log ${b}`, `log ${a}`))}.`],
            err: [[red(Math.log10(b / a), 1), `Calculaste el logaritmo de ${m(fr(b, a))}. Hay que dividir los dos logaritmos.`], [red(Math.log10(b), 1), 'Ese es el logaritmo de base 10.'], [red(Math.log(a) / Math.log(b), 1), 'Diste vuelta la división.']],
            por: `${m(`${fr(`log ${b}`, `log ${a}`)} ≈ ${n(red(Math.log(b) / Math.log(a), 1))}`)}.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué ${m('log<sub>3</sub> (−9)')} no existe?`,
          modelo: 'Habría que encontrar un exponente para que 3 elevado a él dé −9. Las potencias de 3 son siempre positivas, también con exponentes negativos: 3 a la −2 es 1/9. Nunca dan −9.',
          mirar: ['Traduce el logaritmo a una pregunta sobre un exponente.', 'Dice que una potencia de 3 es siempre positiva.']
        }
      ]
    }
  ],

  diag: [
    { t: 'componer', q: `${m(`f(${x}) = ${x} + 4`)} y ${m(`g(${x}) = 3${x}`)}. ¿Cuánto es ${m('g(f(2))')}?`, ok: 0, ops: ['18', '10', '36'], err: { 1: 'Aplicaste primero <span class="m">g</span>. Primero va la de adentro.', 2: 'Multiplicaste las dos salidas.' } },
    { t: 'componer', q: `${m(`f(${x}) = ${pot(x, 2)}`)} y ${m(`g(${x}) = ${x} − 1`)}. ¿Cuál es ${m(`f(g(${x}))`)}?`, ok: 1, ops: [m(`${pot(x, 2)} − 1`), m(`(${x} − 1)<sup>2</sup>`), m(`${pot(x, 2)}(${x} − 1)`)], err: { 0: 'Ahí se eleva primero y se resta después: es el otro orden.', 2: 'Eso es multiplicarlas, no componerlas.' } },
    { t: 'dominio', q: `¿Qué entradas acepta ${m(raiz(`${x} − 7`))}?`, ok: 2, ops: [m(`${x} ≥ 0`), m(`${x} ≤ 7`), m(`${x} ≥ 7`)], err: { 0: 'Con 1 queda −6 adentro de la raíz.', 1: 'Con 0 queda −7 adentro de la raíz.' } },
    { t: 'dominio', q: `¿Qué entrada no acepta ${m(fr(1, `2${x} − 6`))}?`, ok: 0, ops: ['3', '0', '6'], err: { 1: 'Con 0 el denominador es −6: se puede dividir.', 2: 'Con 6 el denominador es 6. Buscá cuándo vale 0.' } },
    { t: 'inversa', q: `${m('f')} multiplica por 5 y después suma 2. ¿Cómo se deshace?`, ok: 1, ops: ['Divide por 5 y resta 2', 'Resta 2 y divide por 5', 'Suma 2 y multiplica por 5'], err: { 0: 'Se empieza por lo último que se hizo, que fue sumar 2.', 2: 'Hay que usar las operaciones contrarias.' } },
    { t: 'inversa', q: '¿Cuándo una función tiene inversa?', ok: 2, ops: ['Siempre', 'Cuando no vale 0', 'Cuando entradas distintas dan salidas distintas'], err: { 0: `${m(pot(x, 2))} no tiene: el 9 viene de 3 y de −3.`, 1: 'La inversa no es dividir 1 por la función.' } },
    { t: 'grafico', q: `(1; 6) está en el gráfico de ${m('f')}. ¿Qué punto está en el de su inversa?`, ok: 0, ops: ['(6; 1)', '(−1; −6)', `(1; ${fr(1, 6)})`], err: { 1: 'No se cambian los signos: se cambia el orden.', 2: 'La inversa no es dividir 1 por la función.' } },
    { t: 'grafico', q: `¿Cuál es la inversa de ${m(pot(x, 2))} si solo se aceptan ${m(`${x} ≥ 0`)}?`, ok: 1, ops: ['No tiene', m(raiz(x)), m(fr(1, pot(x, 2)))], err: { 0: 'En todos los reales no tiene, pero en esa parte siempre crece.', 2: 'Eso es dividir 1 por la función.' } },
    { t: 'log', q: `¿Qué quiere decir ${m('log<sub>2</sub> 16 = 4')}?`, ok: 2, ops: ['Que 16 dividido 4 es 4', 'Que 2 por 8 es 16', `Que ${m('2<sup>4</sup> = 16')}`], err: { 0: 'El logaritmo es un exponente, no un cociente.', 1: 'El logaritmo es un exponente: 2 elevado a 4.' } },
    { t: 'log', q: `Resolvé ${m(`3<sup>${x}</sup> = 20`)}.`, ok: 0, ops: [m(`${x} = ${fr('log 20', 'log 3')}`), m(`${x} = ${fr(20, 3)}`), m(`${x} = log ${fr(20, 3)}`)], err: { 1: `Eso resuelve ${m(`3${x} = 20`)}. Acá la incógnita es un exponente.`, 2: 'Se dividen los logaritmos, no los números.' } }
  ],

  examen: [
    {
      temas: ['componer'], q: [`${m(`f(${x}) = 2${x} − 3`)} y ${m(`g(${x}) = ${pot(x, 2)}`)}.`, [`Calculá ${m('g(f(1))')} y ${m('f(g(1))')}.`, `Escribí las fórmulas de ${m(`g(f(${x}))`)} y de ${m(`f(g(${x}))`)}.`]],
      res: [`<b>a)</b> ${m('f(1) = −1')} y ${m('g(−1) = 1')}. ${m('g(1) = 1')} y ${m('f(1) = −1')}. Dan 1 y −1.`, `<b>b)</b> ${m(`(2${x} − 3)<sup>2</sup>`)} y ${m(`2${pot(x, 2)} − 3`)}.`],
      si: 'Respeta el orden y usa paréntesis.', no: `Escribir ${m(`2${pot(x, 2)} − 3`)} para las dos.`
    },
    {
      temas: ['dominio'], q: ['Encontrá el dominio.', [m(raiz(`10 − 2${x}`)), m(fr(1, raiz(`${x} − 6`)))]],
      res: [`<b>a)</b> ${m(`10 − 2${x} ≥ 0`)}, así que ${m(`${x} ≤ 5`)}.`, `<b>b)</b> La raíz pide ${m(`${x} ≥ 6`)}. Como está abajo, además no puede ser 0. Queda ${m(`${x} > 6`)}.`],
      si: 'En b tiene en cuenta los dos controles y saca el 6.', no: `En a, contestar ${m(`${x} ≥ 5`)} sin probar un número.`
    },
    {
      temas: ['inversa'], q: ['Para pasar de talles de un país a otro se usa ' + m(`f(${x}) = 2${x} + 30`) + '.', ['Encontrá la inversa. ¿Qué hace?', '¿A qué talle del primer país corresponde el 46 del segundo? Comprobalo.', `¿Tiene inversa ${m(`h(${x}) = ${pot(x, 2)} + 30`)} en todos los reales? Justificá.`]],
      res: [`<b>a)</b> ${m(`${inv('f')}(${x}) = ${fr(`${x} − 30`, 2)}`)}. Pasa del talle del segundo país al del primero.`, `<b>b)</b> ${m(`${fr('46 − 30', 2)} = 8`)}. Comprobación: ${m('2 · 8 + 30 = 46')}.`, `<b>c)</b> No. ${m('h(1)')} y ${m('h(−1)')} dan 31: dos entradas con la misma salida.`],
      si: 'Deshace en el orden contrario y en c muestra dos entradas con igual salida.', no: `Escribir ${m(`${fr(x, 2)} − 30`)}.`
    },
    {
      temas: ['grafico'], q: [`${m(`f(${x}) = (${x} + 2)<sup>2</sup>`)}.`, ['Elegí un dominio en el que tenga inversa.', 'Encontrá la fórmula de la inversa para ese dominio.', `Marcá tres puntos de cada gráfico. ¿Qué relación tienen con la recta ${m(`<i>y</i> = ${x}`)}?`]],
      res: [`<b>a)</b> Por ejemplo, ${m(`${x} ≥ −2`)}: desde el vértice siempre crece.`, `<b>b)</b> ${m(`${raiz('<i>y</i>')} = ${x} + 2`)}, así que ${m(`${inv('f')}(${x}) = ${raiz(x)} − 2`)}, con ${m(`${x} ≥ 0`)}.`, `<b>c)</b> (−2; 0), (−1; 1) y (0; 4) en ${m('f')}; (0; −2), (1; −1) y (4; 0) en la inversa. Son simétricos respecto de esa recta.`],
      si: 'Usa el vértice para elegir el dominio.', no: 'Dar la fórmula sin restringir el dominio.'
    },
    {
      temas: ['log'], q: ['Un auto vale $20.000.000 y cada año conserva el 80 % de su valor.', ['Escribí el valor a los t años.', '¿Al cabo de cuántos años vale la mitad? Redondeá a un decimal.', '¿Llega a valer 0 según este modelo?']],
      res: [`<b>a)</b> ${m('20.000.000 · 0,8<sup>t</sup>')}.`, `<b>b)</b> ${m('0,8<sup>t</sup> = 0,5')}, así que ${m(`t = ${fr('log 0,5', 'log 0,8')} ≈ 3,1`)} años.`, '<b>c)</b> No. Una potencia de 0,8 nunca da 0, y por eso el logaritmo no acepta el 0.'],
      si: 'Despeja la potencia antes de usar el logaritmo.', no: 'Calcular la mitad restando 20 puntos por año.'
    },
    {
      temas: ['componer', 'inversa'], q: ['Un precio aumenta 10 % y después se le hace un descuento de $2.000.', ['Escribí lo que se paga como una compuesta.', '¿Da lo mismo si primero se descuenta?', 'Alguien pagó $20.000 con el primer orden. ¿Cuál era el precio original?']],
      res: [`<b>a)</b> ${m(`1,1${x} − 2.000`)}.`, `<b>b)</b> No: ${m(`1,1(${x} − 2.000) = 1,1${x} − 2.200`)}. Se pagan $200 menos.`, `<b>c)</b> Se deshace al revés: ${m('20.000 + 2.000 = 22.000')} y ${m(`${fr(22000, '1,1')} = 20.000`)}. Costaba $20.000.`],
      si: 'Muestra con las fórmulas por qué cambia y deshace en el orden contrario.', no: 'Decir que da lo mismo porque son las mismas dos operaciones.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[2].resumen = {
  componer: [
    ['Una después de la otra', 'Lo que sale de la primera función entra en la segunda. La que va primero es la que está más adentro.', 'El 4 por 3 da 12. A 12 le sumo 5: da 17. Es {3 · 4 + 5 = 17}.', '{(g ∘ f)(x) = g(f(x))}: primero {f}, después {g}.', 'No es multiplicar las funciones.'],
    ['El orden cambia el resultado', 'Hacer lo mismo en otro orden suele dar distinto.', 'Con el 4: {3 · 4 + 5 = 17}, pero {3 · (4 + 5) = 27}.', '', 'Que coincidan en un número no alcanza para decir que siempre dan igual.'],
    ['Mover un gráfico', 'Restar antes, adentro, lo corre a la derecha. Restar después, afuera, lo baja.', '{(x − 4)^2} tiene el vértice en {x = 4}. {x^2 − 4} lo tiene 4 más abajo.', '{f(x − c)}: {c} a la derecha<br>{f(x) − c}: {c} hacia abajo', '']
  ],
  dominio: [
    ['Dos controles', 'La entrada tiene que servirle a la primera función, y lo que sale tiene que servirle a la segunda.', 'En {√(x − 2)}, el 5 sirve porque {5 − 2 = 3}. El 1 no, porque da {−1}.', '', ''],
    ['Qué no se acepta', 'La raíz cuadrada no acepta negativos. Una división no acepta 0 abajo. Un logaritmo solo acepta positivos.', '{√(10 − 2x)} pide {x ≤ 5}.', '{√(u)}: {u ≥ 0}<br>{[1/u]}: {u} distinto de 0<br>{log u}: {u > 0}', '']
  ],
  inversa: [
    ['Volver sobre los pasos', 'Hacé las operaciones contrarias, empezando por la última.', 'Ida: por 4 y menos 3. El 5 da 17.<br>Vuelta: más 3 y dividido 4. El 17 da {[17 + 3/4] = 5}.', 'Si {f(a) = b}, la inversa lleva {b} en {a}.', 'La inversa se escribe con un −1 arriba, pero no es un exponente.'],
    ['Cuándo se puede volver', 'Cuando cada salida viene de una sola entrada. En el gráfico, ninguna recta horizontal lo corta dos veces.', '{x^2} no tiene inversa en todos los reales: el 9 viene de 3 y de {−3}.', 'Si {a} es distinto de {b}, {f(a)} es distinto de {f(b)}.', 'Se llama función inyectiva. Si siempre crece, o siempre decrece, lo es.']
  ],
  grafico: [
    ['Doblar la hoja', 'El gráfico de la inversa es el reflejo del otro en la recta {y = x}. Cada punto cambia el orden de sus coordenadas.', '(2; 4) está en {x^2}. (4; 2) está en {√(x)}.', '{(a; b)} pasa a {(b; a)}', 'El dominio de una es la imagen de la otra.'],
    ['Quedarse con una parte', 'Si no tiene inversa, elegí una parte del dominio en la que solo crezca o solo decrezca.', '{x^2} con {x ≥ 0} tiene inversa: {√(x)}.', '', 'En una parábola, se corta en el vértice.']
  ],
  log: [
    ['Buscar el exponente', 'El logaritmo contesta a qué exponente hay que elevar la base para llegar al número.', '{2^3 = 8}, así que el logaritmo en base 2 de 8 es 3.', '{log_a b = k} quiere decir {a^k = b}.', 'Solo acepta números positivos.'],
    ['Con la calculadora', 'Dividí el logaritmo del número por el logaritmo de la base.', '{log_2 24 = [log 24/log 2]}, cerca de {4,58}', '{log_a b = [log b/log a]}', ''],
    ['Averiguar el tiempo', 'Despejá primero la potencia. Después usá el logaritmo.', '{500 · 2^t = 12.000}<br>{2^t = 24}<br>{t = [log 24/log 2]}', '', '']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[2].figs = { componer: 0, inversa: 0, grafico: 0, log: 0 };
mover(2, 'grafico', 'inversa', 'Mover la función y su espejo');
