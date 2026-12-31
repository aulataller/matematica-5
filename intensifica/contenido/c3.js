// Capítulo 3. Funciones trigonométricas (ángulos en radianes si no se aclara)
CAPS[3] = (() => {
const pi = Math.PI, sen = 'sen ', cos = 'cos ', al = 'α', be = 'β';
const enPi = v => { const k = Math.round(v / pi * 2); return k % 2 ? (k === 1 ? 'π/2' : k === -1 ? '−π/2' : `${n(k)}π/2`) : k === 2 ? 'π' : k === -2 ? '−π' : `${n(k / 2)}π`; };
const pf = (a, b) => { const d = mcd(Math.abs(a), b), u = a / d, v = b / d, s = (Math.abs(u) === 1 ? '' : Math.abs(u)) + 'π'; return (u < 0 ? '−' : '') + (v === 1 ? s : fr(s, v)); };  // a/b de π
const giro = (g, extra = {}) => ejes({ ex: [-1.3, 1.3], ey: [-1.15, 1.15], igual: 1, curvas: [[Array.from({ length: 73 }, (_, i) => [Math.cos(i * pi / 36), Math.sin(i * pi / 36)]), '']], ...extra, rectas: [[0, 0, Math.cos(g * pi / 180), Math.sin(g * pi / 180), ''], ...(extra.rectas || [])] });
const onda = (A, B, D, t = 'sen') => `${A === 1 ? '' : A}${A === 1 ? '' : ' '}${t} (${B === 1 ? '' : B}${x})${D ? mas(D) : ''}`;
return {
  num: 3, titulo: 'Funciones trigonométricas: gráficos, modelos y ecuaciones', corto: 'funciones trigonométricas', neg: true,
  mapa: [['radian'], ['seno'], ['onda', 'suma'], ['modelo', 'ecuaciones'], ['tangente']],
  fuera: 'Quedan fuera las ecuaciones que mezclan seno y coseno (sección 5.2, páginas 46 y 47): si entran, estudialas del libro.',
  previo: 'Este capítulo usa los <a href="#2/componer">movimientos de un gráfico</a> (capítulo 2).',
  pregunta: 'si la marea sube y baja cada 12 horas, ¿durante cuánto tiempo puede entrar un barco?',

  temas: [
    {
      id: 'radian', t: 'Ángulos en radianes', sec: 'Sección 1', pag: '32 a 34', antes: [],
      meta: 'Pasar de grados a radianes y calcular arcos y sectores.',
      esencial: [
        ['Un ángulo en radianes dice cuántos radios entran en su arco.', `${m(`θ = ${fr('arco', 'radio')}`)}. No depende del tamaño de la circunferencia.`],
        ['Media vuelta son 180° y también π radianes.', 'La vuelta entera es 360°, o 2π.'],
        ['Para cambiar de unidad, usá la proporción con 180° y π.', `60° es la tercera parte de 180°: son ${m(fr('π', 3))}.`],
        ['En radianes, el arco es el ángulo por el radio.', `Y el sector mide ${m(fr('θ · r<sup>2</sup>', 2))}.`],
        ['Si un ángulo no lleva unidad, está en radianes.', 'Fijate cómo está puesta tu calculadora.']
      ],
      fig: () => giro(180 / pi, { sinEjes: 1, rectas: [[0, 0, 1, 0, '']], curvas: [[Array.from({ length: 73 }, (_, i) => [Math.cos(i * pi / 36), Math.sin(i * pi / 36)]), ''], [Array.from({ length: 21 }, (_, i) => [Math.cos(i / 20), Math.sin(i / 20)]), 'gr']], textos: [[.5, -.14, 'radio'], [1.12, .55, 'arco']], rot: 'Un ángulo cuyo arco mide lo mismo que el radio: es 1 radián' }),
      ejemplo: {
        t: 'Un péndulo de 50 cm barre un ángulo de 36°. ¿Cuánto mide el arco?',
        pasos: [
          [`${fr(36, 180)} = ${fr(1, 5)}`, '36° es la quinta parte de media vuelta.'],
          [`θ = ${fr('π', 5)}`, 'La quinta parte de π, en radianes.'],
          [`arco = ${fr('π', 5)} · 50`, 'El ángulo en radianes por el radio.'],
          ['10π ≈ 31,4 cm', 'Es menos que el radio, porque el ángulo mide menos que 1 radián.']
        ]
      },
      cuidado: `La fórmula "ángulo por radio" vale solo en radianes. Con 36 · 50 daría 1.800 cm, que es imposible.`,
      videos: [['medir-con-el-radio', 'Medir con el propio radio']],
      ej: [
        {
          tipo: 'num', ini: [40], rnd: () => [azar(1, 35) * 10],
          make: g => ({
            q: `Pasá ${g}° a radianes. Escribí la fracción que multiplica a π.`, r: F(g / 10 / mcd(g / 10, 18), 18 / mcd(g / 10, 18)),
            pistas: ['180° son π radianes.', `Es ${m(`${fr(g, 180)} · π`)}. Simplificá la fracción.`],
            err: [[F(180, g), 'Diste vuelta la división.'], [F(g / 10, 36), 'π es media vuelta, no la vuelta entera.']],
            por: `${m(`${fr(g, 180)} · π = ${pf(g / 10, 18)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [5, 9], rnd: () => { const b = elegir(5, 9, 12, 15, 18, 20); let a; do a = azar(1, 2 * b - 1); while (mcd(a, b) > 1); return [a, b]; },
          make: (a, b) => ({
            q: `Pasá ${m(pf(a, b))} a grados.`, r: a * 180 / b, u: '°',
            pistas: ['Reemplazá π por 180°.', `Dividí 180 por ${b}.`],
            err: [[a * 360 / b, 'π son 180°, no 360°.'], [180 / b, `Eso es ${m(pf(1, b))}. Ahora hay que multiplicar por ${a}.`]].filter(z => z[0] !== a * 180 / b),
            por: `${m(`${fr(180, b)}${a > 1 ? ` · ${a}` : ''} = ${a * 180 / b}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3, 24], rnd: () => [elegir(1.5, 2, 2.5, 3, 4), azar(6, 40)],
          make: (t, r) => ({
            q: `Una rueda de ${r} cm de radio gira ${n(t)} radianes. ¿Cuánto avanza?`, r: t * r, u: 'cm',
            pistas: ['Lo que avanza es el arco.', 'En radianes, el arco es el ángulo por el radio.'],
            err: [[r / t, 'Hay que multiplicar: por cada radián avanza un radio.'], [t * r * r / 2, 'Esa es el área del sector.']].filter(z => z[0] !== t * r),
            por: `Por cada radián avanza un radio: ${m(`${n(t)} · ${r} = ${n(t * r)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [12, 30], rnd: () => { const r = azar(5, 20); return [r, r * elegir(1, 2, 3, 1.5, 2.5)]; },
          make: (r, a) => ({
            q: `Un sector de ${r} cm de radio tiene un arco de ${n(a)} cm. ¿Cuántos radianes mide el ángulo?`, r: a / r,
            pistas: ['¿Cuántos radios entran en el arco?', `Dividí ${n(a)} por ${r}.`],
            err: [[a * r, 'Hay que dividir: se pregunta cuántas veces entra el radio.']],
            por: `${m(`${fr(a, r)} = ${n(a / r)}`)}.`
          })
        },
        {
          tipo: 'txt', q: 'Dos platos, uno chico y uno grande, se cortan en 5 porciones iguales. ¿El ángulo de las porciones, en radianes, es el mismo? ¿Por qué, si los arcos son distintos?',
          modelo: `Es el mismo: ${fr('2π', 5)}. En el plato grande el arco es más largo, pero el radio también, en la misma proporción. Al dividir arco por radio da lo mismo.`,
          mirar: ['Dice que el arco y el radio crecen en la misma proporción.', 'Calcula o nombra el ángulo.']
        }
      ]
    },
    {
      id: 'seno', t: 'El seno y el coseno como funciones', sec: 'Sección 2', pag: '34 a 39', antes: ['radian'],
      meta: 'Leer el seno y el coseno en la circunferencia y en su gráfico.',
      esencial: [
        [`En la circunferencia de radio 1, el punto que recorrió ${x} tiene abscisa ${m(cos + x)} y altura ${m(sen + x)}.`, `Se recorre en contra de las agujas del reloj si ${x} es positivo.`],
        ['Los dos valen siempre entre −1 y 1.', 'El punto no se aleja del centro más que el radio.'],
        ['Se repiten cada 2π: ese es el período.', 'Después de una vuelta el punto es el mismo.'],
        ['El coseno es el seno corrido un cuarto de vuelta hacia la izquierda.', `${m(`${cos}${x} = ${sen}(${x} + ${fr('π', 2)})`)}.`],
        [`Para el lado contrario, el coseno no cambia y el seno cambia de signo.`, `${m(`${cos}(−${x}) = ${cos}${x}`)} y ${m(`${sen}(−${x}) = −${sen}${x}`)}.`]
      ],
      fig: () => ejes({ ex: [0, 2 * pi, pi / 2, enPi], ey: [-1, 1, 1], alto: 110, curvas: [[Math.sin], [Math.cos, 'eje']], textos: [[1.9, 1.02, 'seno', 'f izq'], [5.1, .84, 'coseno', 'der']], nx: 'x', rot: 'Una vuelta del seno, en línea llena, y del coseno, punteado' }),
      ejemplo: {
        t: `¿Qué otro punto de la vuelta tiene el mismo seno que ${fr('π', 5)}?`,
        fig: () => giro(36, { rectas: [[0, 0, Math.cos(.8 * pi), Math.sin(.8 * pi), ''], [-1.1, Math.sin(.2 * pi), 1.1, Math.sin(.2 * pi), 'eje']], puntos: [[Math.cos(.2 * pi), Math.sin(.2 * pi), 'π/5', 8, -6], [-Math.cos(.2 * pi), Math.sin(.2 * pi), '?', -8, -6]], rot: 'Dos puntos de la circunferencia a la misma altura, uno a cada lado' }),
        pasos: [
          ['misma altura', 'El seno es la altura: buscamos el punto de enfrente.'],
          [`π − ${fr('π', 5)} = ${fr('4π', 5)}`, 'Le falta para media vuelta lo mismo que recorrió el primero.'],
          [`${sen}${fr('π', 5)} = ${sen}${fr('4π', 5)} ≈ 0,59`, 'Control con la calculadora en radianes.'],
          ['0,81 y −0,81', 'Los cosenos son opuestos: están uno a cada lado.']
        ]
      },
      cuidado: 'Con la calculadora en grados, el seno de 2 da 0,03. En radianes da 0,91. Acá los ángulos van en radianes, salvo que digan °.',
      videos: [['seno-y-coseno-corridos', 'Un cuarto de vuelta antes']],
      ej: [
        {
          tipo: 'num', ini: [1], rnd: () => [azar(0, 8)],
          make: k => { const s = [0, 1, 0, -1][k % 4], c = [1, 0, -1, 0][k % 4]; return {
            q: `Calculá sin calculadora ${m(`${sen}${k ? pf(k, 2) : 0}`)} y ${m(`${cos}${k ? pf(k, 2) : 0}`)}.`, r: [s, c], rot: ['Seno', 'Coseno'],
            pistas: [`¿Dónde queda el punto que recorrió ${k} ${k === 1 ? 'cuarto' : 'cuartos'} de vuelta?`, 'El seno es su altura; el coseno, su abscisa.'],
            err: [[[c, s], 'Están al revés: el seno es la altura.'], [[-s, c], 'Revisá para qué lado gira: en contra de las agujas del reloj.']].filter(z => z[0][0] !== s || z[0][1] !== c),
            por: `El punto está en ${m(`(${n(c)}; ${n(s)})`)}: el coseno es ${n(c)} y el seno, ${n(s)}.`
          }; }
        },
        {
          tipo: 'op', ini: [0.4], rnd: () => [azar(2, 9) / 10],
          make: v => ({
            q: `${m(`${sen}${x} = ${n(v)}`)}. ¿Cuánto vale ${m(`${sen}(${x} + 2π)`)}?`, ok: 0, ops: [n(v), n(-v), 'Ahora hay que saber cuánto es ' + x],
            pistas: ['¿Dónde queda el punto después de una vuelta más?', 'En el mismo lugar.'],
            err: [[1, 'El signo cambia con media vuelta, no con una entera.'], [2, 'No hace falta: una vuelta entera deja el punto donde estaba.']],
            por: 'El período es 2π: el punto vuelve al mismo lugar.'
          })
        },
        {
          tipo: 'num', ini: [2, 7], rnd: () => { const b = elegir(5, 7, 8, 9, 10, 12); let a; do a = azar(1, b - 1); while (mcd(a, b) > 1 || 2 * a === b); return [a, b]; },
          make: (a, b) => ({
            q: `¿Qué otro ángulo entre 0 y π tiene el mismo seno que ${m(pf(a, b))}? Escribí la fracción que multiplica a π.`, r: F(b - a, b),
            pistas: ['Buscá el punto que está a la misma altura, del otro lado.', `Es ${m(`π − ${pf(a, b)}`)}.`],
            err: [[F(b + a, b), 'Ese está abajo: tiene el seno opuesto.'], [F(2 * b - a, b), 'Ese tiene el mismo coseno, pero el seno opuesto.']],
            por: `${m(`π − ${pf(a, b)} = ${pf(b - a, b)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [0.3], rnd: () => [elegir(1, 2, 3, 4, 6, 7, 8, 9) / 10],
          make: v => ({
            q: `${m(`${cos}${x} = ${n(v)}`)}. ¿Cuánto vale ${m(`${cos}(−${x})`)}?`, ok: 1, ops: [n(-v), n(v), n(1 - v)],
            pistas: ['Marcá en la circunferencia un punto y el que recorre lo mismo para el otro lado.', 'Uno queda arriba y otro abajo. ¿Qué pasa con la abscisa?'],
            err: [[0, 'Eso le pasa al seno, que es la altura.'], [2, 'No hay nada que restarle a 1.']],
            por: 'Los dos puntos tienen la misma abscisa: el coseno no cambia.'
          })
        },
        {
          tipo: 'txt', q: `Sin calculadora, explicá por qué ${m(`${sen}4`)} es negativo.`,
          modelo: 'π es cerca de 3,14 y 3π/2, cerca de 4,71. El 4 está entre los dos: el punto pasó la media vuelta y está debajo del eje horizontal. Su altura, que es el seno, es negativa.',
          mirar: ['Compara el 4 con π.', 'Ubica el punto y usa que el seno es la altura.']
        }
      ]
    },
    {
      id: 'onda', t: 'Amplitud, período y corrimiento', sec: 'Sección 3', pag: '39 a 42', antes: ['seno'],
      meta: 'Leer y escribir la amplitud, el período y la línea media de una onda.',
      esencial: [
        [`En ${m(`A ${sen}(B(${x} − C)) + D`)}, cada número hace una cosa.`, 'Con A y B positivos.'],
        ['A es la amplitud: cuánto se aleja de la línea media.', 'Es la mitad de la distancia entre el máximo y el mínimo.'],
        ['D es la línea media.', 'Está justo entre el máximo y el mínimo.'],
        [`El período es ${m(fr('2π', 'B'))}.`, 'Un número más grande adentro hace ondas más cortas.'],
        ['C corre la onda en horizontal.', 'Para leerlo, B tiene que estar como factor común.']
      ],
      fig: () => ejes({ ex: [0, 2 * pi, pi / 2, enPi], ey: [0, 6, 1], alto: 170, curvas: [[u => 2 * Math.sin(2 * u) + 3]], rectas: [[0, 3, 2 * pi, 3, 'eje'], [pi / 4, 3, pi / 4, 5, ''], [pi / 4, 5.5, 5 * pi / 4, 5.5, '', 1]], textos: [[1, 3.7, 'amplitud 2', 'f izq'], [3 * pi / 4, 5.7, 'período π'], [5, 3.2, 'línea media']], rot: 'Onda con línea media 3, amplitud 2 y período π' }),
      ejemplo: {
        t: `Leer ${'<i>y</i>'} = 4 ${sen}(3${x}) + 1`,
        pasos: [
          ['amplitud 4', 'El seno va de −1 a 1. Por 4, de −4 a 4.'],
          ['de −3 a 5', 'Sumar 1 sube todo: la línea media es 1.'],
          [`3 · período = 2π`, `La onda termina cuando ${m(`3${x}`)} aumentó 2π.`],
          [`período ${fr('2π', 3)}`, 'Entran 3 ondas donde había una.']
        ]
      },
      cuidado: `En ${m(`${sen}(2${x} − π)`)} el corrimiento no es π. Sacá factor común: ${m(`2(${x} − ${fr('π', 2)})`)}. La onda se corre ${m(fr('π', 2))}.`,
      videos: [['cambiar-la-onda', 'Cuatro ondas donde había una']],
      ej: [
        {
          tipo: 'num', ini: [3, 2, 4], rnd: () => [azar(2, 9), azar(2, 6), azar(-6, 9) || 2],
          make: (a, b, d) => ({
            q: `¿Cuál es el máximo y cuál el mínimo de ${m(`<i>y</i> = ${onda(a, b, d)}`)}?`, r: [d + a, d - a], rot: ['Máximo', 'Mínimo'],
            pistas: ['¿Entre qué valores va el seno?', `Multiplicá por ${a} y después ${d < 0 ? 'restá' : 'sumá'} ${abs(d)}.`],
            err: [[[a, -a], `Falta la línea media: ${n(d)}.`], [[d + 1, d - 1], `Falta la amplitud: el seno está multiplicado por ${a}.`]],
            por: `Desde la línea media, ${n(d)}, sube ${a} y baja ${a}: ${n(d + a)} y ${n(d - a)}.`
          })
        },
        {
          tipo: 'num', ini: [8], rnd: () => [azar(3, 12)],
          make: b => ({
            q: `¿Cuál es el período de ${m(`${cos}(${b}${x})`)}? Escribí la fracción que multiplica a π.`, r: F(2, b),
            pistas: [`¿Cuánto tiene que aumentar ${m(`${b}${x}`)} para completar una vuelta?`, `${m(`${b} · período = 2π`)}.`],
            err: [[F(2 * b, 1), `Con un ${b} adentro la onda se acorta, no se alarga.`], [F(1, b), 'La vuelta entera es 2π, no π.']],
            por: `${m(`${fr('2π', b)}`)}: entran ${b} ondas donde había una.`
          })
        },
        {
          tipo: 'num', ini: [11, 3], rnd: () => { const d = azar(-2, 12); return [d + azar(2, 9), d]; },
          make: (M, k) => ({
            q: `Una onda tiene máximo ${M} y mínimo ${n(k)}. ¿Cuáles son su amplitud y su línea media?`, r: [(M - k) / 2, (M + k) / 2], rot: ['Amplitud', 'Línea media'],
            pistas: ['La línea media está justo en el medio.', 'La amplitud es la mitad de la distancia entre los dos.'],
            err: [[[M - k, (M + k) / 2], 'La amplitud es la mitad de esa distancia.'], [[(M + k) / 2, (M - k) / 2], 'Están al revés.']],
            por: `Amplitud: ${m(`${fr(`${M} − ${p(k)}`, 2)} = ${n((M - k) / 2)}`)}. Línea media: ${m(`${fr(`${M} + ${p(k)}`, 2)} = ${n((M + k) / 2)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [3], rnd: () => [azar(3, 9)],
          make: b => ({
            q: `¿Cuánto se corre a la derecha ${m(`${sen}(${b}${x} − π)`)} respecto de ${m(`${sen}(${b}${x})`)}?`, ok: 2, ops: ['π', m(`${b}π`), m(fr('π', b))],
            pistas: ['¿Dónde vale 0 lo de adentro?', `Resolvé ${m(`${b}${x} − π = 0`)}.`],
            err: [[0, `Con ${m(`${x} = π`)}, lo de adentro da ${b - 1}π, no 0.`], [1, `Se divide por ${b}, no se multiplica.`]],
            por: `${m(`${b}(${x} − ${fr('π', b)})`)}: lo de adentro vale 0 en ${m(fr('π', b))}.`
          })
        },
        {
          tipo: 'txt', q: `Alguien dice que ${m(`3 ${sen}${x}`)} y ${m(`${sen}(3${x})`)} son iguales. Mostrale que no.`,
          modelo: `Cuando x es π/2, 3 sen x vale 3 y sen (3x) vale −1. La primera tiene amplitud 3 y período 2π. La segunda tiene amplitud 1 y período 2π/3.`,
          mirar: ['Compara las dos en un valor o compara amplitudes y períodos.', 'Dice qué hace el 3 en cada lugar.']
        }
      ]
    },
    {
      id: 'suma', t: 'Seno y coseno de sumas y diferencias', sec: 'Sección 6', pag: '48 a 50', antes: ['seno'],
      meta: 'Usar las fórmulas del seno y el coseno con sumas y restas de ángulos.',
      esencial: [
        ['El seno de una suma no es, en general, la suma de los senos.', 'Con 30° y 60°: el seno de 90° es 1, pero los senos suman casi 1,37.'],
        [`${m(`${sen}(${al} + ${be})`)} mezcla senos y cosenos.`, `Es ${m(`${sen}${al} ${cos}${be} + ${cos}${al} ${sen}${be}`)}.`],
        [`${m(`${cos}(${al} − ${be})`)} junta cosenos con cosenos y senos con senos.`, `Es ${m(`${cos}${al} ${cos}${be} + ${sen}${al} ${sen}${be}`)}. Con una resta de ángulos queda un más.`],
        ['Si los dos ángulos son iguales, sale el seno del doble.', `${m(`${sen}(2${al}) = 2 ${sen}${al} ${cos}${al}`)}.`]
      ],
      fig: () => giro(75, { rectas: [[0, 0, Math.cos(pi / 7), Math.sin(pi / 7), ''], [Math.cos(pi / 7), Math.sin(pi / 7), Math.cos(75 * pi / 180), Math.sin(75 * pi / 180), 'gr']], puntos: [[Math.cos(75 * pi / 180), Math.sin(75 * pi / 180), 'α', 8, -6], [Math.cos(pi / 7), Math.sin(pi / 7), 'β', 9, 0]], textos: [[.35, .36, 'α − β'], [.8, .8, 'd']], rot: 'Dos puntos de la circunferencia, en los ángulos α y β. El ángulo entre los radios es α − β' }),
      ejemplo: {
        t: 'Valor exacto de sen 105°',
        pasos: [
          ['105° = 60° + 45°', 'Lo armamos con ángulos conocidos.'],
          [`${sen}60° ${cos}45° + ${cos}60° ${sen}45°`, 'Fórmula del seno de una suma.'],
          [`${fr(raiz(3), 2)} · ${fr(raiz(2), 2)} + ${fr(1, 2)} · ${fr(raiz(2), 2)}`, 'Reemplazamos.'],
          [`${fr(`${raiz(6)} + ${raiz(2)}`, 4)} ≈ 0,966`, 'Control: es lo que da la calculadora en grados.']
        ]
      },
      cuidado: `En ${m(`${cos}(${al} − ${be})`)} el signo del medio es +, aunque los ángulos se resten. Controlá con ${m(`${al} = ${be}`)}: tiene que dar 1.`,
      videos: [['coseno-de-una-diferencia', 'Un segmento, dos cuentas']],
      ej: [
        {
          tipo: 'num', ini: [3, 4, 5, 5, 12, 13], rnd: () => { const T = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]]; let a, b; do { a = T[azar(0, 4)]; b = T[azar(0, 4)]; } while (a[2] === b[2]); return [...a, ...b]; },
          make: (a, b, c, d, e, f) => ({
            q: `Dos ángulos agudos cumplen ${m(`${sen}${al} = ${fr(a, c)}`)}, ${m(`${cos}${al} = ${fr(b, c)}`)}, ${m(`${sen}${be} = ${fr(d, f)}`)} y ${m(`${cos}${be} = ${fr(e, f)}`)}. Calculá ${m(`${sen}(${al} + ${be})`)}.`, r: F(a * e + b * d, c * f),
            pistas: ['Es seno por coseno más coseno por seno.', m(`${fr(a, c)} · ${fr(e, f)} + ${fr(b, c)} · ${fr(d, f)}`)],
            err: [[F(a * f + d * c, c * f), 'Sumaste los senos. El seno de una suma no es, en general, la suma de los senos.'], [F(b * e + a * d, c * f), `Esa es la cuenta de ${m(`${cos}(${al} − ${be})`)}.`]],
            por: `${m(`${fr(a * e, c * f)} + ${fr(b * d, c * f)} = ${fr(a * e + b * d, c * f)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [7, 24, 25], rnd: () => { const T = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]]; return T[azar(0, 7)]; },
          make: (a, b, c) => ({
            q: `Un ángulo agudo tiene seno ${m(fr(a, c))} y coseno ${m(fr(b, c))}. ¿Cuál es el seno del doble?`, r: F(2 * a * b, c * c),
            pistas: [`Usá la fórmula de la suma con ${m(`${be} = ${al}`)}.`, 'Es 2 por el seno por el coseno.'],
            err: [[F(2 * a, c), 'Duplicaste el seno. Duplicar el ángulo no duplica el seno.'], [F(a * b, c * c), 'Falta el 2: hay dos productos iguales.']],
            por: `${m(`2 · ${fr(a, c)} · ${fr(b, c)} = ${fr(2 * a * b, c * c)}`)}.`
          })
        },
        {
          tipo: 'op', ini: [70, 25], rnd: () => { const b = azar(2, 7) * 5; return [b + azar(4, 10) * 5, b]; },
          make: (a, b) => ({
            q: `¿A qué es igual ${m(`${cos}${a}° ${cos}${b}° + ${sen}${a}° ${sen}${b}°`)}?`, ok: 1, ops: [m(`${cos}${a + b}°`), m(`${cos}${a - b}°`), m(`${sen}${a + b}°`)],
            pistas: ['Junta cosenos con cosenos y senos con senos.', '¿De qué fórmula es el lado derecho?'],
            err: [[0, 'Esa llevaría un signo menos en el medio.'], [2, 'El seno de una suma mezcla seno con coseno.']],
            por: `Es el coseno de la diferencia: ${m(`${a}° − ${b}° = ${a - b}°`)}.`
          })
        },
        {
          tipo: 'txt', q: `Comprobá con la fórmula que ${m(`${sen}(${x} + 2π) = ${sen}${x}`)}.`,
          modelo: 'sen (x + 2π) = sen x · cos 2π + cos x · sen 2π. El coseno de 2π es 1 y el seno es 0. Queda sen x · 1 + cos x · 0, que es sen x.',
          mirar: ['Usa la fórmula de la suma con 2π.', 'Reemplaza el coseno por 1 y el seno por 0.']
        }
      ]
    },
    {
      id: 'modelo', t: 'Modelos con funciones trigonométricas', sec: 'Sección 4', pag: '42 a 44', antes: ['onda'],
      meta: 'Escribir una onda a partir de un máximo, un mínimo y un período.',
      esencial: [
        ['El máximo y el mínimo dan la línea media y la amplitud.', 'La media es el promedio; la amplitud, la mitad de la diferencia.'],
        [`El período da el número de adentro: ${m(`B = ${fr('2π', 'período')}`)}.`, `Si se repite cada 24 horas, es ${m(`${fr('2π', 24)} = ${fr('π', 12)}`)}.`],
        ['Si empieza en un máximo, conviene el coseno: no hay que correrlo.', 'Si empieza en un mínimo, el coseno con un menos adelante. Si empieza en la media y sube, el seno.'],
        ['Controlá el modelo con un dato que no usaste.', 'Que algo se repita no asegura que sea una onda de seno.']
      ],
      fig: () => ejes({ ex: [0, 24, 6], ey: [0, 10, 2], alto: 160, curvas: [[u => 6 - 3 * Math.cos(pi * u / 12)]], rectas: [[0, 6, 24, 6, 'eje']], puntos: [[0, 3, '', 9, -8], [12, 9, 'máximo', 0, -9], [24, 3, '']], nx: 't', rot: 'Onda que empieza en un mínimo de 3 a las 0, llega a 9 a las 12 y vuelve a 3 a las 24' }),
      ejemplo: {
        t: 'Una pileta climatizada está a 24 °C a las 0, sube hasta 30 °C a las 12 y vuelve a 24 °C a las 24. Escribir la temperatura.',
        pasos: [
          [`${fr('30 + 24', 2)} = 27`, 'Línea media.'],
          [`${fr('30 − 24', 2)} = 3`, 'Amplitud.'],
          [`B = ${fr('2π', 24)} = ${fr('π', 12)}`, 'Se repite cada 24 horas.'],
          ['empieza en un mínimo', 'Coseno con un menos adelante.'],
          [`27 − 3 ${cos}(${fr('π', 12)} t)`, `Control: a las 12, ${m(`27 − 3 · (−1) = 30`)}.`]
        ]
      },
      cuidado: 'De un mínimo al máximo siguiente hay medio período, no uno entero. Si tarda 5 horas en ir del más bajo al más alto, el período es 10.',
      videos: [['armar-la-onda', 'Armar una onda con tres datos']],
      ej: [
        {
          tipo: 'num', ini: [9, 21], rnd: () => { const a = azar(1, 10); return [a, a + 2 * azar(2, 9)]; },
          make: (k, M) => ({
            q: `El nivel de un río oscila entre ${k} m y ${M} m. ¿Qué línea media y qué amplitud tiene el modelo?`, r: [(k + M) / 2, (M - k) / 2], rot: ['Línea media', 'Amplitud'],
            pistas: ['¿Qué número está justo en el medio?', `Desde ahí, ¿cuánto falta para llegar a ${M}?`],
            err: [[[(k + M) / 2, M - k], 'La amplitud se mide desde la línea media: es la mitad.'], [[(M - k) / 2, (k + M) / 2], 'Están al revés.']],
            por: `${m(`${fr(`${k} + ${M}`, 2)} = ${(k + M) / 2}`)} y ${m(`${fr(`${M} − ${k}`, 2)} = ${(M - k) / 2}`)}.`
          })
        },
        {
          tipo: 'num', ini: [5], rnd: () => [azar(3, 20)],
          make: d => ({
            q: `Un juguete colgado de un resorte tarda ${d} segundos en ir de lo más alto a lo más bajo. ¿Cuál es el período?`, r: 2 * d, u: 'segundos',
            pistas: ['El período termina cuando vuelve a estar en lo más alto.', 'Bajar es la mitad del recorrido.'],
            err: [[d, 'Eso es medio período: todavía tiene que volver a subir.']],
            por: `Baja en ${d} y sube en otros ${d}: ${m(`2 · ${d} = ${2 * d}`)}.`
          })
        },
        {
          tipo: 'op', ini: [8, 5, 12], rnd: () => { const d = azar(6, 20); return [d, azar(2, 5), elegir(6, 10, 12, 16)]; },
          make: (d, a, T) => ({
            q: `Una cantidad empieza en su máximo, ${d + a}, baja hasta ${d - a} y se repite cada ${T} horas. ¿Qué modelo sirve?`, ok: 0, ops: [m(`${d} + ${a} ${cos}(${fr('2π', T)} t)`), m(`${d} + ${a} ${sen}(${fr('2π', T)} t)`), m(`${d} + ${a} ${cos}(${T} t)`)],
            pistas: [`Reemplazá ${m('t = 0')} en cada uno.`, `Tiene que dar ${d + a} en 0 y otra vez en ${T}.`],
            err: [[1, `En ${m('t = 0')} da ${d}: ese empieza en la línea media.`], [2, `El número de adentro es ${m(fr('2π', T))}, no el período.`]],
            por: `En 0 el coseno vale 1: da ${d + a}. Y se repite cuando ${m(`${fr('2π', T)} t = 2π`)}, o sea, en ${T}.`
          })
        },
        {
          tipo: 'num', ini: [12, 4, 8], rnd: () => { const a = azar(1, 4) * 2; return [a + azar(3, 12), a, elegir(6, 12, 18, 24)]; },
          make: (d, a, T) => ({
            q: `El modelo de una marea es ${m(`${d} + ${a} ${cos}(${fr('2π', T)} t)`)}, con t en horas. ¿Cuánto da en ${m(`t = ${n(T / 2)}`)}?`, r: d - a,
            pistas: ['Reemplazá t y simplificá lo de adentro.', `Queda ${m(`${cos}π`)}.`],
            err: [[d + a, 'Ese es el valor en 0. Pasó medio período.'], [d, 'Por la línea media pasa después de un cuarto de período.']],
            por: `${m(`${cos}π = −1`)}, así que ${m(`${d} − ${a} = ${d - a}`)}. Es el mínimo.`
          })
        },
        {
          tipo: 'txt', q: 'Un modelo coincide con el máximo y con el mínimo que se midieron. ¿Alcanza para confiar en que es una onda de seno? ¿Qué otro dato pedirías?',
          modelo: 'No alcanza: el modelo se armó con esos datos, así que va a coincidir. También una línea recta que baja y sube pasaría por los dos. Pediría una medición en el medio, entre el máximo y la línea media, y la compararía con lo que da la fórmula.',
          mirar: ['Dice que esos datos ya se usaron para armarlo.', 'Propone un dato intermedio.']
        }
      ]
    },
    {
      id: 'ecuaciones', t: 'Ecuaciones trigonométricas', sec: 'Sección 5', pag: '44 a 47', antes: ['onda'],
      meta: 'Encontrar todas las soluciones de una ecuación con seno o coseno.',
      esencial: [
        ['Primero buscá las soluciones de una vuelta. Después agregá las vueltas enteras.', `Se escribe ${m('+ 2kπ')}, con k entero.`],
        ['Si c está entre −1 y 1, hay dos por vuelta.', 'Si es 1 o −1, una sola. Afuera, ninguna.'],
        ['La calculadora da una sola.', 'La otra sale por simetría.'],
        ['Para el coseno, la otra es la opuesta.', `Si ${m('0,8')} es solución, ${m('−0,8')} también.`],
        [`Para el seno, la otra es ${m(`π − ${x}`)}.`, 'Está a la misma altura, del otro lado.']
      ],
      fig: () => ejes({ ex: [0, 4 * pi, pi, enPi], ey: [-1, 1, 1], alto: 110, curvas: [[Math.sin]], rectas: [[0, .5, 4 * pi, .5, 'eje']], puntos: [pi / 6, 5 * pi / 6, 13 * pi / 6, 17 * pi / 6].map(v => [v, .5]), nx: 'x', rot: 'El seno en dos vueltas, cortado por una recta horizontal en cuatro puntos' }),
      ejemplo: {
        t: `Todas las soluciones de ${sen}${x} = 0,5`,
        pasos: [
          [`${x} = ${fr('π', 6)}`, 'Un ángulo conocido, de 30°. Es el que da la calculadora.'],
          [`π − ${fr('π', 6)} = ${fr('5π', 6)}`, 'El que está a la misma altura, del otro lado.'],
          [`${fr('π', 6)} + 2kπ`, 'Las vueltas enteras desde el primero.'],
          [`${fr('5π', 6)} + 2kπ`, 'Y desde el segundo. Con k entero, están todas.']
        ]
      },
      cuidado: `No alcanza con sumarle vueltas a la que da la calculadora. En ${m(`${sen}${x} = 0,5`)} se pierde ${m(fr('5π', 6))} y todas las que salen de ahí.`,
      videos: [['infinitas-soluciones', 'Dos por vuelta, sin final']],
      ej: [
        {
          tipo: 'op', ini: [1, 0.7], rnd: () => { const t = azar(0, 2); return [t, t === 0 ? azar(1, 9) / 10 * elegir(1, -1) : t === 1 ? elegir(1, -1) : azar(11, 19) / 10 * elegir(1, -1)]; },
          make: (t, v) => { if (t === 1 && Math.abs(v) !== 1) t = 0; const M = ['La recta corta la onda en dos puntos por vuelta.', 'La recta toca la onda solo en su punto más alto o más bajo.', 'El seno nunca pasa de 1 ni baja de −1.']; return {
            q: `¿Cuántas soluciones por vuelta tiene ${m(`${sen}${x} = ${n(v)}`)}?`, ok: t, ops: ['Dos', 'Una', 'Ninguna'],
            pistas: ['¿Entre qué valores va el seno?', `Imaginá una recta horizontal a la altura ${n(v)}.`],
            err: [0, 1, 2].filter(i => i !== t).map(i => [i, M[t]]), por: M[t]
          }; }
        },
        {
          tipo: 'num', ini: [2, 9], rnd: () => { const b = elegir(5, 7, 8, 9, 10); let a; do a = azar(1, b - 1); while (mcd(a, b) > 1 || 2 * a === b); return [a, b]; },
          make: (a, b) => ({
            q: `${m(pf(a, b))} es una solución de una ecuación ${m(`${cos}${x} = c`)}. ¿Cuál es la otra entre 0 y 2π? Escribí la fracción que multiplica a π.`, r: F(2 * b - a, b),
            pistas: ['El coseno es la abscisa. ¿Qué otro punto tiene la misma?', `Es el opuesto, ${m(`−${pf(a, b)}`)}. Sumale una vuelta.`],
            err: [[F(b - a, b), 'Esa tiene el mismo seno. El coseno es la abscisa.'], [F(b + a, b), 'Ese punto es el opuesto: su coseno cambia de signo.'], [F(-a, b), 'Es la opuesta, pero se pide entre 0 y 2π. Sumale 2π.']],
            por: `${m(`2π − ${pf(a, b)} = ${pf(2 * b - a, b)}`)}.`
          })
        },
        {
          tipo: 'num', ini: [0.62], rnd: () => [azar(15, 95) / 100],
          make: c => ({
            q: `Resolvé ${m(`${sen}${x} = ${n(c)}`)} entre 0 y 2π, con la calculadora en radianes. Redondeá a dos decimales.`, r: [red(Math.asin(c), 2), red(pi - Math.asin(c), 2)], rot: ['La menor', 'La mayor'],
            pistas: ['La calculadora da la menor.', `La otra es ${m(`π − ${x}`)}, con π cerca de 3,1416. Redondeá al final.`],
            err: [[[red(Math.asin(c), 2), red(2 * pi - Math.asin(c), 2)], 'Esa segunda sirve para el coseno. Para el seno es π menos la primera.'], [[red(Math.asin(c), 2), red(pi + Math.asin(c), 2)], 'Ese punto está abajo: tiene el seno opuesto.'], [[red(Math.asin(c) * 180 / pi, 2), red(180 - Math.asin(c) * 180 / pi, 2)], 'Tu calculadora está en grados.']],
            por: `La calculadora da ${m(`${n(red(Math.asin(c), 2))}`)}. La otra es ${m(`π − ${n(red(Math.asin(c), 2))}`)}, cerca de ${n(red(pi - Math.asin(c), 2))}.`
          })
        },
        {
          tipo: 'num', ini: [3], rnd: () => [azar(2, 12)],
          make: k => ({
            q: `¿Cuántas soluciones tiene ${m(`${cos}${x} = 0,3`)} desde 0 hasta antes de ${m(`${2 * k}π`)}?`, r: 2 * k,
            pistas: [`¿Cuántas vueltas hay hasta ${2 * k}π?`, `Son ${k} vueltas, con dos soluciones en cada una.`],
            err: [[k, 'Hay dos soluciones por vuelta.'], [4 * k, 'Una vuelta es 2π, no π.'], [2, 'Esas son las de una sola vuelta.']],
            por: `${m(`${k} · 2 = ${2 * k}`)}.`
          })
        },
        {
          tipo: 'txt', q: `¿Por qué ${m(`${cos}${x} = 1`)} se puede escribir con una sola fórmula y ${m(`${cos}${x} = 0,3`)} necesita dos?`,
          modelo: 'El coseno vale 1 en un solo punto de la circunferencia, así que todas las soluciones están separadas por vueltas enteras: 2kπ. Con 0,3 hay dos puntos con esa abscisa, uno arriba y otro abajo, y cada uno arma su propia lista de vueltas.',
          mirar: ['Cuenta cuántos puntos de la circunferencia hay en cada caso.', 'Relaciona cada punto con una fórmula.']
        }
      ]
    },
    {
      id: 'tangente', t: 'La función tangente', sec: 'Sección 2.1', pag: '37 y 38', antes: ['ecuaciones'],
      meta: 'Leer el gráfico de la tangente: dónde no existe, cada cuánto se repite y qué signo tiene.',
      esencial: [
        [`${m(`tg ${x} = ${fr(sen + x, cos + x)}`)}.`, 'Es la pendiente de la recta que pasa por el centro y el punto.'],
        ['No existe donde el coseno vale 0.', `En ${m(fr('π', 2))} y después cada π. Ahí el gráfico tiene asíntotas verticales.`],
        ['Su período es π.', 'Media vuelta lleva el punto al lado opuesto, y la recta es la misma.'],
        ['Toma todos los valores reales.', 'No tiene máximo ni mínimo. Vale 0 donde el seno vale 0.'],
        ['Es positiva si el seno y el coseno tienen el mismo signo.', 'Primer y tercer cuadrante.']
      ],
      fig: () => ejes({ ex: [-2, 5, 0], ey: [-4, 4, 2], alto: 190, curvas: [[u => Math.abs(Math.cos(u)) < .05 ? NaN : Math.tan(u)]], rectas: [[-pi / 2, -4, -pi / 2, 4, 'eje'], [pi / 2, -4, pi / 2, 4, 'eje'], [3 * pi / 2, -4, 3 * pi / 2, 4, 'eje']], puntos: [[0, 0, ''], [pi, 0, 'π', 9, 16], [pi / 4, 1, '1', 10, 4]], textos: [[pi / 2 + .62, -3.7, 'π/2']], nx: 'x', rot: 'Gráfico de la tangente. Pasa por 0 y por π, y tiene asíntotas verticales en menos un medio de π, en un medio de π y en tres medios de π' }),
      ejemplo: {
        t: `¿Cuáles son los ${x} con tg ${x} = 1?`,
        pasos: [
          [`${sen}${x} = ${cos}${x}`, 'El cociente da 1 si los dos son iguales.'],
          [fr('π', 4), 'En el primer cuadrante, a 45°.'],
          [`${fr('π', 4)} + π = ${fr('5π', 4)}`, 'A media vuelta, el seno y el coseno son los dos negativos: el cociente también da 1.'],
          [`${fr('π', 4)} + <i>k</i>π`, `Todas las soluciones, con <i>k</i> entero.`]
        ]
      },
      cuidado: 'Con el seno se suma una vuelta entera, 2π. Con la tangente alcanza con media vuelta, π.',
      videos: [['cada-media-vuelta', 'La tangente es una pendiente']],
      ej: [
        {
          tipo: 'op', ini: [2], rnd: () => [azar(-3, 5)],
          make: k => { const M = [`Ahí el seno vale 0 y el coseno, ${k % 2 ? '−1' : '1'}: el cociente es 0.`, 'Ahí el coseno vale 0, y no se puede dividir por 0.']; return {
            q: `¿Cuánto vale la tangente en ${m(k === 0 ? '0' : pf(k, 1))}?`, ok: 0, ops: ['0', '1', 'No existe'],
            pistas: ['¿Dónde está el punto de la circunferencia?', '¿Cuánto valen ahí el seno y el coseno?'],
            err: [[1, 'La tangente es 1 cuando el seno y el coseno son iguales.'], [2, 'No existe donde el coseno vale 0. Ahí el que vale 0 es el seno.']], por: M[0]
          }; }
        },
        {
          tipo: 'num', ini: [0.6, 0.8], rnd: () => { const [a, b] = elegir([.6, .8], [.8, .6], [.96, .28], [.28, .96]); return [a * elegir(1, -1), b * elegir(1, -1)]; },
          make: (s, c) => ({
            q: `En un ángulo, el seno es ${n(s)} y el coseno, ${n(c)}. ¿Cuánto vale la tangente?`, r: F(Math.round(s * 100) / mcd(Math.round(Math.abs(s) * 100), Math.round(Math.abs(c) * 100)) * Math.sign(c), Math.round(Math.abs(c) * 100) / mcd(Math.round(Math.abs(s) * 100), Math.round(Math.abs(c) * 100))),
            pistas: ['Es el seno dividido por el coseno.', `¿Tienen el mismo signo? Entonces ${s * c > 0 ? 'da positivo' : 'mirá qué signo da'}.`],
            err: [[c / s, 'Está al revés: el seno va arriba.'], [-s / c, 'Revisá el signo del cociente.']],
            por: `${m(`${fr(s, c)} = ${s * c < 0 ? '−' : ''}${simple(Math.round(Math.abs(s) * 100), Math.round(Math.abs(c) * 100))}`)}.`
          })
        },
        {
          tipo: 'num', ini: [3], rnd: () => [azar(2, 9)],
          make: k => ({
            q: `¿Cuántas veces vale ${k} la tangente entre 0 y 2π?`, r: 2,
            pistas: ['¿Cuál es el período de la tangente?', 'En cada período toma cada valor una sola vez.'],
            err: [[1, 'Eso pasa en un período, que mide π. Entre 0 y 2π entran dos.'], [0, 'La tangente toma todos los valores reales, también los mayores que 1.']],
            por: `Una vez en cada período. Entre 0 y 2π hay dos períodos.`
          })
        },
        {
          tipo: 'op', ini: [1, 0], rnd: () => [azar(0, 3), azar(0, 1)],
          make: (c, j) => { const T_ = [['entre 0 y un cuarto de vuelta', 1, 1], ['entre un cuarto y media vuelta', 1, -1], ['entre media vuelta y tres cuartos', -1, -1], ['entre tres cuartos y una vuelta entera', -1, 1]][c], ok = T_[1] === T_[2] ? 0 : 1, sg = v => v > 0 ? 'positivo' : 'negativo'; return {
            q: `${j ? 'Un punto gira' : 'Un ángulo está'} ${T_[0]}. ¿Qué signo tiene su tangente?`, ok, ops: ['Positivo', 'Negativo', 'Vale 0'],
            pistas: ['¿Qué signo tienen ahí el seno y el coseno?', 'Dividir dos números de igual signo da positivo.'],
            err: [[1 - ok, `El seno es ${sg(T_[1])} y el coseno, ${sg(T_[2])}.`], [2, 'Vale 0 solo sobre el eje horizontal.']],
            por: `El seno es ${sg(T_[1])} y el coseno, ${sg(T_[2])}: el cociente es ${ok ? 'negativo' : 'positivo'}.`
          }; }
        },
        {
          tipo: 'txt', q: 'El seno y el coseno se repiten cada 2π. ¿Por qué la tangente se repite cada π?',
          modelo: 'Al sumar π, el punto pasa al lado opuesto de la circunferencia. El seno y el coseno cambian los dos de signo, y el cociente queda igual. También se ve con la recta: el punto y su opuesto están en la misma recta, que tiene una sola pendiente.',
          mirar: ['Dice que los dos cambian de signo.', 'O usa que la recta por el centro es la misma.']
        }
      ]
    }
  ],

  diag: [
    { t: 'radian', q: '¿Cuánto es 45° en radianes?', ok: 2, ops: [m(fr('π', 2)), m(fr('π', 8)), m(fr('π', 4))], err: { 0: 'Eso son 90°. 45° es la cuarta parte de 180°.', 1: 'π es media vuelta: 45° es la cuarta parte de 180°, no la octava.' } },
    { t: 'radian', q: 'Un arco mide 12 cm y el radio, 4 cm. ¿Cuánto mide el ángulo?', ok: 0, ops: ['3 radianes', '48 radianes', '3°'], err: { 1: 'Se divide el arco por el radio, no se multiplica.', 2: 'Arco sobre radio da radianes, no grados.' } },
    { t: 'seno', q: '¿Cuánto vale cos π?', ok: 1, ops: ['0', '−1', '1'], err: { 0: 'Ese es el seno. El coseno es la abscisa del punto.', 2: 'Después de media vuelta el punto está del lado izquierdo.' } },
    { t: 'seno', q: `Si ${m(`${sen}${x} = 0,8`)}, ¿cuánto vale ${m(`${sen}(−${x})`)}?`, ok: 2, ops: ['0,8', '0,2', '−0,8'], err: { 0: 'Eso le pasa al coseno. La altura cambia de signo.', 1: 'Recorrer para el otro lado lleva a la altura opuesta.' } },
    { t: 'onda', q: `¿Cuál es el máximo de ${m(`3 ${sen}(5${x}) + 2`)}?`, ok: 1, ops: ['3', '5', '17'], err: { 0: 'Esa es la amplitud. Ahora hay que sumar la línea media.', 2: 'El 5 cambia el período, no la altura.' } },
    { t: 'onda', q: `¿Cuál es el período de ${m(`${sen}(4${x})`)}?`, ok: 0, ops: [m(fr('π', 2)), m('8π'), m('2π')], err: { 1: 'El 4 acorta la onda: se divide, no se multiplica.', 2: 'Ese es el del seno sin el 4.' } },
    { t: 'suma', q: `¿A qué es igual ${m(`${sen}(${al} + ${be})`)}?`, ok: 1, ops: [m(`${sen}${al} + ${sen}${be}`), m(`${sen}${al} ${cos}${be} + ${cos}${al} ${sen}${be}`), m(`${sen}${al} ${sen}${be}`)], err: { 0: 'Probá con 90° y 90°: daría 2, y un seno no pasa de 1.', 2: 'Hay que mezclar senos y cosenos.' } },
    { t: 'suma', q: `Un ángulo tiene seno 0,6 y coseno 0,8. ¿Cuál es el seno del doble?`, ok: 0, ops: ['0,96', '1,2', '0,48'], err: { 1: 'Un seno no pasa de 1. Duplicar el ángulo no duplica el seno.', 2: 'Ahora hay que multiplicar por 2.' } },
    { t: 'modelo', q: 'Una cantidad va de 10 a 18 y vuelve. ¿Qué amplitud tiene la onda?', ok: 2, ops: ['8', '14', '4'], err: { 0: 'Esa es la distancia entera. La amplitud es la mitad.', 1: 'Esa es la línea media.' } },
    { t: 'modelo', q: 'Algo se repite cada 6 horas. ¿Qué número multiplica a t adentro del coseno?', ok: 1, ops: ['6', m(fr('π', 3)), m('12π')], err: { 0: 'Ese es el período. Adentro va 2π dividido el período.', 2: 'Hay que dividir 2π por 6, no multiplicar.' } },
    { t: 'ecuaciones', q: `¿Cuántas soluciones tiene ${m(`${sen}${x} = 0,4`)} en todos los reales?`, ok: 0, ops: ['Infinitas', 'Dos', 'Una'], err: { 1: 'Esas son las de una vuelta. En cada vuelta se repiten.', 2: 'La calculadora da una, pero hay otra a la misma altura, y además se repiten.' } },
    { t: 'ecuaciones', q: `La calculadora dice que 1,2 es solución de ${m(`${cos}${x} = c`)}. ¿Cuál es otra?`, ok: 2, ops: [m('π − 1,2'), m('π + 1,2'), '−1,2'], err: { 0: 'Esa tiene el mismo seno, no el mismo coseno.', 1: 'Ese punto está del otro lado: su coseno es el opuesto.' } },
    { t: 'tangente', q: `¿Por qué la tangente no existe en ${m(fr('π', 2))}?`, ok: 1, ops: ['Porque ahí el seno vale 0', 'Porque ahí el coseno vale 0', 'Porque su valor es muy grande'], err: { 0: 'Ahí el seno vale 1. El que vale 0 es el coseno.', 2: 'Cerca crece sin tope, pero justo ahí no hay valor: no se divide por 0.' } },
    { t: 'tangente', q: '¿Cada cuánto se repite la tangente?', ok: 0, ops: ['Cada π', 'Cada 2π', 'No se repite'], err: { 1: 'También se cumple cada 2π, pero se repite antes: a media vuelta la recta es la misma.', 2: 'Media vuelta después, la recta por el centro es la misma.' } }
  ],

  examen: [
    {
      temas: ['radian'], q: ['', ['Pasá 150° a radianes.', `Pasá ${m(fr('7π', 12))} a grados.`, 'Un riego gira 1,5 radianes y llega a 8 m. ¿Qué arco recorre la punta del chorro y qué área moja?']],
      res: [`<b>a)</b> ${m(`${fr(150, 180)} π = ${fr('5π', 6)}`)}.`, `<b>b)</b> ${m('180 ÷ 12 = 15')} y ${m('15 · 7 = 105')}. Son 105°.`, `<b>c)</b> Arco: ${m('1,5 · 8 = 12')} m. Área: ${m(`${fr('1,5 · 64', 2)} = 48`)} m².`],
      si: 'Usa las fórmulas del arco y del sector con el ángulo en radianes.', no: 'Usar π = 360°.'
    },
    {
      temas: ['seno'], q: [`De un ángulo ${x} se sabe que ${m(`${sen}${x} = 0,6`)} y que está entre 0 y ${m(fr('π', 2))}.`, [`¿Cuánto valen ${m(`${sen}(π − ${x})`)}, ${m(`${sen}(−${x})`)} y ${m(`${sen}(${x} + 2π)`)}?`, `¿Cuánto vale ${m(`${cos}${x}`)}? ¿Y ${m(`${cos}(−${x})`)}?`]],
      res: ['<b>a)</b> 0,6; −0,6 y 0,6.', `<b>b)</b> El seno y el coseno son catetos de un triángulo de hipotenusa 1: ${m('1 − 0,36 = 0,64')}. El coseno es 0,8, y el del opuesto también.`],
      si: 'Justifica con la posición del punto en la circunferencia.', no: 'Decir que el coseno del opuesto es −0,8.'
    },
    {
      temas: ['onda'], q: [`<i>y</i> = 5 ${m(`${cos}(2${x})`)} − 1`, ['Indicá amplitud, período, línea media, máximo y mínimo.', 'Dibujá una onda completa desde 0.']],
      res: ['<b>a)</b> Amplitud 5, período π, línea media −1, máximo 4 y mínimo −6.', `<b>b)</b> Empieza en el máximo (0; 4), corta la línea media en ${m(fr('π', 4))}, llega al mínimo en ${m(fr('π', 2))}, vuelve a la media en ${m(fr('3π', 4))} y al máximo en π.`],
      si: 'Marca los cinco puntos y respeta el período.', no: 'Decir que el período es 4π.'
    },
    {
      temas: ['modelo'], q: ['En una cámara, la temperatura oscila entre 2 °C y 8 °C. A las 0 está en 8 °C y vuelve a 8 °C cada 10 horas.', ['Escribí un modelo.', '¿A qué hora está por primera vez en 2 °C? ¿Y en 5 °C?']],
      res: [`<b>a)</b> Línea media 5, amplitud 3, ${m(`B = ${fr('2π', 10)} = ${fr('π', 5)}`)}. Empieza en el máximo: ${m(`5 + 3 ${cos}(${fr('π', 5)} t)`)}.`, '<b>b)</b> En 2 °C a la mitad del período, a las 5. En 5 °C, que es la línea media, al cuarto del período: a las 2 y media.'],
      si: 'Elige el coseno porque empieza en un máximo.', no: 'Usar 10 como número de adentro.'
    },
    {
      temas: ['ecuaciones'], q: ['', [`Escribí todas las soluciones de ${m(`2 ${cos}${x} = 1`)}.`, `¿Tiene solución ${m(`${sen}${x} − 3 = 0`)}?`, `Resolvé ${m(`${sen}${x} = −1`)} en los reales.`]],
      res: [`<b>a)</b> ${m(`${cos}${x} = 0,5`)}: ${m(`${fr('π', 3)} + 2kπ`)} y ${m(`−${fr('π', 3)} + 2kπ`)}, con k entero.`, `<b>b)</b> No: el seno tendría que valer 3.`, `<b>c)</b> Una por vuelta: ${m(`${fr('3π', 2)} + 2kπ`)}, con k entero.`],
      si: 'Da las dos familias en a y explica por qué en c alcanza con una.', no: `Contestar solo ${m(`${x} = ${fr('π', 3)}`)}.`
    },
    {
      temas: ['suma'], q: ['', ['Calculá el valor exacto de sen 165° como 120° + 45°.', `¿Es verdad que ${m(`${sen}(2${x}) = 2 ${sen}${x}`)}? Mostralo con un valor.`]],
      res: [`<b>a)</b> ${m(`${sen}120° ${cos}45°`)} + ${m(`${cos}120° ${sen}45°`)}, que es ${m(`${fr(raiz(3), 2)} · ${fr(raiz(2), 2)} − ${fr(1, 2)} · ${fr(raiz(2), 2)} = ${fr(`${raiz(6)} − ${raiz(2)}`, 4)}`)}, cerca de 0,259. El coseno de 120° es negativo.`, `<b>b)</b> No. Con 90°, el primero es ${m(`${sen}180°`)}, que vale 0, y el segundo vale 2. La fórmula es ${m(`2 ${sen}${x} ${cos}${x}`)}.`],
      si: 'Usa el signo del coseno de 120° y da un contraejemplo.', no: 'Sumar los senos.'
    }
  ]
};
})();

// Resumen: [nombre, la idea en palabras, ejemplo, en general (con letras), aclaración]; '' si no hace falta. Entre llaves, matemática; <br> separa renglones.
CAPS[3].resumen = {
  radian: [
    ['Qué es un radián', 'Contá cuántas veces entra el radio en el arco. Ese número es el ángulo en radianes.', 'Arco de 12 cm y radio de 4 cm: {[12/4] = 3} radianes.', '{θ = [arco/radio]}', ''],
    ['De grados a radianes', 'Media vuelta son 180° y también π. Fijate qué parte de 180° es tu ángulo.', '60° es la tercera parte: {[π/3]}. Y {[π/5]} es {[180/5] = 36} grados.', '180° = {π}', ''],
    ['Arco y sector', 'En radianes, el arco es el ángulo por el radio.', 'Con 2 radianes y 5 cm de radio: {2 · 5 = 10} cm.', 'arco = {θ · r}<br>área del sector = {[θ · r^2/2]}', 'Solo vale si el ángulo está en radianes.']
  ],
  seno: [
    ['Altura y abscisa', 'Un punto gira sobre una circunferencia de radio 1. Su altura es el seno; lo que está a la derecha o a la izquierda, el coseno.', 'Con un cuarto de vuelta está arriba de todo: el seno es 1 y el coseno, 0.', '{−1 ≤ sen x ≤ 1}<br>{−1 ≤ cos x ≤ 1}', ''],
    ['Se repite cada vuelta', 'Si el punto da una vuelta más, vuelve al mismo lugar.', '', '{sen (x + 2π) = sen x}<br>{cos (x + 2π) = cos x}', 'Ese {2π} se llama período.'],
    ['Girar para el otro lado', 'El punto queda en espejo: misma abscisa, altura opuesta.', '', '{cos (−x) = cos x}<br>{sen (−x) = −sen x}', ''],
    ['Dos puntos a la misma altura', 'El otro ángulo con el mismo seno es lo que le falta a π.', '', '{sen (π − x) = sen x}', '']
  ],
  onda: [
    ['Cuánto sube y baja', 'El número de adelante es la amplitud. El que se suma al final es la línea media.', 'En {2 sen (2x) + 3}, va de {3 − 2 = 1} a {3 + 2 = 5}.', 'En {A sen (B(x − C)) + D}:<br>máximo {D + A}, mínimo {D − A}', 'La amplitud es la mitad de la distancia entre máximo y mínimo.'],
    ['Cada cuánto se repite', 'Dividí {2π} por el número que multiplica a la {x}.', 'En {sen (2x)} es {[2π/2] = π}.', 'período = {[2π/B]}', 'Más grande adentro, onda más corta.'],
    ['Dónde empieza', 'Buscá dónde lo de adentro vale 0.', 'En {sen (2x − π)} es en {x = [π/2]}, no en {π}.', '', '']
  ],
  suma: [
    ['Seno de una suma', 'Seno por coseno, más coseno por seno.', 'sen 105° sale con 60° y 45°.', '{sen (α + β) = sen α cos β + cos α sen β}', 'No es, en general, la suma de los senos.'],
    ['Coseno de una diferencia', 'Coseno por coseno, más seno por seno.', 'Con 90° y 30°: {0 · cos 30° + 1 · sen 30° = 0,5}. Y {cos 60° = 0,5}.', '{cos (α − β) = cos α cos β + sen α sen β}', 'Los ángulos se restan, pero en el medio va un más.'],
    ['Seno del doble', 'Es la fórmula de la suma con los dos ángulos iguales.', 'Seno 0,6 y coseno 0,8: {2 · 0,6 · 0,8 = 0,96}.', '{sen (2α) = 2 sen α cos α}', '']
  ],
  modelo: [
    ['De los datos a la onda', 'El promedio entre máximo y mínimo es la línea media. La mitad de la diferencia es la amplitud. El número de adentro es {2π} dividido el período.', 'De 3 a 9, cada 24 horas: media 6, amplitud 3, adentro {[2π/24] = [π/12]}.', '{D = [M + m/2]}, {A = [M − m/2]}<br>con máximo {M} y mínimo {m}', 'Del mínimo al máximo hay medio período.'],
    ['Seno o coseno', 'Mirá dónde empieza. En el máximo: coseno. En el mínimo: coseno con un menos adelante. En la media y subiendo: seno.', 'Si empieza en el mínimo: {6 − 3 cos ([π/12] t)}. En {t = 0} da {6 − 3 = 3}.', '', '']
  ],
  ecuaciones: [
    ['Cuántas hay en una vuelta', 'Dos si el número está entre −1 y 1. Una si es justo 1 o −1. Ninguna si está afuera.', '{sen x = 0,5} tiene dos. {sen x = 3}, ninguna.', '', ''],
    ['Encontrar la otra', 'La calculadora da una. Para el coseno, la otra es la opuesta. Para el seno, π menos esa.', '{sen x = 0,5}: {[π/6]} y {π − [π/6] = [5π/6]}.', '{cos x = c}: {x} y {−x}<br>{sen x = c}: {x} y {π − x}', ''],
    ['Agregar las vueltas', 'A cada solución de una vuelta le podés sumar o restar vueltas enteras.', '{[π/6] + 2kπ} y {[5π/6] + 2kπ}', '', '{k} es cualquier entero.']
  ],
  tangente: [
    ['Qué es la tangente', 'Es el seno dividido por el coseno: la inclinación de la recta que va del centro al punto.', 'A 45° el seno y el coseno son iguales: la tangente es 1.', '', 'No existe donde el coseno vale 0: ahí la recta es vertical.'],
    ['Cómo es su gráfico', 'Se repite cada media vuelta. Crece sin tope cerca de sus asíntotas y toma todos los valores.', 'Vale 0 en 0, en π, en 2π y así siguiendo.', '', 'No tiene máximo ni mínimo.']
  ]
};
// Dibujos del resumen: tema y número de tarjeta (desde 0)
CAPS[3].figs = { radian: 0, seno: 0, onda: 0, suma: 1, modelo: 0, ecuaciones: 0, tangente: 1 };
mover(3, 'onda', 'onda', 'Mover la onda');
