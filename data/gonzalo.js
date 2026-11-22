// Preguntas de Gonzalo Vicente Pérez
// "correcta" es el índice de la opción correcta: 0 = a, 1 = b, 2 = c, 3 = d
registrarCompanero({
  id: "gonzalo",
  nombre: "Gonzalo Vicente Pérez",
  preguntas: [
    {
      enunciado: "La Figura 1 muestra la lluvia (barras azules, en mm) y el caudal (línea roja, en m<sup>3</sup>/s) registrados en un punto de control de un río entre el 4 y el 7 de mayo de 2004. A partir de la figura, ¿qué afirmación es correcta?",
      imagenes: [{ src: "img/gonzalo/p1_hidrograma.png", pie: "Figura 1. Fuente: FerranTatachan, Hidrograma, Wikimedia Commons (CC BY-SA 4.0)." }],
      opciones: [
        "Prácticamente toda la lluvia se transforma en escorrentía directa, como muestra que el caudal empiece a subir en cuanto empieza a llover el día 5.",
        "Las lluvias de la mañana del día 5 apenas hacen subir el caudal porque buena parte se pierde por infiltración, intercepción y almacenamiento superficial; con el suelo ya húmedo, las lluvias de la noche dan una respuesta mucho mayor.",
        "El descenso lento del caudal después de la punta, que dura más de un día, se debe sobre todo a escorrentía superficial hortoniana que sigue llegando al cauce.",
        "La subida rápida del caudal y su lenta recesión son típicas de un río efímero de clima árido con poca infiltración."
      ],
      correcta: 1
    },
    {
      enunciado: "Las retrotrayectorias calculadas con el modelo HYSPLIT y los mapas de líneas de corriente a 1500 m son ejemplos, respectivamente, de:",
      opciones: [
        "La aproximación lagrangiana y la aproximación euleriana.",
        "La aproximación euleriana y la aproximación lagrangiana.",
        "Dos aplicaciones de la aproximación euleriana.",
        "Dos aplicaciones de la aproximación lagrangiana."
      ],
      correcta: 0
    },
    {
      enunciado: "Los mapas de peligrosidad por inundación del MITECO consideran un escenario de probabilidad media asociado a un periodo de retorno de 100 años. ¿Cuál es la probabilidad de que ese episodio NO se supere en un año cualquiera?",
      opciones: ["0,01", "0,10", "0,99", "0,90"],
      correcta: 2
    },
    {
      enunciado: "El modelo RIBS (Garrote y Bras, 1995) es:",
      opciones: [
        "Un modelo agregado de balance hídrico que trabaja a escala mensual.",
        "Un modelo distribuido de lluvia-escorrentía por episodios, basado en el modelo digital del terreno, pensado para la predicción de avenidas en tiempo real.",
        "Un modelo meteorológico no hidrostático de mesoescala, como WRF o AROME.",
        "Un modelo hidráulico que calcula el flujo en el cauce a partir del coeficiente de Manning."
      ],
      correcta: 1
    },
    {
      enunciado: "Según el modelo dipolar de electrificación de una nube de tormenta, la parte superior de la nube queda cargada positivamente porque:",
      opciones: [
        "Al chocar, el granizo (más cálido) cede iones positivos a los cristales de hielo, que son arrastrados hacia arriba por las corrientes ascendentes.",
        "La ionosfera, cargada positivamente, induce carga positiva en la cima de la nube.",
        "El granizo queda cargado positivamente y las corrientes ascendentes lo elevan hasta la cima de la nube.",
        "Las gotas subfundidas se cargan positivamente al congelarse y suben por ser más ligeras que los cristales de hielo."
      ],
      correcta: 0
    },
    {
      enunciado: "En la clasificación de estructuras de precipitación a partir del radar (Rigo y Llasat, 2004), un sistema convectivo mesoescalar (MCS) es aquel que:",
      opciones: [
        "Tiene un único núcleo convectivo muy intenso con un mesociclón en su interior.",
        "Es una región estratiforme con algunos núcleos convectivos que ocupan menos del 30 % del área.",
        "Tiene un eje mayor de más de 100 km, dura más de 3 horas y al menos un 30 % de su área en la imagen radar es de carácter convectivo.",
        "Tiene menos de un 3 % de precipitación convectiva y se extiende más de 100 km."
      ],
      correcta: 2
    },
    {
      enunciado: "Para construir un hietograma de diseño a partir de una curva IDF con el método de bloques alternados:",
      opciones: [
        "Se toma directamente la intensidad de la curva IDF para cada duración y se representan los bloques en orden, de modo que el último bloque vale <i>I</i>(<i>D</i>).",
        "La precipitación total del episodio es la intensidad del bloque más intenso multiplicada por la duración total <i>D</i>.",
        "Los bloques se ordenan de mayor a menor desde el inicio del episodio, de modo que la máxima intensidad aparece en el primer intervalo.",
        "Se calcula la precipitación acumulada para cada duración múltiplo de Δ<i>t</i>, se obtienen los incrementos entre duraciones consecutivas y se colocan con el mayor en el centro y el resto alternando a derecha e izquierda."
      ],
      correcta: 3
    },
    {
      enunciado: "La aplicación más habitual de un catálogo de tipos de tiempo, como el que se obtiene con la clasificación de Jenkinson y Collison, es:",
      opciones: [
        "Predecir con detalle el tiempo a 15–30 días buscando situaciones análogas en el pasado.",
        "Caracterizar de forma cuantitativa el clima de una región: la frecuencia de cada tipo de circulación, sus secuencias típicas y su relación con variables como la temperatura o la precipitación.",
        "Sustituir a los modelos numéricos de predicción, ya que solo necesita la presión en superficie.",
        "Clasificar cada día a partir de la temperatura y la humedad medidas en una única estación."
      ],
      correcta: 1
    }
  ]
});
