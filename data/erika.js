// Preguntas de Erika Chavez Mayta
// "correcta" es el índice de la opción correcta: 0 = a, 1 = b, 2 = c, 3 = d
// Si hay varias correctas, se pone una lista: correcta: [1, 2, 3]
registrarCompanero({
  id: "erika",
  nombre: "Erika Chavez Mayta",
  preguntas: [
    {
      enunciado: "En el desarrollo de una tormenta unicelular, ¿qué rasgo meteorológico distingue a la etapa de cúmulo respecto a las fases de madurez y disipación?",
      opciones: [
        "La nube detiene su desarrollo vertical por debajo del nivel de congelación (0 °C).",
        "Coexisten de forma simétrica corrientes ascendentes y descendentes provocando intensas descargas eléctricas en superficie.",
        "Dominan completamente las corrientes descendentes debido al colapso de la masa de aire frío precipitado.",
        "Predominan exclusivamente las corrientes ascendentes de aire cálido y húmedo, sin que se hayan desarrollado aún corrientes descendentes ni precipitación en superficie."
      ],
      correcta: 3
    },
    {
      enunciado: "¿Cuál es la relación de orden correcta entre la evapotranspiración potencial (ETo), la evapotranspiración máxima (ETM) y la evapotranspiración real (ETr)?",
      opciones: ["ETo ≥ ETM ≥ ETr", "ETr ≥ ETM ≥ ETo", "ETo = ETr > ETM", "ETM ≥ ETo ≥ ETr"],
      correcta: 0
    },
    {
      enunciado: "Cuando se analizan casos de estudio de la precipitación, ¿cuáles de las siguientes características corresponden a la precipitación de tipo convectivo en comparación con la estratiforme?",
      opciones: [
        "Muestra una distribución temporal uniforme y continuada con pequeñas variaciones de intensidad en largas distancias.",
        "En las relaciones reflectividad–precipitación (Z–R) de radar, suele emplearse una constante multiplicativa mayor (Z = 800 R<sup>1.6</sup>) que en la precipitación estratiforme (Z = 200 R<sup>1.6</sup>).",
        "Alcanza valores elevados de precipitación instantánea en extensiones territoriales reducidas.",
        "Presenta fuertes gradientes espaciales de intensidad tanto en la horizontal como en la vertical."
      ],
      correcta: [1, 2, 3]
    },
    {
      enunciado: "En el balance hidrológico de una cuenca durante un evento de lluvia, ¿cómo se define el coeficiente de escorrentía?",
      opciones: [
        "Es la relación entre escorrentía y precipitación en un periodo dado.",
        "Porcentaje de agua que se evapora directamente desde el suelo antes de alcanzar la capa freática.",
        "Es la tasa constante de infiltración profunda independientemente del tiempo de lluvia.",
        "Es la relación entre la tasa pico de escorrentía directa y la intensidad promedio de precipitación de una tormenta."
      ],
      correcta: [0, 3]
    },
    {
      enunciado: "En el sistema de modelación hidrológica HEC-HMS, ¿cuáles de las siguientes alternativas se utilizan para definir tormentas hipotéticas de diseño? (selecciona todas las correctas)",
      opciones: [
        "Tormenta del proyecto estándar (Standard Project Storm, SPS).",
        "Modelo estocástico lineal no correlacionado sin factor de corrección por área.",
        "Distribución temporal y lámina de tormenta definida directamente por el usuario.",
        "Tormenta basada en la frecuencia equilibrada (balanced frequency-based storm)."
      ],
      correcta: [0, 2, 3]
    },
    {
      enunciado: "En el análisis de frecuencia de eventos hidrometeorológicos extremos (como precipitaciones máximas o caudales de avenida) y la estimación del período de retorno (T), ¿cuál de las siguientes afirmaciones es CORRECTA?",
      opciones: [
        "La distribución gaussiana es la función más adecuada para modelar grandes avenidas debido a la simetría de sus colas de probabilidad.",
        "La probabilidad de no superación (p) en un año cualquiera para un evento con período de retorno de T = 50 años es igual a 0,98 (98 %).",
        "El período de retorno T indica el tiempo exacto y fijo que transcurre obligatoriamente entre dos avenidas consecutivas que superan el umbral.",
        "En la distribución de Gumbel, el parámetro de localización μ equivale directamente al caudal máximo absoluto observado en la serie histórica."
      ],
      correcta: 1
    },
    {
      enunciado: "En el cálculo de la precipitación media sobre una cuenca y el análisis espacial de tormentas a partir de datos pluviométricos, ¿cuál de las siguientes afirmaciones es correcta?",
      opciones: [
        "El método de la media aritmética es la técnica óptima para cuencas de alta montaña con una red de pluviómetros muy irregular y marcados efectos orográficos.",
        "El método de los polígonos de Thiessen asume que en cualquier punto de la cuenca la lluvia es igual a la del pluviómetro más cercano, asignando a cada estación un peso proporcional al área de su polígono.",
        "El método de las isoyetas prohíbe la interpolación entre estaciones adyacentes e impide al analista aplicar su criterio al trazar las líneas de igual precipitación.",
        "El método del inverso del cuadrado de la distancia requiere construir previamente los límites de polígonos con perímetros entre estaciones adyacentes antes de ponderar las alturas de lluvia."
      ],
      correcta: 1
    },
    {
      enunciado: "Observando el gráfico adjunto, que combina el análisis de frecuencia de las curvas IDF de Barcelona (Figura a) y el hietograma de tormenta de diseño para un período de retorno T = 10 años y duración D = 75 min (Figura b), ¿cuál de las siguientes afirmaciones sobre la construcción y comportamiento del hietograma sintético es correcta?",
      imagenes: [{ src: "img/erika/p8_idf_hietograma.png" }],
      opciones: [
        "El bloque de mayor intensidad instantánea en el hietograma (pico de 76,2 mm/h) se sitúa al inicio de la tormenta (t = 0 a 5 min) para simular una lluvia estratiforme.",
        "La lámina total de agua precipitada acumulada durante los 75 min de la tormenta sintética es igual al producto de la intensidad de la curva IDF para D = 75 min (I = 20,7 mm/h) por la duración total en horas (P<sub>total</sub> ≈ 25,9 mm).",
        "En el método del bloque alterno, la intensidad promedio de los bloques se calcula de forma aleatoria sin mantener la coherencia con los subintervalos de las curvas IDF.",
        "Aumentar el período de retorno de T = 10 años a T = 100 años reduce la altura de los bloques del hietograma debido a la dispersión de la frecuencia."
      ],
      correcta: 1
    }
  ]
});
