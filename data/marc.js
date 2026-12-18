// Preguntas de Marc Miguel
// "correcta" es el índice de la opción correcta: 0 = a, 1 = b, 2 = c, 3 = d
registrarCompanero({
  id: "marc",
  nombre: "Marc Miguel",
  preguntas: [
    {
      enunciado: "Según la clasificación de modelos hidrológicos, ¿cómo se denomina un modelo que no considera aleatoriedad y en el que las variables y parámetros no cambian en el espacio?",
      opciones: ["Estocástico y distribuido.", "Determinístico y distribuido.", "Estocástico y agregado.", "Determinístico y agregado."],
      correcta: 3
    },
    {
      enunciado: "¿Cuál de las siguientes afirmaciones describe correctamente la derivada total (sustancial o material) d<i>F</i>/d<i>t</i> de una propiedad <i>F</i>(<i>t</i>, <i>x</i>, <i>y</i>, <i>z</i>) frente a la derivada parcial ∂<i>F</i>/∂<i>t</i>?",
      opciones: [
        "d<i>F</i>/d<i>t</i> mide la variación en un punto fijo del espacio, mientras que ∂<i>F</i>/∂<i>t</i> mide la variación en un punto fijo del espacio.",
        "d<i>F</i>/d<i>t</i> = ∂<i>F</i>/∂<i>t</i> siempre que <b>V</b> sea paralelo a ∇<i>F</i>.",
        "En un flujo permanente, d<i>F</i>/d<i>t</i> es siempre nula, aunque exista un fuerte gradiente espacial de <i>F</i>.",
        "La derivada total solo se aplica a fluidos incompresibles y desprecia las variaciones temporales en un punto fijo."
      ],
      correcta: 0
    },
    {
      enunciado: "En la ecuación modificada de Penman para el cálculo de la evapotranspiración horaria (ET<sub>0</sub>), ¿qué ocurre si la humedad es muy baja o el viento es muy elevado?",
      opciones: [
        "La fórmula se simplifica porque el término de radiación se anula y solo queda el término aerodinámico.",
        "La fórmula se simplifica porque el término aerodinámico se anula y solo queda el término de radiación.",
        "La ecuación de Penman no funciona.",
        "La presión de vapor de saturación <i>E</i> deja de depender de la temperatura."
      ],
      correcta: 2
    },
    {
      enunciado: "Nombra correctamente cada parte de la cuenca de drenaje:",
      imagenes: [{ src: "img/marc/p4_cuenca.png" }],
      opciones: [
        "A: Frontera del sistema, B: Caudal, C: Divisoria de aguas, D: Superficie de la cuenca",
        "A: Divisoria de aguas, B: Superficie de la cuenca, C: Frontera del sistema, D: Caudal",
        "A: Superficie de la cuenca, B: Caudal, C: Divisoria de aguas, D: Frontera del sistema",
        "A: Superficie de la cuenca, B: Divisoria de aguas, C: Frontera del sistema, D: Caudal"
      ],
      correcta: 1
    },
    {
      enunciado: "Respecto a los rayos positivos, ¿cuál de las siguientes afirmaciones es cierta?",
      opciones: [
        "Tienen una intensidad inferior a la de los rayos negativos.",
        "En su mayor parte tienen una única descarga.",
        "Aparecen mayoritariamente durante la etapa de cúmulo, cuando todavía no existen corrientes descendentes.",
        "Nunca se observan en la fase de disipación de la tormenta."
      ],
      correcta: 1
    },
    {
      enunciado: "Según la clasificación de estructuras de precipitación mediante radar, ¿qué condiciones debe cumplir una estructura para clasificarse como Sistema Convectivo Mesoescalar (MCS)?",
      opciones: [
        "Eje mayor superior a 100 km, duración superior a 3 horas y un mínimo del 30 % del área del sistema en la imagen radar con carácter convectivo.",
        "Área convectiva inferior al 3 % del sistema y duración inferior a 1 hora.",
        "Núcleos convectivos aislados sin organización ni región estratiforme asociada, con área total menor de 24 km<sup>2</sup>.",
        "Precipitación estratiforme predominante con área convectiva entre el 3 % y el 29 % y eje mayor inferior a 50 km."
      ],
      correcta: 0
    },
    {
      enunciado: "Al calcular periodos de retorno (<i>T</i><sub>ret</sub>) de extremos hidrometeorológicos mediante el ajuste a una función de distribución acumulada <i>F</i>(<i>x</i>) (probabilidad de no superación, <i>P</i>(<i>X</i> &lt; <i>x</i>)), ¿cómo se relaciona <i>T</i><sub>ret</sub> con <i>F</i>(<i>x</i>)?",
      opciones: [
        "<i>T</i><sub>ret</sub> = 1 / <i>F</i>(<i>x</i>)",
        "<i>T</i><sub>ret</sub> = 1 − 1 / <i>F</i>(<i>x</i>)",
        "<i>T</i><sub>ret</sub> = 1 / (1 − <i>F</i>(<i>x</i>))",
        "<i>T</i><sub>ret</sub> = 1 / (<i>F</i>(<i>x</i>) − 1)"
      ],
      correcta: 2
    },
    {
      enunciado: "En la clasificación automática de Jenkinson y Collison (aplicada a una malla de puntos de presión a nivel del mar), ¿qué indica la regla de clasificación cuando se cumple simultáneamente que <i>F</i> &lt; 6 y |<i>Z</i>| &lt; 6?",
      opciones: [
        "Se asigna un tipo advectivo puro determinado por la dirección del flujo.",
        "Se asigna un tipo ciclónico puro (C) si <i>Z</i> &gt; 0 y anticiclónico (A) si <i>Z</i> &lt; 0.",
        "Se asigna un tipo híbrido ciclónico o anticiclónico según el signo de la vorticidad total <i>Z</i>.",
        "Se asigna un tipo indeterminado (U), prevaleciendo esta regla sobre las demás cuando se cumple."
      ],
      correcta: 3
    }
  ]
});
