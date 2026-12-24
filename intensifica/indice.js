// Los 13 capítulos: título, bloque y qué capítulos anteriores usa cada uno.
const LIBRO = {
  n: 5, titulo: 'Matemática 5',
  bloques: [['Bloque I', 'Funciones', [1, 2, 3]], ['Bloque II', 'Límite y cambio', [4, 5, 6]], ['Bloque III', 'Geometría con coordenadas', [7, 8, 9, 10]], ['Bloque IV', 'Datos y decisiones', [11, 12, 13]]],
  caps: {
    1: ['Funciones por partes', [], 'Valor absoluto y parte entera'], 2: ['Composición de funciones y función inversa', [1]], 3: ['Funciones trigonométricas', [2], 'Gráficos, modelos y ecuaciones'],
    4: ['Límite de sucesiones', [], 'Series y el número e'], 5: ['Límite de funciones', [1, 3, 4], 'Asíntotas y continuidad'], 6: ['La derivada', [5], 'Ritmo de cambio y optimización'],
    7: ['Vectores y rectas', [], 'Ángulos y distancias'], 8: ['Circunferencia y parábola', [7], 'Ecuaciones e intersecciones'], 9: ['Elipse e hipérbola', [8], 'Focos, ecuaciones y cónicas'], 10: ['Números complejos', [3, 7], 'Operaciones y ecuaciones'],
    11: ['Estadística de dos variables', [], 'Correlación y regresión'], 12: ['Distribución binomial y distribución normal', []], 13: ['Valor esperado y muestreo', [12], 'Juegos, seguros y encuestas']
  }
};
