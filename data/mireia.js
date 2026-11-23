// Preguntes de Mireia Vega Romero (en català, com a l'original)
// "correcta" es el índice de la opción correcta: 0 = a, 1 = b, 2 = c, 3 = d
registrarCompanero({
  id: "mireia",
  nombre: "Mireia Vega Romero",
  preguntas: [
    {
      enunciado: "Indica quina afirmació és incorrecta:",
      opciones: [
        "Un model hidrològic determinista agregat és aquell que té en compte la variabilitat espacial (Prediccions).",
        "El CAPPI és un producte de radar meteorològic que mostra un tall horitzontal de les dades a una altitud constant.",
        "Un hidrograma representa l’evolució temporal del cabal, mentre que un hietograma mostra l’evolució de la pluja amb el temps.",
        "Els satèl·lits geoestacionaris poden proporcionar una estimació indirecta de la precipitació a partir del calibratge de les imatges del canal infraroig (IR)."
      ],
      correcta: 0
    },
    {
      enunciado: "Digues quina afirmació és incorrecta:",
      opciones: [
        "Una línia de corrent es defineix com el camí que recorre una partícula del fluid al llarg del temps.",
        "Les línies de corrent aporten informació del moviment de l’atmosfera des d’un punt de vista eulerià.",
        "Dues línies de corrent no es poden tallar mai.",
        "L’aproximació lagrangiana s’expressa matemàticament amb una derivada total."
      ],
      correcta: 0
    },
    {
      enunciado: "Indica quina afirmació és certa sobre els períodes de retorn:",
      opciones: [
        "El període de retorn indica la freqüència (expressada en anys) amb què es repeteix un cert esdeveniment.",
        "Una inundació amb un període de retorn de 100 anys provoca una extensió d’inundació superior a una de 500 anys.",
        "En les corbes IDF, per a un mateix període de retorn la intensitat mitjana de pluja disminueix a l’augmentar la durada de l’interval.",
        "El càlcul del període de retorn ve condicionat per la mida de la mostra de la sèrie temporal, de manera que sèries curtes poden proporcionar resultats esbiaixats, especialment per períodes de retorn baixos."
      ],
      correcta: 2
    },
    {
      enunciado: "Suposem un model hidrològic fet a partir de dades de precipitació, usos del sòl i característiques geològiques. S’observa que petits canvis en les condicions inicials produeixen diferències significatives en els resultats. A què pot ser degut?",
      opciones: [
        "A un error en les dades de precipitació.",
        "A una resolució espacial del model massa baixa.",
        "El sistema té una elevada sensibilitat a l’estat inicial, condicionant la fiabilitat de les prediccions.",
        "Per una falta de dades, com l’evapotranspiració o la temperatura."
      ],
      correcta: 2
    },
    {
      enunciado: "En la fase de dissipació d’un núvol de tempesta, indica quina afirmació és incorrecta:",
      opciones: [
        "Els corrents descendents d’un núvol generen aire fred en superfície perquè provenen de capes més altes (i, per tant, més fredes) i pel canvi de fase absorbeixen calor.",
        "La reflectivitat detectada amb el radar ocupa la major part de l’estructura vertical del núvol.",
        "Predominen els corrents descendents en tot el núvol i es produeix divergència d'aire en superfície.",
        "La pressió en superfície augmenta localment."
      ],
      correcta: 1
    },
    {
      enunciado: "La següent figura mostra una imatge de la reflectivitat corregida dels radars del Servei Meteorològic de Catalunya, el 3 d’octubre de 2026. Suposant que l’eix major de l’estructura sobre el mar és de més de 100 km:",
      imagenes: [{ src: "img/mireia/p6_radar.jpg" }],
      opciones: [
        "Tot el sistema observat a la imatge és convectiu, ja que hi ha registres de reflectivitat superior a 43 dBZ.",
        "Com que existeixen píxels que superen el llindar convectiu de 43 dBZ i l'eix major supera els 100 km, es tracta d’un Sistema Convectiu Mesoescalar.",
        "No podem afirmar que es tracta d’un sistema convectiu mesoescalar sense conèixer la durada de l’episodi.",
        "El nucli que s’observa sobre el Barcelonès (>55 dBZ) correspon a una supercèl·lula (SP) o un medicane/minihuracà."
      ],
      correcta: 2
    },
    {
      enunciado: "En la pràctica del càlcul del període de retorn del cabal d’entrada de l’embassament de la Boadella…",
      opciones: [
        "El canvi climàtic no afecta l’estimació dels períodes de retorn futurs perquè les distribucions de Gumbel i Weibull ja assumeixen la mitjana i la variància de la sèrie.",
        "El càlcul del període de retorn està condicionat per la mida de la sèrie (les sèries curtes augmenten la incertesa) i l’elecció de la distribució de probabilitat.",
        "La distribució gaussiana és la que millor s’ajusta.",
        "La tria de la funció de distribució de probabilitat no afecta el resultat del període de retorn si es manté constant la mida de la mostra de dades."
      ],
      correcta: 1
    },
    {
      enunciado: "En la pràctica sobre el tipus de temps, indica quina afirmació és certa:",
      opciones: [
        "La classificació de Jenkinson & Collison permet conèixer amb certesa quin tipus de temps hi haurà si es disposa d’un gran registre històric de dades en superfície de pressió i temperatura.",
        "Els catàlegs de tipus de temps s'utilitzen habitualment per fer prediccions meteorològiques deterministes a molt llarg termini (més de 30 dies), ja que a escala sinòptica existeixen anàlegs idèntics i es poden comparar amb facilitat.",
        "En hidrometeorologia, classificar els catàlegs sinòptics és especialment útil per caracteritzar quantitativament les condicions climàtiques regionals i associar patrons de circulació a riscos com pluges torrencials."
      ],
      correcta: 2
    }
  ]
});
