// Preguntes de Jan Sagristà (en català, com a l'original)
// "correcta" es el índice de la opción correcta: 0 = a, 1 = b, 2 = c, 3 = d
registrarCompanero({
  id: "jan",
  nombre: "Jan Sagristà",
  preguntas: [
    {
      enunciado: "Quina superfície té un coeficient d’escorrentia menor?",
      opciones: ["Vegetació densa en un terreny pla", "Vegetació densa en un terreny amb pendent pronunciat", "Vegetació mitjana en un terreny pla", "Vegetació mitjana en un terreny amb pendent pronunciat"],
      correcta: 0
    },
    {
      enunciado: "Quina d’aquestes afirmacions sobre la viscositat dels fluids és incorrecta?",
      opciones: ["Disminueix en augmentar la temperatura", "Augmenta amb la pressió", "Un fluid amb una viscositat elevada presentarà molta turbulència", "Normalment és menyspreable pels gasos"],
      correcta: 2
    },
    {
      enunciado: "Per què la distribució gaussiana no s’aproxima bé a un hietograma per a calcular el període de retorn?",
      opciones: ["Perquè la distribució gaussiana permet valors de precipitació negatius", "Perquè la distribució gaussiana és simètrica respecte la mitjana", "Perquè la distribució gaussiana no aproxima bé els esdeveniments extrems de pluja", "Totes les respostes són correctes"],
      correcta: 3
    },
    {
      enunciado: "Per què els models hidrològics no tenen en compte els efectes de la radiació o del canvi de fase del vapor d’aigua?",
      opciones: [
        "Perquè a l’escala del model hidrològic són sempre menyspreables",
        "Perquè l’escala del model és massa gran com per a poder parametritzar-los",
        "Perquè fan augmentar massa el temps computacional de resolució del model",
        "Sí que es tenen en compte pel model però dintre del paràmetre de les turbulències"
      ],
      correcta: 1
    },
    {
      enunciado: "Quina d’aquestes característiques és típica d’una tempesta supercel·lular però no ho és en una tempesta multicel·lular?",
      opciones: [
        "Les cèl·lules en fase madura de la tempesta ajuden a desenvolupar noves cèl·lules",
        "La tempesta pot produir calamarsa i esclafits.",
        "La tempesta genera una enclusa de grans dimensions a l’altura de la tropopausa",
        "El corrent ascendent de la cèl·lula de tempesta és persistent i porta associada una rotació severa"
      ],
      correcta: 3
    },
    {
      enunciado: "Quines d’aquestes característiques pertanyen totes a la pluja estratiforme?",
      opciones: [
        "Precipitació extensa, poc intensa, de llarga durada i associada a fronts freds",
        "Precipitació extensa, poc intensa, de llarga durada i associada a fronts càlids",
        "Precipitació extensa, intensa, de curta durada i associada a fronts freds",
        "Precipitació extensa, intensa, de curta durada i associada a fronts càlids"
      ],
      correcta: 1
    },
    {
      enunciado: "Com afecta al llindar de cabal d’un riu que la desviació estàndard del cabal augmenti amb els anys?",
      opciones: [
        "Cada cop hi haurà més episodis extrems que superin el llindar de cabal perquè circularà més aigua pel riu",
        "El nombre d’episodis extrems que superin el llindar de cabal no augmentarà perquè la mitjana del cabal es manté igual",
        "Cada cop hi haurà més episodis extrems que superin el llindar de cabal encara que la mitjana del cabal es mantingui constant",
        "Cap de les anteriors és correcta"
      ],
      correcta: 2
    },
    {
      enunciado: "A la pràctica dels tipus de temps, per què creus que els anys que hi ha molts dies de tipus de temps ciclònic n’hi ha molts menys de tipus de temps anticiclònic i viceversa?",
      imagenes: [{ src: "img/jan/p8_tipus_temps.png", pie: "Figura 1: Evolució dels tipus de temps entre els hiverns de 1980 i 2019" }],
      opciones: [
        "Té a veure amb la latitud mitjana del jet stream cada any",
        "Els anys que han tingut estius més plujosos a l’hivern predominaran els dies de tipus de temps anticiclònic.",
        "Els anys que han tingut estius més plujosos a l’hivern predominaran els dies de tipus de temps ciclònic.",
        "No hi ha prou dades com per extreure una conclusió clara"
      ],
      correcta: 0
    }
  ]
});
