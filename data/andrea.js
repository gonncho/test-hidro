// Preguntas de Andrea Navarro Gómez
// "correcta" es el índice de la opción correcta: 0 = a, 1 = b, 2 = c, 3 = d
registrarCompanero({
  id: "andrea",
  nombre: "Andrea Navarro Gómez",
  preguntas: [
    {
      enunciado: "Un modelo lluvia-escorrentía que considera la cuenca como un único punto sin dimensiones espaciales y que para un hietograma dado siempre proporciona el mismo hidrograma de salida, es según Chow (1994):",
      opciones: [
        "Un modelo determinista agregado, que produce pronósticos.",
        "Un modelo estocástico independiente del espacio, que produce predicciones.",
        "Un modelo determinista distribuido, que produce pronósticos.",
        "Un modelo físico análogo, ya que reproduce el sistema mediante una función de transferencia."
      ],
      correcta: 0
    },
    {
      enunciado: "En un observatorio fijo se registra un aumento de la temperatura del aire durante la noche, mientras que las parcelas de aire que atraviesan el observatorio se están enfriando radiativamente (d<i>T</i>/d<i>t</i> &lt; 0). Utilizando la relación d<i>T</i>/d<i>t</i> = ∂<i>T</i>/∂<i>t</i> − <i>A<sub>T</sub></i>, donde <i>A<sub>T</sub></i> es la advección de temperatura, se puede concluir que:",
      opciones: [
        "La advección es fría (<i>A<sub>T</sub></i> &lt; 0) y domina sobre el enfriamiento radiativo.",
        "La advección es cálida (<i>A<sub>T</sub></i> &gt; 0) y su magnitud supera la del enfriamiento de las parcelas.",
        "Como d<i>T</i>/d<i>t</i> &lt; 0, la temperatura local necesariamente debe disminuir; la observación es incompatible con la ecuación.",
        "La variación local ∂<i>T</i>/∂<i>t</i> coincide con la variación sustancial d<i>T</i>/d<i>t</i>, ya que el observatorio está fijo."
      ],
      correcta: 1
    },
    {
      enunciado: "Sobre los métodos de estimación de la precipitación media areal:",
      opciones: [
        "En el método de Thiessen, la precipitación media se obtiene promediando las isoyetas ponderadas por el área entre ellas.",
        "El método de la media aritmética es el más adecuado en cuencas con relieve complejo y red irregular, ya que asigna el mismo peso a todos los pluviómetros.",
        "El método del inverso del cuadrado de la distancia de HEC-HMS calcula directamente el hietograma areal, usando en cada nodo el pluviómetro más próximo de cada cuadrante.",
        "El método de las isoyetas no permite incorporar el conocimiento del experto sobre la cuenca, ya que es una interpolación automática."
      ],
      correcta: 2
    },
    {
      enunciado: "La figura muestra, para el episodio de Génova del 4 de noviembre de 2011, el caudal punta simulado frente a la probabilidad de no excedencia por cuatro configuraciones hidrológicas forzadas con el ensemble meteorológico MNH-MWF. El umbral de aviso es 400 m<sup>3</sup>/s y el caudal punta observado, 800 m<sup>3</sup>/s. Se puede afirmar que:",
      imagenes: [{ src: "img/andrea/p4_genova.png" }],
      opciones: [
        "Todos los modelos superan el umbral de aviso con una probabilidad superior al 90 %.",
        "RIBS supera el umbral de aviso en aproximadamente dos tercios de los miembros, mientras que HBV no lo alcanza en ningún caso; ninguna configuración alcanza el caudal punta observado.",
        "DRiFt es el modelo que con mayor probabilidad supera el umbral de aviso.",
        "Una probabilidad de no excedencia de 0,9 para 600 m<sup>3</sup>/s significa que el 90 % … (frase cortada en el original)"
      ],
      correcta: 1
    },
    {
      enunciado: "Sobre los rayos positivos nube-tierra:",
      opciones: [
        "Representan aproximadamente el 90 % de las descargas nube-tierra.",
        "Suelen presentar múltiples descargas de retorno y menor intensidad que los negativos.",
        "Aunque representan menos del 10 % de las descargas, tienen mayor intensidad, son más frecuentes en tormentas invernales y en la fase de disipación de las estivales, y son la principal causa natural de incendios forestales.",
        "Son fácilmente distinguibles de las descargas intranube por los sistemas de detección."
      ],
      correcta: 2
    },
    {
      enunciado: "Durante el ciclo de vida de un sistema convectivo de mesoescala observado por radar y satélite:",
      opciones: [
        "En la fase de nacimiento la región estratiforme es dominante y presenta banda brillante.",
        "En la fase de madurez la región estratiforme pasa a dominar en extensión, el sistema alcanza su máxima dimensión en satélite y pierde la forma en V.",
        "En la fase de disipación la parte convectiva se intensifica y el sistema desaparece en pocos minutos.",
        "La forma en V en satélite es característica de la fase de disipación."
      ],
      correcta: 1
    },
    {
      enunciado: "Sobre la estimación del período de retorno mediante el método frecuencial (<i>T</i> = <i>N</i>/<i>n</i>):",
      opciones: [
        "Permite estimar con fiabilidad un evento de período de retorno de 150 años a partir de una serie de 130 años.",
        "Si un fenómeno tiene un período de retorno de 20 años, es imposible que ocurra en 3 años consecutivos.",
        "Es una primera aproximación poco adecuada, ya que las series suelen ser demasiado cortas para muestrear bien los extremos y no tiene en cuenta la función de densidad subyacente.",
        "Es el método más adecuado para extremos porque no requiere suponer ninguna distribución."
      ],
      correcta: 2
    },
    {
      enunciado: "Sobre la clasificación de Jenkinson & Collison:",
      opciones: [
        "Se desarrolló originalmente para la Península Ibérica con una malla de 9 puntos.",
        "Tras la primera aplicación completa de Spellman (2000), Martín-Vide (2001) actualizó el método para el Mediterráneo occidental y en 2002 lo aplicó a la clasificación sinóptica de los días de lluvias torrenciales en la Comunidad Valenciana.",
        "Da lugar a 16 tipos de tiempo en su versión original.",
        "La primera aplicación completa a la Península Ibérica fue la de Miró et al. (2020)."
      ],
      correcta: 1
    }
  ]
});
