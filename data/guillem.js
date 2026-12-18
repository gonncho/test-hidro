// Preguntas de Guillem Stephanides Clemente
// "correcta" es el índice de la opción correcta: 0 = a, 1 = b, 2 = c, 3 = d
registrarCompanero({
  id: "guillem",
  nombre: "Guillem Stephanides Clemente",
  preguntas: [
    {
      enunciado: "Determina a qué tipo de río corresponde el siguiente hidrograma.",
      imagenes: [{ src: "img/guillem/p1_hidrograma.png" }],
      opciones: ["Régimen perenne", "Régimen pluvial", "Régimen nival", "Régimen efímero"],
      correcta: 2
    },
    {
      enunciado: "La evapotranspiración aumenta cuando…",
      opciones: ["Aumenta la humedad relativa.", "El viento es poco intenso.", "La radiación neta disminuye.", "Disminuye la humedad relativa."],
      correcta: 3
    },
    {
      enunciado: "Un ensemble es…",
      opciones: [
        "Un modelo que resuelve ecuaciones deterministas en cada nodo de una malla para poder predecir las variables meteorológicas del futuro.",
        "Una comparación de los resultados de dos o más modelos.",
        "Un conjunto de salidas de un único modelo obtenidas a partir de ligeras variaciones de las condiciones iniciales.",
        "Un modelo global."
      ],
      correcta: 2
    },
    {
      enunciado: "Las corrientes descendentes en una célula de tormenta…",
      opciones: ["Se empiezan a producir en la fase de disipación.", "Se empiezan a producir en la fase de formación.", "Se empiezan a producir en la fase de madurez.", "Generan convergencia en superficie."],
      correcta: 2
    },
    {
      enunciado: "¿Cómo se denomina una estructura que muestra una precipitación mayoritariamente estratiforme con un área convectiva menor al 30 %?",
      opciones: ["Convección embebida en precipitación estratiforme.", "Estratiforme.", "Sistemas multicelulares.", "Sistemas convectivos mesoescalares."],
      correcta: 0
    },
    {
      enunciado: "¿Qué tipos de tiempo sinóptico predominan en la península ibérica los días más cálidos en verano?",
      opciones: [
        "Predominan mayoritariamente los tipos de tiempo puramente advectivos. Advección cálida proveniente de África.",
        "Predomina el tiempo ciclónico o indeterminado, lo cual se explica porque la irradiación solar es la principal fuente de calor y favorece la formación de bajas térmicas sobre la península o días despejados con presión débil.",
        "Predomina el tiempo anticiclónico dominado por las altas presiones.",
        "No predomina ningún tipo de tiempo."
      ],
      correcta: 1
    },
    {
      enunciado: "Al estimar curvas Intensidad-Duración-Frecuencia (IDF) mediante un análisis de frecuencia a partir de un registro histórico de N años, ¿cómo se forma la serie de excedencia anual correspondiente a cada duración?",
      opciones: [
        "Ordenando las profundidades de precipitación y seleccionando los N valores máximos.",
        "Calculando la media aritmética de todas las intensidades registradas en cada año.",
        "Eligiendo únicamente el valor máximo absoluto de todo el registro histórico.",
        "Promediando los caudales diarios medidos en la cuenca."
      ],
      correcta: 0
    },
    {
      enunciado: "En el análisis de frecuencia hidrológico, cuando la probabilidad de no superación de un umbral <i>x<sub>T</sub></i> se define como <i>p</i> = <i>F</i>(<i>X</i> ≤ <i>x<sub>T</sub></i>), ¿qué expresión relaciona correctamente el periodo de retorno <i>T</i> con <i>p</i>?",
      opciones: ["<i>T</i> = 1 / <i>p</i>", "<i>T</i> = 1 / (1 − <i>p</i>)", "<i>T</i> = <i>p</i> / (1 − <i>p</i>)", "<i>T</i> = 1 − <i>p</i>"],
      correcta: 1
    }
  ]
});
