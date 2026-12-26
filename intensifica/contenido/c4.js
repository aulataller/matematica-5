// Capítulo 4. Límite de sucesiones
CAPS[4] = (() => {
const k = N, an = `${A}<sub>${N}</sub>`;
const puntosDe = (f, h, d = 1) => Array.from({ length: h - d + 1 }, (_, i) => [i + d, f(i + d)]);
const poli = (a, g, c) => `${a === 1 ? '' : n(a)}${k}${g > 1 ? `<sup>${g}</sup>` : ''}${c ? mas(c) : ''}`;
return {
  num: 4, titulo: 'Límite de sucesiones: series y el número e', corto: 'límite de sucesiones', neg: true,
  mapa: [['limite'], ['cociente', 'serie'], ['tope', 'armonica'], ['fractal']],
  fuera: 'Quedan fuera la diferencia de raíces (sección 2, página 59), el área del copo de Koch (sección 3.3, página 63) y la propiedad de encierro (sección 4.2, páginas 67 y 68): si entran, estudialas del libro.',
  pregunta: 'si a Aquiles siempre le queda un tramo por correr, ¿alcanza a la tortuga?',

  temas: [
    {
      id: 'limite', t: 'Límite de una sucesión', sec: 'Sección 1', pag: '55 a 57', antes: [],
      meta: 'Decir a qué se acerca una sucesión y desde qué lugar está dentro de un margen.',
      esencial: [
        ['Una sucesión tiene límite L si, para cada margen, desde algún lugar todos los términos están a menos de ese margen de L.', 'El margen puede ser tan chico como se quiera.'],
        ['El límite puede no ser ningún término.', `${m(`3 + ${fr(1, k)}`)} tiende a 3, pero ningún término vale 3.`],
        [`${m(fr(1, k))} tiende a 0.`, `También ${m(fr(8, k))} y ${m(fr(1, `${k}<sup>2</sup>`))}.`],
        [`${m(`q<sup>${N}</sup>`)} tiende a 0 si q está entre −1 y 1.`, `${m(`0,7<sup>${N}</sup>`)} y ${m(`(−0,7)<sup>${N}</sup>`)} se achican hasta entrar en cualquier margen.`],
        ['Hay sucesiones sin límite.', `${m(`${N}<sup>2</sup>`)} crece sin tope. ${m(`(−1)<sup>${N}</sup>`)} salta entre −1 y 1.`]
      ],
      fig: () => ejes({ ex: [0, 14, 2], ey: [0, 5, 1], alto: 160, sinCua: 1, zonas: [[[0, 2.75], [14, 2.75], [14, 3.25], [0, 3.25]]], rectas: [[0, 3, 14, 3, 'eje']], puntos: puntosDe(v => 3 + 2 / v, 14), nx: 'n', rot: 'Los puntos de 3 + 2/n bajan hacia la recta 3 y, desde n = 9, quedan dentro de una banda gris alrededor de 3' }),
      ejemplo: {
        t: `¿Desde qué lugar ${`3 + ${fr(2, k)}`} está a menos de 0,25 de 3?`,
        pasos: [
          [`distancia = ${fr(2, k)}`, 'Lo que se le suma al 3.'],
          [`${fr(2, k)} < 0,25`, 'Tiene que ser menor que el margen.'],
          [`${k} > ${fr(2, '0,25')} = 8`, 'Multiplicamos por n y dividimos por 0,25.'],
          [`desde ${k} = 9`, `Control: ${m(`${fr(2, 9)} ≈ 0,22`)}. Con 8 da justo 0,25, que todavía no es menor.`]
        ]
      },
      cuidado: `No alcanza con acercarse en cada paso. ${m(`3 + ${fr(2, k)}`)} también se acerca a 1 todo el tiempo, pero siempre queda a más de 2. Por eso 1 no es el límite.`,
      videos: [['margen-y-limite', 'Un margen y un lugar']],
      ej: [
        {
          tipo: 'num', ini: [6, 4], rnd: () => [azar(-8, 12), azar(2, 9)],
          make: (L, a) => ({
            q: `¿Cuál es el límite de ${m(`${n(L)} + ${fr(a, k)}`)}?`, r: L,
            pistas: [`¿A qué se acerca ${m(fr(a, k))} cuando ${k} es muy grande?`, 'Esa parte tiende a 0. ¿Qué queda?'],
            err: [[L + a, `Ese es el primer término, con ${m(`${k} = 1`)}.`], [0, `Eso le pasa a ${m(fr(a, k))}. Falta el ${n(L)}.`]].filter(z => z[0] !== L),
            por: `${m(fr(a, k))} tiende a 0, así que queda ${n(L)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 0.02], rnd: () => [azar(2, 9), elegir(.1, .01, .02, .05, .5, .2)],
          make: (a, g) => ({
            q: `¿Desde qué valor de ${k} es ${m(`${fr(a, k)} < ${n(g)}`)}?`, r: Math.round(a / g) + 1,
            pistas: [`Despejá: ${m(`${k} > ${fr(a, g)}`)}.`, `Ese cociente es ${n(Math.round(a / g))}. Tiene que ser mayor, no igual.`],
            err: [[Math.round(a / g), `Con ese da justo ${n(g)}, que no es menor. Es desde el siguiente.`]],
            por: `${m(`${k} > ${n(Math.round(a / g))}`)}: desde ${n(Math.round(a / g) + 1)}.`
          })
        },
        {
          tipo: 'op', ini: [0, 0.6], rnd: () => [azar(0, 2), azar(3, 9) / 10],
          make: (t, q) => { const s = [n(q), n(q + 1), '(−1)'][t], M = ['Tiende a 0', 'Crece sin tope', 'Salta entre dos valores']; const why = [`La base está entre −1 y 1: los términos se achican.`, `La base es mayor que 1: los términos crecen cada vez más.`, 'Vale −1 en los impares y 1 en los pares.']; return {
            q: `¿Qué hace ${m(`${s}<sup>${N}</sup>`)} cuando ${k} crece?`, ok: t, ops: M,
            pistas: ['Calculá los primeros cuatro términos.', '¿La base está entre −1 y 1?'],
            err: [0, 1, 2].filter(i => i !== t).map(i => [i, why[t]]), por: why[t]
          }; }
        },
        {
          tipo: 'num', ini: [80, 0.5, 3], rnd: () => [azar(4, 20) * 10, elegir(.5, .6, .7, .8), azar(1, 9)],
          make: (c, q, g) => { const r = Math.floor(Math.log(g / c) / Math.log(q) + 1e-9) + 1; return {
            q: `Una batería tiene ${c} unidades de carga y en cada hora conserva el ${n(q * 100)} % de la que tenía. Escribí la sucesión. ¿Al cabo de cuántas horas enteras tiene por primera vez menos de ${g}?`, r, u: 'horas',
            pistas: [`Es ${m(`${c} · ${n(q)}<sup>${N}</sup> < ${g}`)}.`, 'Despejá la potencia y usá logaritmos, o probá con la calculadora.'],
            err: [[r - 1, `Al cabo de ${r - 1} horas quedan ${n(red(c * q ** (r - 1), 2))}: todavía no.`]],
            por: `Con ${r} horas quedan ${m(`${n(red(c * q ** r, 2))}`)}, y con ${r - 1}, ${n(red(c * q ** (r - 1), 2))}.`
          }; }
        },
        {
          tipo: 'txt', q: `Alguien dice: "el límite de ${m(`5 − ${fr(1, k)}`)} es 6, porque los términos crecen y se acercan a 6". ¿Qué le contestás?`,
          modelo: 'Se acercan a 6, pero nunca a menos de 1. Con un margen de 0,5 alrededor de 6 no entra ninguno. En cambio, alrededor de 5 entran todos desde algún lugar, para cualquier margen. El límite es 5.',
          mirar: ['Da un margen que falla para 6.', 'Dice que 5 funciona con cualquier margen.']
        }
      ]
    },
    {
      id: 'cociente', t: 'Cálculo de límites', sec: 'Sección 2', pag: '57 a 59', antes: ['limite'],
      meta: 'Encontrar el límite de un cociente dividiendo por la mayor potencia del denominador.',
      esencial: [
        ['Si arriba y abajo crecen sin tope, dividí los dos por la mayor potencia del denominador.', 'Lo que queda sobre n tiende a 0.'],
        ['Si los grados son iguales, el límite es el cociente entre los coeficientes principales.', `${m(fr(`8${k} + 1`, `2${k} − 5`))} tiende a 4.`],
        ['Si el grado mayor está abajo, tiende a 0.', `${m(fr(`5${k}`, `${k}<sup>2</sup> + 1`))} se achica.`],
        ['Si el grado mayor está arriba, no tiene límite.', 'Crece o decrece sin tope.']
      ],
      ejemplo: {
        t: `Límite de ${fr(`4${k}<sup>2</sup> − 3`, `5${k}<sup>2</sup> + ${k}`)}`,
        pasos: [
          [`mayor potencia del denominador: ${k}<sup>2</sup>`, 'Los dos crecen sin tope: hay que transformar.'],
          [fr(`4 − ${fr(3, `${k}<sup>2</sup>`)}`, `5 + ${fr(1, k)}`), `Dividimos arriba y abajo por ${k}<sup>2</sup>.`],
          ['arriba 4, abajo 5', 'Lo que está sobre n tiende a 0.'],
          [`${fr(4, 5)} = 0,8`, `Control: con ${m(`${k} = 100`)} da cerca de 0,798.`]
        ]
      },
      cuidado: 'Que arriba y abajo crezcan sin tope no dice nada del cociente: puede acercarse a un número, a 0 o crecer. Hay que comparar los grados.',
      videos: [['comparar-los-grados', '¿A qué se acerca un cociente?']],
      ej: [
        {
          tipo: 'num', ini: [7, 2, 3, 4], rnd: () => [azar(1, 9), azar(-9, 9) || 1, azar(2, 9), azar(1, 9)],
          make: (a, b, c, d) => ({
            q: `¿Cuál es el límite de ${m(fr(poli(a, 1, b), poli(c, 1, d)))}?`, r: F(a, c),
            pistas: [`Dividí arriba y abajo por ${k}.`, `Queda ${m(fr(`${a}${b < 0 ? ' − ' : ' + '}${fr(abs(b), k)}`, `${c} + ${fr(d, k)}`))}.`],
            err: [[F(b, d), `Ese es el valor en ${m(`${k} = 0`)}. Se pregunta qué pasa cuando ${k} es muy grande.`], [F(c, a), 'Diste vuelta la fracción.']].filter(z => z[0].a * c !== a * z[0].b),
            por: `Lo que está sobre ${k} tiende a 0: queda ${m(fr(a, c))}${mcd(a, c) > 1 ? `, que es ${m(simple(a, c))}` : ''}.`
          })
        },
        {
          tipo: 'op', ini: [1, 6, 3], rnd: () => [azar(0, 2), azar(2, 9), azar(2, 9)],
          make: (t, a, b) => { const E = [[poli(a, 1, 5), poli(1, 2, b)], [poli(a, 2, -b), poli(1, 2, 4)], [poli(1, 2, b), poli(a, 1, 1)]][t], M = ['El grado mayor está abajo.', `Los grados son iguales: queda ${m(fr(a, 1))}, o sea, ${a}.`, 'El grado mayor está arriba.']; return {
            q: `¿Qué pasa con ${m(fr(E[0], E[1]))} cuando ${k} crece?`, ok: t, ops: ['Tiende a 0', `Tiende a ${a}`, 'Crece sin tope'],
            pistas: ['Compará los grados de arriba y de abajo.', 'Dividí por la mayor potencia del denominador y mirá qué queda.'],
            err: [0, 1, 2].filter(i => i !== t).map(i => [i, M[t]]), por: M[t]
          }; }
        },
        {
          tipo: 'num', ini: [90000, 250], rnd: () => [azar(3, 30) * 10000, azar(10, 90) * 10],
          make: (f, c) => ({
            q: `Imprimir ${k} revistas cuesta ${m(`${n(f)} + ${n(c)}${k}`)} pesos. ¿A cuánto se acerca el costo de cada una cuando se imprimen muchísimas?`, r: c, u: 'pesos',
            pistas: [`El costo de cada una es ${m(fr(`${n(f)} + ${n(c)}${k}`, k))}.`, 'Separá en dos fracciones. ¿Cuál tiende a 0?'],
            err: [[f, 'Ese es el costo fijo. Se reparte entre cada vez más revistas.'], [0, `Cada revista cuesta siempre más de ${c}.`]],
            por: `${m(`${fr(n(f), k)} + ${n(c)}`)}: la primera parte tiende a 0 y queda ${n(c)}.`
          })
        },
        {
          tipo: 'num', ini: [6, 4], rnd: () => [azar(2, 9), azar(2, 9)],
          make: (L, c) => ({
            q: `¿Qué número tiene que ir en ? para que ${m(fr(`<span class="hueco">?</span>${k} + 7`, `${c}${k} − 1`))} tienda a ${L}?`, r: L * c,
            pistas: ['El límite es el cociente entre los coeficientes principales.', `Tiene que dar ${L} al dividirlo por ${c}.`],
            err: [[L, `Con ${L} el límite es ${m(fr(L, c))}.`], [L + c, `Hay que multiplicar: ${m(`${L} · ${c}`)}.`]].filter(z => z[0] !== L * c),
            por: `${m(`${fr(L * c, c)} = ${L}`)}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien dice que ${m(fr(`${k} + 1.000`, k))} no puede tender a 1, porque arriba siempre hay 1.000 más. ¿Qué le mostrás?`,
          modelo: 'Se separa en 1 + 1.000/n. Esos 1.000 de más se reparten entre n. Con n = 1.000.000 el cociente es 1,001. Para cualquier margen, desde algún lugar 1.000/n es menor.',
          mirar: ['Separa la fracción.', 'Dice que 1.000/n tiende a 0.']
        }
      ]
    },
    {
      id: 'serie', t: 'Series: sumas de infinitos términos', sec: 'Sección 3', pag: '59 a 61', antes: ['limite'],
      meta: 'Calcular la suma de una serie geométrica cuando tiene suma.',
      esencial: [
        ['Una suma de infinitos términos se llama serie.', 'Su suma es el límite de las sumas parciales, si existe.'],
        ['En una serie geométrica cada término es el anterior por un número fijo, la razón q.', `En ${m('12 + 6 + 3 + …')}, la razón es ${m(`${fr(6, 12)} = 0,5`)}.`],
        [`Si q está entre −1 y 1, la suma es ${m(fr('a', '1 − q'))}.`, 'a es el primer término.'],
        ['Con otra razón, no hay suma.', `${m('1 + 3 + 9 + …')} pasa cualquier número.`],
        ['Un decimal periódico es una serie geométrica.', `${m('0,777… = 0,7 + 0,07 + 0,007 + …')}`]
      ],
      fig: () => { let s = '', X = 10; [150, 75, 37.5, 18.75, 9.4, 4.7].forEach((w, i) => { s += R(X, 12, w, 34, i % 2 ? 'b' : 'g') + (i < 4 ? T(X + w / 2, 34, [12, 6, 3, '1,5'][i], 'f') : ''); X += w; }); return svg(340, 74, s + L(10, 56, 310, 56) + L(10, 51, 10, 61) + L(310, 51, 310, 61) + T(160, 71, 24, 'f'), 'Tiras de 12, 6, 3, 1,5 y siguientes, una al lado de la otra: llenan un largo de 24'); },
      ejemplo: {
        t: 'Escribir 0,777… como fracción',
        pasos: [
          ['0,7 + 0,07 + 0,007 + …', 'Es una serie geométrica.'],
          ['a = 0,7 y q = 0,1', 'Cada término es la décima parte del anterior.'],
          [`${fr('0,7', '1 − 0,1')} = ${fr('0,7', '0,9')}`, 'La razón está entre −1 y 1: tiene suma.'],
          [`${fr(7, 9)}`, 'Control: 7 ÷ 9 da 0,777…']
        ]
      },
      cuidado: `La fórmula da un número aunque no corresponda. En ${m('1 + 2 + 4 + …')} daría ${m(`${fr(1, '1 − 2')} = −1`)}, que es absurdo. Primero controlá la razón.`,
      videos: [['pastel-en-tercios', 'Un pastel entre tres']],
      ej: [
        {
          tipo: 'num', ini: [18, 1, 3], rnd: () => { const [u, v] = elegir([1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5]); return [v * v * azar(1, 4), u, v]; },
          make: (a, u, v) => ({
            q: `Calculá la suma de ${m(`${a} + ${n(a * u / v)} + ${n(a * u * u / v / v)} + …`)}, que sigue siempre con la misma razón.`, r: F(a * v, v - u),
            pistas: ['¿Por cuánto se multiplica para pasar de un término al siguiente?', `La razón es ${m(fr(u, v))}. Usá ${m(fr('a', '1 − q'))}.`],
            err: [[F(a * v * v + a * u * v + a * u * u, v * v), 'Sumaste solo los tres primeros. La serie sigue.'], [F(a * v, v + u), 'Abajo va 1 menos la razón, no más.']],
            por: `${m(`${fr(a, `1 − ${fr(u, v)}`)} = ${fr(a, fr(v - u, v))} = ${simple(a * v, v - u)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: t => { const S = ['5 + 10 + 20 + …', '20 + 10 + 5 + …', '7 − 7 + 7 − 7 + …'], M = ['La razón es 2: las sumas parciales pasan cualquier número.', `La razón es 0,5: está entre −1 y 1. La suma es ${m(`${fr(20, '1 − 0,5')} = 40`)}.`, 'La razón es −1: las sumas parciales son 7, 0, 7, 0… No se acercan a un número.']; return {
            q: `¿Tiene suma ${m(S[t])}?`, ok: t === 1 ? 0 : 1, ops: ['Sí', 'No'],
            pistas: ['Encontrá la razón.', 'Tiene suma si la razón está entre −1 y 1.'],
            err: [[t === 1 ? 1 : 0, M[t]]], por: M[t]
          }; }
        },
        {
          tipo: 'num', ini: [36], rnd: () => { let a; do a = azar(12, 98); while (a % 11 === 0); return [a]; },
          make: a => ({
            q: `Escribí ${m(`0,${a}${a}${a}…`)} como fracción, usando una serie.`, r: F(a, 99),
            pistas: [`El primer término es ${m(`0,${a}`)}. ¿Cuál es la razón?`, `La razón es 0,01: ${m(fr(`0,${a}`, '1 − 0,01'))}.`],
            err: [[F(a, 100), `Eso es ${m(`0,${a}`)}, sin repetir.`], [F(a, 90), 'La razón es 0,01, no 0,1.']],
            por: `${m(`${fr(`0,${a}`, '0,99')} = ${simple(a, 99)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [30, 70], rnd: () => [azar(2, 12) * 5, elegir(20, 40, 50, 60, 75, 80)],
          make: (a, q) => ({
            q: `Un péndulo recorre ${a} cm en la primera oscilación y, en cada una de las siguientes, el ${q} % de la anterior. ¿A cuánto se acerca lo que recorre en total?`, r: F(a * 100, 100 - q),
            pistas: [`La razón es ${n(q / 100)}.`, m(fr(a, `1 − ${n(q / 100)}`))],
            err: [[F(a * 100, q), `Abajo va 1 menos la razón: ${n(1 - q / 100)}.`], [F(a * (100 + q), 100), 'Sumaste solo las dos primeras.']],
            por: `${m(`${fr(a, n(1 - q / 100))} = ${simple(a * 100, 100 - q)}`)} cm.`
          })
        },
        {
          tipo: 'txt', q: `Un sapo está a 2 m de una pared. En cada salto avanza la mitad de lo que le falta. ¿Cómo puede ser que infinitos saltos sumen algo finito?`,
          modelo: 'Los saltos miden 1 + 1/2 + 1/4 + … Después de cada salto, la suma es 2 menos lo que falta. Lo que falta se hace tan chico como se quiera, así que las sumas parciales tienden a 2 y nunca lo pasan.',
          mirar: ['Habla de las sumas parciales.', 'Dice que lo que falta tiende a 0.']
        }
      ]
    },
    {
      id: 'tope', t: 'Sucesiones crecientes y acotadas: el número e', sec: 'Sección 4', pag: '64 a 67', antes: ['cociente'],
      meta: 'Reconocer cuándo una sucesión creciente tiene límite y qué es el número e.',
      esencial: [
        ['Si una sucesión nunca baja y no pasa de cierto número, tiene límite.', 'Lo mismo si nunca sube y no baja de cierto número. El libro lo admite sin prueba.'],
        ['El tope no tiene por qué ser el límite.', `${m(`4 − ${fr(1, k)}`)} no pasa de 10, y su límite es 4.`],
        [`${m(`(1 + ${fr(1, k)})<sup>${N}</sup>`)} crece y no pasa de 3.`, `Su límite se llama e y vale cerca de 2,71828.`],
        [`Si algo crece sin pausa a una tasa r, al cabo de un período se multiplica por ${m('e<sup>r</sup>')}.`, 'Con un 100 %, se multiplica por e.'],
        ['El logaritmo de base e se escribe ln.', `${m('ln e<sup>4</sup> = 4')}.`]
      ],
      fig: () => ejes({ ex: [0, 16, 4], ey: [1.5, 3, .5], alto: 150, sinCua: 1, rectas: [[0, 3, 16, 3, 'eje'], [0, Math.E, 16, Math.E, 'eje']], puntos: puntosDe(v => (1 + 1 / v) ** v, 16), textos: [[13.4, 2.87, 'e', 'f izq']], nx: 'n', rot: 'Los puntos de (1 + 1/n) a la n crecen por debajo de 3 y se acercan a e, cerca de 2,72' }),
      ejemplo: {
        t: 'Un préstamo de $10.000 tiene una tasa del 40 % anual. ¿Cuánto se debe al año?',
        pasos: [
          ['10.000 · 1,4 = 14.000', 'Si se cobra una sola vez.'],
          [`10.000 · (1 + ${fr('0,4', 12)})<sup>12</sup> ≈ 14.821`, 'Si se reparte en 12 partes iguales, una por mes.'],
          ['10.000 · e<sup>0,4</sup> ≈ 14.918', 'Si se cobra sin pausa.'],
          ['14.918', 'Es el límite: por más que se divida el año, no se pasa de ahí.']
        ]
      },
      cuidado: `En ${m(`(1 + ${fr(1, k)})<sup>${N}</sup>`)} la base se acerca a 1, pero el límite no es 1: el exponente crece al mismo tiempo.`,
      videos: [['numero-e', '¿Se puede llegar a 3?'], ['muchas-raices', 'Raíz, raíz, raíz…']],
      ej: [
        {
          tipo: 'op', ini: [6, 9], rnd: () => { const L = azar(2, 9); return [L, L + azar(1, 6)]; },
          make: (L, t) => ({
            q: `${m(`${L} − ${fr(2, k)}`)} crece y ningún término pasa de ${t}. ¿Cuál es su límite?`, ok: 1, ops: ['' + t, '' + L, 'No tiene'],
            pistas: [`¿A qué tiende ${m(fr(2, k))}?`, 'Un tope no siempre es el límite.'],
            err: [[0, `Es un tope, pero los términos nunca se acercan a menos de ${t - L} de ${t}.`], [2, 'Crece y tiene un tope: tiene límite.']],
            por: `${m(fr(2, k))} tiende a 0, así que queda ${L}.`
          })
        },
        {
          tipo: 'num', ini: [5], rnd: () => [azar(-4, 9)],
          make: a => ({
            q: `Calculá sin calculadora ${m(`ln e<sup>${n(a)}</sup>`)}.`, r: a,
            pistas: ['ln es el logaritmo de base e.', '¿A qué exponente hay que elevar e para que dé eso?'],
            err: [[a * 3, 'No hace falta el valor de e: el logaritmo deshace la potencia.']].filter(z => z[0] !== a),
            por: 'El logaritmo de base e deshace la potencia de base e. Queda el exponente.'
          })
        },
        {
          tipo: 'num', ini: [20, 2], rnd: () => [elegir(20, 30, 40, 60, 80), elegir(2, 4)],
          make: (r, k2) => ({
            q: `Una cuenta paga ${r} % anual, repartido en ${k2} partes iguales. ¿Por cuánto se multiplica el dinero en un año? Redondeá a tres decimales.`, r: red((1 + r / 100 / k2) ** k2, 3),
            pistas: [`En cada parte se multiplica por ${m(`1 + ${fr(n(r / 100), k2)}`)}.`, `Se hace ${k2} veces: es una potencia.`],
            err: [[red(1 + r / 100, 3), 'Eso es si se paga una sola vez.'], [red(Math.exp(r / 100), 3), 'Eso es si se paga sin pausa.'], [red((1 + r / 100) ** k2, 3), `En cada parte se paga solo ${m(`${fr(r, k2)} %`)}.`]],
            por: `${m(`${n(1 + r / 100 / k2)}<sup>${k2}</sup> ≈ ${n(red((1 + r / 100 / k2) ** k2, 3))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [30], rnd: () => [azar(1, 18) * 5],
          make: r => ({
            q: `Algo crece sin pausa a una tasa del ${r} % anual. ¿Por cuánto se multiplica en un año? Usá la tecla ${m('e<sup>x</sup>')} y redondeá a dos decimales.`, r: red(Math.exp(r / 100), 2),
            pistas: [`Es ${m('e<sup>r</sup>')}, con la tasa escrita como decimal.`, m(`e<sup>${n(r / 100)}</sup>`)],
            err: [[red(1 + r / 100, 2), 'Eso es si crece una sola vez, al final del año.']].filter(z => z[0] !== red(Math.exp(r / 100), 2)),
            por: `${m(`e<sup>${n(r / 100)}</sup> ≈ ${n(red(Math.exp(r / 100), 2))}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Una sucesión crece en cada paso y todos sus términos son menores que 20. ¿Se puede asegurar que su límite es 20?',
          modelo: `Se puede asegurar que tiene límite, pero no que sea 20. Por ejemplo, 8 − 1/n crece, todos sus términos son menores que 20 y su límite es 8. El límite no puede ser mayor que 20.`,
          mirar: ['Distingue "tiene límite" de "el límite es 20".', 'Da un ejemplo.']
        }
      ]
    },
    {
      id: 'armonica', t: 'La serie armónica', sec: 'Subsección 3.1', pag: '61 y 62', antes: ['serie'],
      meta: 'Entender por qué una serie puede no tener suma aunque sus términos tiendan a 0.',
      esencial: [
        ['Para que una serie tenga suma, los términos tienen que tender a 0.', 'Si no, siempre se agrega algo que no se achica.'],
        ['Pero no alcanza con eso.', `En ${m(`1 + ${fr(1, 2)} + ${fr(1, 3)} + ${fr(1, 4)} + …`)} los términos tienden a 0 y no hay suma.`],
        ['Esa serie se llama armónica.', `Se pueden armar grupos que suman ${m(fr(1, 2))} o más, y siempre hay otro grupo.`],
        ['La suma crece muy despacio, pero pasa cualquier número.', '']
      ],
      fig: () => { const fila = (a, b, y) => { let X = 10, s = ''; for (let i = a; i <= b; i++) { const w = 300 / i * 1; s += R(+X.toFixed(1), y, +w.toFixed(1), 24, i % 2 ? 'g' : 'b') + (i < 9 ? T(+(X + w / 2).toFixed(1), y + 17, `1/${i}`) : ''); X += w; } return s; }; return svg(340, 110, fila(3, 4, 4) + fila(5, 8, 36) + fila(9, 16, 68) + L(160, 0, 160, 96, 'eje') + T(160, 108, '1/2', 'f'), 'Tres grupos de rectángulos: de 1/3 a 1/4, de 1/5 a 1/8 y de 1/9 a 1/16. Los tres pasan la marca de 1/2'); },
      ejemplo: {
        t: `¿Por qué ${fr(1, 17)} + ${fr(1, 18)} + … + ${fr(1, 32)} pasa de ${fr(1, 2)}?`,
        pasos: [
          ['32 − 16 = 16', 'Hay 16 términos en el grupo.'],
          [`${fr(1, 17)} > ${fr(1, 32)}`, 'El más chico es el último: los demás son mayores.'],
          [`16 · ${fr(1, 32)} = ${fr(1, 2)}`, 'Si todos fueran como el último, sumarían un medio.'],
          [`más de ${fr(1, 2)}`, 'Como los demás son mayores, el grupo pasa de un medio.']
        ]
      },
      cuidado: 'Sumar muchos términos con la calculadora no decide. Con mil términos la armónica recién pasa de 7, y parece que se frena. Pero no tiene tope.',
      videos: [['suma-sin-tope', 'Siempre otro medio']],
      ej: [
        {
          tipo: 'op', ini: [0], rnd: null,
          make: () => ({
            q: 'Los términos de una serie tienden a 0. ¿Qué se puede asegurar?', ok: 2, ops: ['Que la serie tiene suma', 'Que la suma es 0', 'Nada: puede tener suma o no'],
            pistas: ['Pensá en la geométrica de razón 0,5 y en la armónica.', 'En las dos los términos tienden a 0.'],
            err: [[0, 'La armónica lo desmiente.'], [1, 'Los términos tienden a 0, pero ya se fueron sumando.']],
            por: 'La geométrica de razón 0,5 tiene suma y la armónica no. En las dos los términos tienden a 0.'
          })
        },
        {
          tipo: 'num', ini: [4], rnd: () => [azar(3, 9)],
          make: j => ({
            q: `¿Cuántos términos hay desde ${m(fr(1, 2 ** j + 1))} hasta ${m(fr(1, 2 ** (j + 1)))}, contando los dos?`, r: 2 ** j,
            pistas: [`Hasta ${2 ** (j + 1)} hay ${2 ** (j + 1)} términos. ¿Cuántos quedaron antes?`, `Restá ${2 ** j}.`],
            err: [[2 ** j - 1, 'Contá también el primero.'], [2 ** (j + 1), `Esos son todos desde ${m('1')}. Hay que sacar los anteriores.`]],
            por: `${m(`${2 ** (j + 1)} − ${2 ** j} = ${2 ** j}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0], rnd: () => [azar(0, 2)],
          make: t => { const S = [`1 + 0,9 + 0,81 + …`, `1 + ${fr(1, 2)} + ${fr(1, 3)} + ${fr(1, 4)} + …`, `${fr(1, 2)} + ${fr(2, 3)} + ${fr(3, 4)} + …`], M = ['Es geométrica, de razón 0,9: tiene suma, 10.', 'Es la armónica: siempre hay otro grupo que suma un medio o más.', 'Los términos se acercan a 1, no a 0: siempre se agrega casi 1.']; return {
            q: `¿Tiene suma ${m(S[t])}?`, ok: t ? 1 : 0, ops: ['Sí', 'No'],
            pistas: ['¿Los términos tienden a 0?', '¿Es geométrica? ¿Es la armónica?'],
            err: [[t ? 0 : 1, M[t]]], por: M[t]
          }; }
        },
        {
          tipo: 'num', ini: [6], rnd: () => [azar(3, 20)],
          make: g => ({
            q: `Cada grupo de la armónica suma al menos ${m(fr(1, 2))}. ¿Cuántos grupos alcanzan para asegurar ${g} más?`, r: 2 * g,
            pistas: ['¿Cuántos medios hay en 1?', `¿Y en ${g}?`],
            err: [[g, 'Cada grupo asegura solo un medio.'], [g / 2, 'Es al revés: hacen falta más grupos que unidades.']],
            por: `${m(`${2 * g} · ${fr(1, 2)} = ${g}`)}. Como siempre hay otro grupo, se puede pasar cualquier número.`
          })
        },
        {
          tipo: 'txt', q: 'Alguien sumó 100 términos de la armónica, le dio cerca de 5,19 y dijo: "ya casi no crece, tiene que haber un límite". ¿Qué le explicás?',
          modelo: 'Que crezca despacio no es que tenga tope. Entre el término 101 y el 200 hay 100 términos, y cada uno es al menos 1/200: suman 1/2 o más. Después, del 201 al 400, otro medio. Siempre se puede agregar otro medio.',
          mirar: ['Arma un grupo que suma al menos un medio.', 'Dice que siempre hay otro grupo.']
        }
      ]
    },
    {
      id: 'fractal', t: 'Agrandar figuras y fractales', sec: 'Subsecciones 3.2 y 3.3', pag: '62 a 64', antes: ['armonica'],
      meta: 'Saber cuánto cambian el área y el volumen al agrandar, y usar esa idea para medir un fractal.',
      esencial: [
        ['Si las longitudes se multiplican por k, el área se multiplica por k<sup>2</sup> y el volumen, por k<sup>3</sup>.', 'Al triple de tamaño: 3 veces el borde, 9 el área y 27 el volumen.'],
        ['El exponente es la dimensión.', '1 para un segmento, 2 para un cuadrado y 3 para un cubo.'],
        ['Un fractal muestra detalle en cualquier escala.', 'Por más que lo amplíes, no se vuelve liso.'],
        ['Para medir un fractal se cuentan copias.', `Si al multiplicar el tamaño por k aparecen C copias, la dimensión d cumple ${m('k<sup>d</sup> = C')}.`],
        [`Con logaritmos, ${m(`d = ${fr('log C', 'log k')}`)}.`, 'Puede no ser un número entero.']
      ],
      fig: () => { const r = (X, Y, l, k) => k ? [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]].map(([i, j]) => r(X + i * l / 3, Y + j * l / 3, l / 3, k - 1)).join('') : R(X, Y, l, l, 'n'); return svg(340, 128, r(8, 8, 96, 0) + r(122, 8, 96, 1) + r(236, 8, 96, 2) + T(56, 122, 'etapa 0') + T(170, 122, 'etapa 1') + T(284, 122, 'etapa 2'), 'Un cuadrado; después, los cinco cuadraditos de las esquinas y del centro; después, lo mismo en cada uno de los cinco'); },
      ejemplo: {
        t: 'Un cuadrado se parte en 9 y quedan las esquinas y el centro. Se repite sin parar. ¿Qué dimensión tiene?',
        pasos: [
          ['k = 3', 'Al triple de tamaño, cada parte queda igual a la figura entera.'],
          ['C = 5', 'Aparecen 5 copias: las cuatro esquinas y el centro.'],
          ['3<sup>d</sup> = 5', 'La condición de la dimensión.'],
          [`d = ${fr('log 5', 'log 3')} ≈ 1,46`, 'Entre 1 y 2: ocupa más que una línea y menos que un cuadrado.']
        ]
      },
      cuidado: 'Al doble de tamaño, el área no es el doble: es 4 veces. En cada dirección entran 2.',
      videos: [['cinco-copias', 'Una dimensión que no es entera']],
      ej: [
        {
          tipo: 'num', ini: [5], rnd: () => [elegir(4, 5, 6, 7, 8, 9, 10)],
          make: k => ({
            q: `Una figura se agranda y sus longitudes quedan multiplicadas por ${k}. ¿Por cuánto se multiplican su área y su volumen?`, r: [k * k, k ** 3], rot: ['Área', 'Volumen'],
            pistas: ['Pensalo con un cuadrado y con un cubo.', `En un cuadrado entran ${k} filas de ${k}.`],
            err: [[[2 * k, 3 * k], 'Se eleva, no se multiplica por 2 y por 3.'], [[k, k], 'Por ese número se multiplican solo las longitudes.']],
            por: `${m(`${k}<sup>2</sup> = ${k * k}`)} y ${m(`${k}<sup>3</sup> = ${n(k ** 3)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [12, 300, 3], rnd: () => { const k = elegir(2, 3, 4); return [azar(3, 15), azar(2, 9) * 50, k]; },
          make: (a, v, k) => ({
            q: `Un frasco mide ${a} cm de alto y contiene ${v} mL. Otro, con la misma forma, mide ${a * k} cm. ¿Cuántos mililitros contiene?`, r: v * k ** 3, u: 'mL',
            pistas: ['¿Por cuánto se multiplicó la altura?', `Las longitudes se multiplicaron por ${k}. Un volumen usa tres longitudes.`],
            err: [[v * k, 'Así cambia una longitud. Esto es un volumen.'], [v * k * k, 'Así cambia un área. Esto es un volumen.']],
            por: `${m(`${v} · ${k}<sup>3</sup> = ${n(v * k ** 3)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [2, 3], rnd: () => { const [k, d] = elegir([2, 2], [2, 3], [3, 2], [3, 1], [4, 2], [5, 2], [2, 1], [4, 1]); return [k, d]; },
          make: (k, d) => ({
            q: `Al multiplicar el tamaño de una figura por ${k} aparecen ${k ** d} copias de ella. ¿Qué dimensión tiene?`, r: d,
            pistas: [`¿A qué exponente hay que elevar ${k} para que dé ${k ** d}?`, `Resolvé ${m(`${k}<sup>d</sup> = ${k ** d}`)}.`],
            err: [[k ** d / k, `Dividiste. Buscá el exponente: ${m(`${k}<sup>d</sup> = ${k ** d}`)}.`]].filter(z => z[0] !== d),
            por: `${m(`${k}<sup>${d}</sup> = ${k ** d}`)}: la dimensión es ${d}.`
          })
        },
        {
          tipo: 'num', ini: [7, 4], rnd: () => { let k, c; do { k = azar(3, 6); c = azar(2, 20); } while (c >= k * k || c === k || (k === 3 && (c === 8 || c === 4 || c === 5))); return [c, k]; },
          make: (c, k) => { const d = red(Math.log(c) / Math.log(k), 2); return {
            q: `Al agrandar ${k} veces un fractal aparecen ${c} copias. Calculá su dimensión, con dos decimales.`, r: d,
            pistas: [`La dimensión cumple ${m(`${k}<sup>d</sup> = ${c}`)}.`, `Es ${m(fr(`log ${c}`, `log ${k}`))}.`],
            err: [[red(Math.log(k) / Math.log(c), 2), 'Está al revés: el logaritmo de las copias va arriba.'], [red(c / k, 2), 'Eso es un cociente entre los números. Hacen falta los logaritmos.']].filter(z => z[0] !== d),
            por: `${m(`${fr(`log ${c}`, `log ${k}`)} ≈ ${n(d)}`)}.`
          }; }
        },
        {
          tipo: 'txt', q: 'A un segmento se le saca el tercio del medio. A cada parte que queda, también. Y así sin parar. ¿Su dimensión es mayor o menor que 1? ¿Por qué?',
          modelo: 'Al agrandar 3 veces aparecen 2 copias, porque el tercio del medio está vacío. La dimensión cumple 3 a la d igual a 2, así que es menor que 1: cerca de 0,63. Un segmento entero daría 3 copias y dimensión 1.',
          mirar: ['Cuenta 2 copias al triple de tamaño.', 'Compara con las 3 copias de un segmento entero.']
        }
      ]
    }
  ],

  diag: [
    { t: 'limite', q: `¿Cuál es el límite de ${m(`4 − ${fr(1, k)}`)}?`, ok: 1, ops: ['3', '4', 'No tiene, porque nunca llega a 4'], err: { 0: 'Ese es el primer término.', 2: 'El límite puede no ser ningún término. Alcanza con entrar en cualquier margen.' } },
    { t: 'limite', q: `¿Cuál de estas tiende a 0?`, ok: 2, ops: [m(`1,2<sup>${N}</sup>`), m(`(−1)<sup>${N}</sup>`), m(`0,95<sup>${N}</sup>`)], err: { 0: 'La base es mayor que 1: crece sin tope.', 1: 'Salta entre −1 y 1.' } },
    { t: 'cociente', q: `¿Cuál es el límite de ${m(fr(`6${k} + 5`, `3${k} + 1`))}?`, ok: 0, ops: ['2', '5', 'Crece sin tope'], err: { 1: `Eso es dividir los números sueltos. Cuando ${N} es grande, mandan los que tienen ${N}.`, 2: 'Los dos crecen, pero al mismo grado: el cociente se acerca a un número.' } },
    { t: 'cociente', q: `¿A qué tiende ${m(fr(`9${k}`, `${k}<sup>2</sup> + 4`))}?`, ok: 1, ops: ['9', '0', m(fr(9, 4))], err: { 0: 'Abajo el grado es mayor: crece mucho más rápido.', 2: 'Los grados no son iguales: no se dividen los coeficientes.' } },
    { t: 'serie', q: `¿Cuánto suma ${m(`9 + 3 + 1 + ${fr(1, 3)} + …`)}?`, ok: 2, ops: ['13', 'Infinito', '13,5'], err: { 0: 'Faltan los términos que siguen.', 1: `La razón es ${m(fr(1, 3))}: está entre −1 y 1, así que tiene suma.` } },
    { t: 'serie', q: '¿Cuándo tiene suma una serie geométrica?', ok: 0, ops: ['Cuando la razón está entre −1 y 1', 'Siempre', 'Cuando la razón es positiva'], err: { 1: 'Con razón 2 las sumas parciales pasan cualquier número.', 2: 'Con razón 3, que es positiva, no hay suma.' } },
    { t: 'tope', q: 'Una sucesión crece siempre y no pasa de 50. ¿Qué se puede asegurar?', ok: 1, ops: ['Que su límite es 50', 'Que tiene límite', 'Que algún término vale 50'], err: { 0: 'El límite puede ser menor que el tope.', 2: 'Puede no llegar nunca, y hasta quedar lejos.' } },
    { t: 'tope', q: `¿A qué se acerca ${m(`(1 + ${fr(1, k)})<sup>${N}</sup>`)}?`, ok: 2, ops: ['A 1', 'Crece sin tope', 'A e, cerca de 2,718'], err: { 0: 'La base se acerca a 1, pero el exponente crece.', 1: 'Crece, pero no pasa de 3.' } },
    { t: 'armonica', q: `¿Tiene suma ${m(`1 + ${fr(1, 2)} + ${fr(1, 3)} + ${fr(1, 4)} + …`)}?`, ok: 1, ops: ['Sí, porque los términos tienden a 0', 'No: pasa cualquier número', 'Sí, vale 2'], err: { 0: 'Eso no alcanza: se pueden armar infinitos grupos que suman un medio.', 2: 'Con cuatro términos ya pasa de 2.' } },
    { t: 'armonica', q: 'Los términos de una serie se acercan a 0,1. ¿Tiene suma?', ok: 0, ops: ['No', 'Sí', 'Depende de la razón'], err: { 1: 'Siempre se agrega cerca de 0,1: pasa cualquier número.', 2: 'Si no tienden a 0, no hay suma, sea o no geométrica.' } },
    { t: 'fractal', q: 'Una foto se amplía al triple de ancho y de alto. ¿Cuántas veces más papel ocupa?', ok: 2, ops: ['3 veces', '6 veces', '9 veces'], err: { 0: 'Eso pasa con el ancho o con el alto. El papel es un área.', 1: 'Se multiplica 3 por 3, no se suma.' } },
    { t: 'fractal', q: 'Al duplicar el tamaño de una figura aparecen 3 copias de ella. ¿Cómo es su dimensión?', ok: 0, ops: ['Entre 1 y 2', 'Igual a 3', 'Igual a 1,5'], err: { 1: 'Con dimensión 3 aparecerían 8 copias.', 2: 'Dividir 3 por 2 no sirve: hay que buscar el exponente de 2 que da 3.' } }
  ],

  examen: [
    {
      temas: ['limite'], q: [`La sucesión es ${m(`${an} = 7 + ${fr(3, k)}`)}.`, ['Calculá los tres primeros términos.', '¿Cuál es su límite? ¿Algún término vale eso?', '¿Desde qué lugar está a menos de 0,01 del límite?']],
      res: [`<b>a)</b> 10; 8,5 y 8.`, `<b>b)</b> 7. Ninguno lo vale, porque ${m(fr(3, k))} nunca es 0.`, `<b>c)</b> ${m(`${fr(3, k)} < 0,01`)} si ${m(`${N} > 300`)}: desde el 301.`],
      si: 'En c plantea la distancia al límite y despeja.', no: 'Decir que no tiene límite porque no llega a 7.'
    },
    {
      temas: ['cociente'], q: ['Calculá cada límite, si existe.', [m(fr(`2${k} − 9`, `8${k} + 3`)), m(fr(`${k} + 6`, `${k}<sup>2</sup>`)), m(fr(`3${k}<sup>2</sup>`, `${k} + 1`))]],
      res: [`<b>a)</b> ${m(`${fr(2, 8)} = ${fr(1, 4)}`)}: grados iguales.`, '<b>b)</b> 0: el grado mayor está abajo.', `<b>c)</b> No tiene: crece sin tope. Al dividir por ${N}, arriba queda ${m(`3${k}`)} y abajo algo que tiende a 1.`],
      si: 'Justifica dividiendo por la mayor potencia del denominador.', no: 'Dar un número en c.'
    },
    {
      temas: ['serie'], q: ['Una pared se pinta así: el primer día, 6 m²; cada día siguiente, un cuarto de lo pintado el día anterior.', ['Escribí los tres primeros términos y la razón.', '¿A cuánto se acerca el total?', 'La pared mide 9 m². ¿Se termina de pintar?']],
      res: ['<b>a)</b> 6; 1,5 y 0,375. La razón es 0,25.', `<b>b)</b> ${m(`${fr(6, '1 − 0,25')} = 8`)} m².`, '<b>c)</b> No: el total nunca pasa de 8.'],
      si: 'Interpreta la suma como un tope que no se pasa.', no: 'Decir que con infinitos días se pinta cualquier pared.'
    },
    {
      temas: ['serie'], q: [`Escribí ${m('0,555…')} como fracción usando una serie. Comprobá con la calculadora.`],
      res: [`${m('0,5 + 0,05 + 0,005 + …')} tiene razón 0,1. La suma es ${m(`${fr('0,5', '0,9')} = ${fr(5, 9)}`)}. Y 5 ÷ 9 da 0,555…`],
      si: 'Identifica el primer término y la razón.', no: `Escribir ${m(fr(555, 1000))}.`
    },
    {
      temas: ['tope'], q: ['Una deuda de $50.000 tiene una tasa del 80 % anual.', ['¿Cuánto se debe al año si se cobra una vez?', '¿Y si la tasa se reparte en 4 partes iguales, una por trimestre?', '¿Hay un máximo, por más que se divida el año?']],
      res: [`<b>a)</b> ${m('50.000 · 1,8 = 90.000')}.`, `<b>b)</b> ${m('50.000 · 1,2<sup>4</sup> = 103.680')}.`, `<b>c)</b> Sí. Se acerca a ${m('50.000 · e<sup>0,8</sup>')}, unos $111.277, y no lo pasa.`],
      si: 'En b usa la potencia y en c nombra el límite con e.', no: 'En b, multiplicar 4 veces por 1,8.'
    },
    {
      temas: ['armonica'], q: [`¿Verdadero o falso? Justificá.`, ['"Si los términos de una serie no tienden a 0, no tiene suma."', '"Si los términos tienden a 0, tiene suma."']],
      res: ['<b>a)</b> Verdadero. Una y otra vez se agrega algo lejos de 0, y las sumas parciales no pueden acercarse a un número.', `<b>b)</b> Falso. En la armónica los términos tienden a 0, pero desde ${m(fr(1, 3))} se arman grupos de 2, 4, 8… términos que suman un medio o más cada uno.`],
      si: 'En b da la armónica y explica los grupos.', no: 'En b, decir "falso" sin un ejemplo.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[4].resumen = {
  limite: [
    ['Qué es el límite', 'Es el número al que los términos se acercan tanto como quieras. Elegís un margen y, desde algún lugar, todos quedan adentro.', '{3 + [2/n]} tiende a 3. Con margen 0,25, entran todos desde {n = 9}.', '', 'Los términos pueden no llegar nunca a valer el límite.'],
    ['Repartir entre cada vez más', 'Un número fijo dividido por algo que crece sin tope se achica hasta 0.', '{[8/1.000] = 0,008}', '{[a/n]} tiende a 0.', ''],
    ['Multiplicar siempre por lo mismo', 'Si multiplicás una y otra vez por un número entre −1 y 1, te acercás a 0.', '{0,5^3 = 0,125}', '{q^n} tiende a 0 si {−1 < q < 1}.', 'Si el número es mayor que 1, crece sin tope. Si es −1, salta y no tiene límite.']
  ],
  cociente: [
    ['Mirar los grados', 'Cuando {n} es muy grande, manda la potencia más alta. Compará la de arriba con la de abajo.', '{[6n + 5/3n + 1]} tiende a {[6/3] = 2}.', 'Grados iguales: cociente entre los coeficientes principales.<br>Mayor abajo: 0.<br>Mayor arriba: no hay límite.', ''],
    ['Cómo se justifica', 'Dividí arriba y abajo por la mayor potencia del denominador. Lo que queda sobre {n} se va a 0.', '{6 + [5/n]} sobre {3 + [1/n]}: arriba queda 6 y abajo, 3.', '', '']
  ],
  serie: [
    ['Sumar infinitos términos', 'No se suman uno por uno. Se mira a qué se acercan las sumas de los primeros.', '12; 18; 21; 22,5… se acercan a 24.', '', ''],
    ['La suma de una geométrica', 'Dividí el primer término por 1 menos la razón.', '12 + 6 + 3 + …: {[12/1 − 0,5] = 24}', '{S = [a/1 − q]}, si {−1 < q < 1}', 'Si la razón no está entre −1 y 1, no hay suma.'],
    ['De decimal periódico a fracción', 'Escribilo como una suma geométrica.', '0,777… : {[0,7/1 − 0,1] = [7/9]}', '', '']
  ],
  tope: [
    ['Crece y no pasa de un número', 'Entonces tiene límite. Algo la frena.', '{4 − [1/n]} crece y no pasa de 10. Su límite es 4.', '', 'El tope puede ser más grande que el límite.'],
    ['El número e', 'Aparece cuando algo crece sin pausa. Vale cerca de 2,718.', 'Con un 40 % anual sin pausa se multiplica por {e^{0,4}}, cerca de 1,49.', '{(1 + [1/n])^n} tiende a {e}.', ''],
    ['El logaritmo natural', 'Es el logaritmo de base {e}. Deshace la potencia de {e}.', 'ln de {e^4} es 4.', '', '']
  ],
  armonica: [
    ['Achicarse no alcanza', 'Los términos tienen que ir a 0 para que haya suma. Pero hay series en que van a 0 y la suma igual crece sin tope.', '1 + 1/2 + 1/3 + 1/4 + … no tiene suma.', '', 'Se llama serie armónica.'],
    ['Por qué no tiene suma', 'Se pueden armar grupos que suman un medio o más, y siempre hay otro.', '{[1/3] + [1/4] > [1/4] + [1/4]}, que es {[1/2]}.', '', '']
  ],
  fractal: [
    ['Agrandar una figura', 'Las longitudes se multiplican por un número; el área, por su cuadrado, y el volumen, por su cubo.', 'Al triple: 3 veces el borde, 9 el área y 27 el volumen.', '{k}, {k^2} y {k^3}', ''],
    ['Dimensión de un fractal', 'Se agranda la figura y se cuentan las copias que aparecen. La dimensión es el exponente que da esa cantidad.', 'Al triple aparecen 5 copias: {3^d = 5} da cerca de 1,46.', '{k^d = C}', 'Puede no ser entera.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[4].figs = { limite: 0, serie: 1, tope: 1, armonica: 1, fractal: 1 };
