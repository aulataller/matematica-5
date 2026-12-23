// Los 13 capítulos: título, bloque y qué capítulos anteriores usa cada uno.
const LIBRO = {
  n: 5, titulo: 'Matemática 5',
  bloques: [['Bloque I', 'Funciones', [1, 2, 3]], ['Bloque II', 'Límite y cambio', [4, 5, 6]], ['Bloque III', 'Geometría con coordenadas', [7, 8, 9, 10]], ['Bloque IV', 'Datos y decisiones', [11, 12, 13]]],
  caps: {
    1: ['Funciones por partes', []], 2: ['Componer e invertir', [1]], 3: ['Funciones trigonométricas', [2]],
    4: ['Sucesiones y límite', []], 5: ['Límite de funciones', [1, 3, 4]], 6: ['La derivada', [5]],
    7: ['Vectores y rectas', []], 8: ['Circunferencia y parábola', [7]], 9: ['Elipse e hipérbola', [8]], 10: ['Números complejos', [3, 7]],
    11: ['Dos variables', []], 12: ['Binomial y normal', []], 13: ['Decidir con probabilidades', [12]]
  }
};
