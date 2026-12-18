// Preguntas de Io Molist
// "correcta" es el índice de la opción correcta: 0 = a, 1 = b, 2 = c, 3 = d
registrarCompanero({
  id: "io",
  nombre: "Io Molist",
  preguntas: [
    {
      enunciado: "Indica cuál de las opciones se podría considerar como un modelo hidrológico determinista agregado.",
      opciones: ["Un canal de regadío", "Una cañería", "Un río", "Todas las anteriores"],
      correcta: 3
    },
    {
      enunciado: "¿Cómo se llama el instrumento que funciona como una balanza y calcula la evapotranspiración?",
      opciones: ["Lisímetro", "Pluviómetro Jardí", "Tanque de evaporación", "Radar Doppler"],
      correcta: 0
    },
    {
      enunciado: "¿Qué evapotranspiración no tiene en cuenta la superficie transpirante de las plantas?",
      opciones: ["Potencial", "De referencia", "Real", "Máxima"],
      correcta: 0
    },
    {
      enunciado: "¿Qué banda de radar tiene frecuencias entre 2 y 4 GHz?",
      opciones: ["L", "S", "C", "X"],
      correcta: 1
    },
    {
      enunciado: "¿En qué fase se encuentra esta tormenta?",
      imagenes: [{ src: "img/io/p5_radar.jpg" }],
      opciones: ["Desarrollo", "Madurez", "Disipación", "Ninguna, es un cumulus humilis"],
      correcta: 0
    },
    {
      enunciado: "¿Qué fenómeno le pasa a la siguiente tormenta?",
      imagenes: [{ src: "img/io/p6_radar.jpg" }],
      opciones: ["Splitting", "Merge", "Ninguno", "Long last thunderstorm"],
      correcta: 0
    },
    {
      enunciado: "¿Qué propiedad es una característica de los fluidos?",
      opciones: ["La viscosidad hace que fluyan más rápido o menos", "No son compresibles", "No fluyen", "Las moléculas no se combinan, son inertes."],
      correcta: 0
    },
    {
      enunciado: "¿Qué tipo de formación es esta?",
      imagenes: [{ src: "img/io/p8_perfil.png" }],
      opciones: ["Estratiforme", "Unicelular", "Multicelular", "Supercélula"],
      correcta: 0
    }
  ]
});
