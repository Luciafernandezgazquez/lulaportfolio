/*
  Textos en español (España) de toda la web. Tiene exactamente las mismas claves que en.js.

  Formato de los párrafos: cada párrafo es una lista de fragmentos.
    'texto normal'          → texto normal
    { strong: 'texto' }     → negrita
    { br: true }            → salto de línea (donde el diseño corta la línea en pantallas grandes)
    { keep: 'texto' }       → texto que nunca se parte entre dos líneas (p. ej. “pop-up”);
                              con strong: true, además en negrita
  El texto entre {llaves}, como {n} o {total}, lo rellena la web.

  Sin traducir, a propósito: el nombre, los nombres de los proyectos y las frases del concepto
  de cada proyecto (“Flowers that last”, “Light, stacked differently”, “A metamorphosis in every sip”).
*/
const br = { br: true }

export default {
  // Títulos de la pestaña del navegador y descripciones para buscadores y vistas previas de enlaces.
  seo: {
    home: { title: 'Lucía Fernandez — Diseño gráfico', description: 'Portfolio de Lucía Fernandez, diseñadora gráfica: branding, diseño editorial, ilustración, fotografía y UX/UI.' },
    about: { title: 'Sobre mí — Lucía Fernandez', description: 'Lucía Fernandez es estudiante de Diseño Gráfico y Multimedia; creció entre España y Canadá y ahora está de Erasmus en Amberes.' },
    projects: { title: 'Proyectos — Lucía Fernandez', description: 'Una selección de proyectos de branding, diseño editorial, ilustración y UX/UI de Lucía Fernandez.' },
    komvida: { title: 'Komvida — Lucía Fernandez', description: 'Identidad de marca para la kombucha Komvida, basada en la fermentación como un proceso vivo y transformador.' },
    pami: { title: 'PaMí — Lucía Fernandez', description: 'Branding y packaging para PaMí, una marca de vino conceptual inspirada en la metamorfosis de una mariposa.' },
    wilder: { title: 'Wilder — Lucía Fernandez', description: 'Memory Garden, un concepto de pop-up inmersivo para Wilder, un estudio floral creativo de Amberes.' },
    'peter-pan': { title: 'Peter Pan — Lucía Fernandez', description: 'Una reinterpretación editorial contemporánea de Peter Pan sobre la nostalgia, los recuerdos que se desvanecen y el miedo a crecer.' },
    'on-bloom': { title: 'On Bloom — Lucía Fernandez', description: 'On Bloom, una exploración fotográfica y editorial del tulipán, presentada como un libro de mesa de centro coleccionable.' },
    starbucks: { title: 'Starbucks — Lucía Fernandez', description: 'Tres ilustraciones para una campaña conceptual de Starbucks: la Navidad en Nueva York, el 4 de julio y el US Open.' },
    stap: { title: 'STAP — Lucía Fernandez', description: 'STAP, una marca conceptual neerlandesa de iluminación con un configurador 3D de lámparas interactivo.' },
    notFound: { title: 'Página no encontrada — Lucía Fernandez', description: 'Esta página no existe.' },
  },

  // El selector EN / ES de la página de inicio, para lectores de pantalla. Cada botón se nombra
  // en su propio idioma, así que de este archivo solo se usan `label` y `es`.
  languageSwitch: { label: 'Idioma', en: 'Inglés', es: 'Español' },

  nav: { label: 'Navegación principal', about: 'Sobre mí', projects: 'Proyectos', home: 'Inicio' },

  home: { hi: 'Hola', im: 'Soy' },

  // Etiquetas de categoría y las etiquetas que se mueven en las tarjetas de proyecto.
  categories: {
    Branding: 'Branding', Packaging: 'Packaging', Retail: 'Retail', Editorial: 'Editorial',
    Photography: 'Fotografía', Illustration: 'Ilustración', 'UX/UI': 'UX/UI', '3D': '3D',
  },

  about: {
    label: 'Sobre Lucía Fernandez',
    // { place: … } empieza en su propia línea en pantallas grandes; { keep: … } nunca se corta.
    bio: [
      ['¡Hola de nuevo! Soy Lucía, estudiante de tercero de Diseño Gráfico y Multimedia, y ahora estoy de ', { place: 'Erasmus en Amberes.' }],
      ['Crecer entre España y Canadá me dio la oportunidad de conocer culturas y perspectivas diferentes, algo que ha marcado mi forma de ver el mundo y de entender la creatividad.'],
      ['Siempre he tenido la cabeza llena de ideas, y el diseño se ha convertido en mi manera de explorarlas y comunicarlas visualmente. Durante mis estudios he hecho dos prácticas de verano, en las que he ganado experiencia en branding, diseño digital y la industria creativa. ', { keep: 'Siempre busco' }, ' nuevas formas de experimentar, aprender y crecer como diseñadora.'],
    ],
    cvLabel: 'Abrir CV (PDF, pestaña nueva)',
  },

  projectsPage: {
    welcomeLabel: 'Bienvenida',
    categoriesLabel: 'Categorías de proyectos',
    // La primera línea es el «Bienvenidos» grande; cada elemento siguiente es una línea del titular.
    headline: ['Bienvenidos', 'a mi portfolio. Aquí', 'encontrarás una selección', 'de mis trabajos.'],
    contact: 'Contacto',
    instagram: 'Perfil de Instagram (se abre en una pestaña nueva)',
    linkedin: 'Perfil de LinkedIn (se abre en una pestaña nueva)',
    // La rueda de proyectos. {title} es el nombre del proyecto.
    carousel: {
      label: 'Proyectos destacados',
      wheel: 'Rueda de proyectos. Usa las flechas para girarla, Enter para elegir un proyecto y Esc para devolverlo.',
      open: 'Abrir proyecto',
      openProject: 'Abrir el proyecto {title}',
    },
  },

  contact: {
    // Cada elemento es una línea del titular.
    title: ['Creemos', 'cosas bonitas', 'juntos'],
    subtitle: '¡Hablemos!',
    name: 'Nombre',
    email: 'Tu correo',
    question: 'Tu pregunta',
    submit: 'ENVIAR',
    sending: 'ENVIANDO...',
    success: '¡Gracias! Tu mensaje se ha enviado.',
    error: 'Algo ha fallado. Inténtalo de nuevo.',
    required: 'Rellena este campo.',
  },

  // Botones de los pases de diapositivas y los avisos de los lectores de pantalla.
  slideshow: {
    previousSlide: 'Diapositiva anterior', nextSlide: 'Diapositiva siguiente',
    previousImage: 'Imagen anterior', nextImage: 'Imagen siguiente',
    previousPair: 'Pareja de etiquetas anterior', nextPair: 'Pareja de etiquetas siguiente',
    pause: 'Pausar presentación', resume: 'Reanudar presentación',
    slideStatus: 'Diapositiva {n} de {total}.',
    imageStatus: 'Imagen {n} de {total}.',
    pairStatus: '{name}, {n} de {total}.',
  },

  photoReveal: { showAll: 'Mostrar todas las fotos' },
  cup3d: { hint: 'Arrástrala o usa las flechas para girarla.' },

  notFound: { message: 'Esta página no existe.', back: 'Proyectos', backLabel: 'Volver a Proyectos' },

  projects: {
    komvida: {
      slideshowTitle: 'Manual de identidad de marca de Komvida',
      slides: [
        'Portada rosa con el logotipo de Komvida y la fecha de la edición de 2025',
        'Índice del manual de identidad de marca',
        'Introducción a la identidad',
        'Misión de la marca', 'Visión de la marca', 'Valores de la marca',
        'Introducción a la construcción del logotipo', 'Construcción acotada del logotipo de Komvida',
        'La O en espiral', 'Proporciones y alineación del logotipo', 'Variaciones del logotipo',
        'Logotipo con el eslogan “The Real Kombucha”', 'Área de respeto alrededor del logotipo',
        'Paleta de colores corporativos', 'Introducción a la tipografía corporativa',
        'Muestra de la tipografía Gilroy Bold', 'Muestra de la tipografía Gilroy Regular', 'Muestra de la tipografía Gilroy Italic',
      ],
      alt: {
        phone: 'Móvil rodeado de materiales promocionales de Komvida de colores',
        billboard: 'Valla publicitaria exterior con tres carteles de colores de la campaña de Komvida',
        phoneCases: 'Tres fundas de móvil de Komvida con estampados en azul, rosa y amarillo',
      },
      paragraphs: [
        ['Este proyecto reinterpreta ', { strong: 'la identidad de Komvida' }, ' desde la fermentación, un proceso vivo y transformador.'],
        ['El logotipo personalizado, con una “O” en espiral, simboliza movimiento, vitalidad y crecimiento, y es el eje del sistema visual. Las formas orgánicas, los colores vibrantes y los gráficos fluidos llevan esta idea a todas las aplicaciones y crean una identidad coherente y dinámica.'],
        ['El resultado es una marca fresca y contemporánea, cercana y enérgica, fiel a los valores de Komvida: salud, sostenibilidad y autenticidad.'],
      ],
    },

    pami: {
      labelsTitle: 'Diseño de etiquetas',
      slideshowTitle: 'Etiquetas delanteras y traseras de los vinos PaMí',
      wines: { red: 'Tinto', white: 'Blanco', rose: 'Rosado' },
      alt: {
        mainArtwork: 'Logotipo de PaMí en letras azules pintadas a mano alrededor de una mariposa crema sobre fondo verde',
        redFront: 'Etiqueta delantera del vino tinto PaMí: una mariposa rosa con espirales granate, Vino Tinto, Moscatel de Alejandría',
        redBack: 'Etiqueta trasera del vino tinto PaMí: la silueta de una mariposa crema sobre rosa con los datos de producción',
        whiteFront: 'Etiqueta delantera del vino blanco PaMí: una mariposa turquesa con manchas amarillas, Vino Blanco, Cabernet Franc',
        whiteBack: 'Etiqueta trasera del vino blanco PaMí: la silueta de una mariposa crema sobre turquesa con los datos de producción',
        roseFront: 'Etiqueta delantera del vino rosado PaMí: una mariposa lila con contornos naranjas, Vino Rosado, Cabernet Franc',
        roseBack: 'Etiqueta trasera del vino rosado PaMí: la silueta de una mariposa crema sobre lila con los datos de producción',
        bottlesFront: 'Parte delantera de las botellas de vino rosado, blanco y tinto PaMí',
        bottlesBack: 'Parte trasera de las botellas de vino rosado, blanco y tinto PaMí',
      },
      paragraphs: [
        [{ strong: 'PaMí' }, ' es una marca de vino conceptual inspirada en la metamorfosis de una mariposa, símbolo de transformación, apertura y conexión humana.'],
        ['Construida en torno a la idea de “A metamorphosis in every sip”, la identidad visual combina ilustraciones pintadas a mano, colores vibrantes y texturas orgánicas. El proyecto reinterpreta el branding tradicional del vino con un lenguaje visual joven, expresivo y cercano.'],
      ],
    },

    wilder: {
      slideshowTitle: 'Diapositivas de la presentación de Wilder',
      sketchesTitle: 'Bocetos',
      aiTitle: 'Imágenes generadas con IA',
      aiSlideshowTitle: 'Imágenes del Memory Garden generadas con IA',
      floorPlanTitle: 'Plano',
      legendLabel: 'Zonas del plano',
      // Nombres de las zonas del concepto Memory Garden (también en la leyenda del plano).
      zones: {
        materialLibrary: 'Material Library',
        memoryGarden: 'Memory Garden',
        flowerStudio: 'Flower Studio',
        memoriesThatLast: 'Memories that last',
        flowerAtelier: 'Flower Atelier',
      },
      slides: [
        'Logotipo de Wilder con el lema Memory Garden junto a un arreglo de flores de papel',
        'Future Vision: Flowers that last, junto a un jarrón rojo con flores de papel',
        'Concept: More Than Just Flowers, junto a una flor de papel blanca sobre azul',
        'Tone, Vibe and Story: Delicate, Raw and Carefully Curated, junto a flores de papel rojas en un jarrón blanco',
      ],
      alt: {
        hero: 'Logotipo de Wilder en letras negras con serifa sobre la foto de un plato de cerámica verde',
        poster: 'Cartel de Memory Garden: collage de flores de papel con las fechas del evento, del 20 al 22 de noviembre de 2026, Prekersstraat 55, Amberes',
        socialMockup: 'Stories de Instagram de Memory Garden y un móvil con la página del evento de Wilder',
        spatialSlide: 'Diagrama de la experiencia espacial: Discover, Feel, Create, Remember y Observe alrededor de un círculo',
        sketchTableCanopy: 'Boceto de varias personas alrededor de una mesa bajo un dosel circular de tela fina',
        sketchPaperGarden: 'Boceto de una visitante caminando entre flores de papel gigantes',
        sketchCurtains: 'Boceto de una visitante tocando cortinas de tela superpuestas',
        sketchEnvelopeWall: 'Boceto de una mujer dejando una tarjeta en una pared de sobres',
        sketchFlowerGrid: 'Boceto de una cuadrícula de flores de papel prensadas en marcos',
        aiPressedFlowerGallery: 'Render con IA de una pared de galería con flores de papel prensadas y enmarcadas',
        aiLetters: 'Render con IA de una visitante dejando una tarjeta en una pared de sobres de papel',
        aiTextile: 'Render con IA de una visitante tocando una tela fina en tonos pastel en una galería minimalista',
        aiGiantFlowers: 'Render con IA de una visitante caminando entre flores de papel gigantes en tonos pastel',
        aiPavilion: 'Render con IA de un taller de flores alrededor de una mesa dentro de un pabellón de tela fina en tonos pastel',
        floorPlan: 'Plano del pop-up Memory Garden con cada zona marcada con su color',
      },
      paragraphs: [
        [{ keep: 'Memory Garden', strong: true }, ' es un concepto de ', { keep: 'pop-up' }, ' inmersivo diseñado para Wilder, un estudio floral creativo de Amberes.'],
        ['Construido en torno a la idea de “Flowers that last”, el proyecto explora la conexión entre las flores, la nostalgia y los recuerdos personales. A través del diseño espacial, la comunicación visual y experiencias interactivas, las flores de papel hechas a mano se convierten en recuerdos que perduran en lugar de objetos efímeros.'],
      ],
    },

    'peter-pan': {
      alt: {
        hero: 'Libro de Peter Pan cerrado, con la cubierta en un degradado suave de azul a verde, sobre fondo azul claro',
        posterAndCover: 'Póster desplegado de Peter Pan con texto de máquina de escribir junto a una pequeña cubierta en degradado',
        gradientCircle: 'Círculo difuminado que pasa del verde menta al azul pálido',
        openSpreads: 'Libros de Peter Pan abiertos en diagonal, con páginas en degradado y tipografía curva',
        stackedBooks: 'Pila de libros de Peter Pan sobre fondo verde menta',
        floatingBooks: 'Dos libros de Peter Pan flotando sobre un fondo gris azulado',
      },
      paragraphs: [
        ['Una reinterpretación editorial contemporánea de ', { keep: 'Peter Pan', strong: true }, ' que explora la nostalgia, los recuerdos que se desvanecen y el miedo a crecer.'],
        ['A través de la tipografía experimental, los degradados suaves, las composiciones fragmentadas y las interacciones táctiles, la publicación convierte una historia infantil conocida en una experiencia de lectura reflexiva para un público adulto, y plantea el libro como un objeto de diseño coleccionable.'],
      ],
    },

    'on-bloom': {
      revealLabel: 'Fotografías de On Bloom, que aparecen al mover el cursor por esta zona',
      alt: {
        hero: 'Libro de tapa dura On Bloom con cuatro pétalos de tulipán translúcidos en la cubierta',
        footer: 'Libros On Bloom abiertos con pétalos de tulipán, un tulipán rojo sobre su hoja y esferas de cristal',
      },
      // Una descripción por fotografía, según el número de la foto.
      photos: {
        6809: 'Capullo de tulipán amarillo caído sobre un tallo curvado',
        6818: 'Tulipán rojo oscuro entre tulipanes amarillos y blancos',
        6828: 'Flor de tulipán rosa y blanca vista desde abajo',
        6840: 'Un pétalo de tulipán rosa',
        6844: 'Pétalos de tulipán rosas y amarillos dispuestos como un molinillo',
        6846: 'Esfera de cristal sobre un tulipán amarillo',
        6847: 'Tulipán amarillo tumbado de lado con un pétalo suelto',
        6848: 'Pétalo de tulipán amarillo visto a través de una esfera de cristal',
        6852: 'Pétalo de tulipán rosa visto a través de una esfera de cristal',
        6860: 'Hoja de tulipán verde curvada detrás de una esfera de cristal',
        6865: 'Estambres de tulipán ampliados a través de una esfera de cristal',
        6871: 'Tulipán rojo abierto visto desde arriba',
        6873: 'Tulipán rojo abierto sobre una hoja verde',
        6879: 'Dos pétalos rosas junto al tallo verde de un tulipán',
        6881: 'Tulipán rojo sobre un tallo alto con hojas curvadas',
        6886: 'Tulipán rojo de tallo largo junto a una esfera de cristal',
        6902: 'Tulipán rojo apoyado sobre una hoja verde',
        6910: 'Cuatro pétalos de tulipán en fila, del amarillo al lila',
        6918: 'Tulipán amarillo erguido, a contraluz',
        6922: 'Pétalo de tulipán amarillo translúcido alrededor de su estambre',
        6933: 'Pétalos, tallos y hojas de tulipán esparcidos',
      },
      // Los saltos de línea siguen el diseño en escritorio; en móvil se ocultan y el texto se ajusta solo.
      paragraphs: [
        [{ strong: 'On Bloom' }, ' es una exploración ', br, 'fotográfica y editorial del ', br, 'tulipán más allá de su ', br, 'forma convencional. Inspirado ', br, 'en una conexión personal ', br, 'con las flores, el proyecto ', br, 'utiliza la fotografía de detalle, ', br, 'una iluminación suave y ', br, 'composiciones experimentales ', br, 'para revelar las texturas, ', br, 'la translucidez y la anatomía ', br, 'de la flor.'],
        ['Concebido como un libro de ', br, 'mesa de centro coleccionable, ', br, 'explora los límites entre ', br, 'la naturaleza, la abstracción ', br, 'y la narrativa visual.'],
      ],
    },

    starbucks: {
      cupLabel: 'Vaso de papel para llevar con tapa negra, impreso con la ilustración del 4 de julio',
      alt: {
        hero: 'Tres carteles de Starbucks uno al lado del otro: una multitud celebrando el 4 de julio con fuegos artificiales, una pista de tenis del US Open vista desde arriba y un puesto de café navideño en Nueva York',
        posterFourthOfJuly: 'Cartel de Starbucks con una multitud celebrando el 4 de julio con banderas, fuegos artificiales y bebidas frías',
        posterUsOpen: 'Cartel de Starbucks con un partido de tenis del US Open visto desde arriba, con público y un puesto de café',
        posterChristmas: 'Cartel de Starbucks con personas con vasos de café en un puesto navideño de Nueva York',
        cups: 'Tapa suelta y dos vasos de papel impresos con el estampado de la ilustración del 4 de julio',
        wall: 'Pared de la calle empapelada con los tres carteles de la campaña alternados con carteles del logotipo de Starbucks',
        usOpen: 'Ilustración de un partido de tenis del US Open visto desde arriba',
        fourthOfJuly: 'Ilustración de una multitud celebrando el 4 de julio con bebidas de Starbucks',
        christmas: 'Ilustración de personas con vasos de café en un puesto navideño en una calle nevada de Nueva York',
      },
      // Los saltos de línea siguen el diseño en pantallas grandes; en pantallas estrechas el texto se ajusta solo.
      paragraphs: [
        ['Una serie de tres ilustraciones creadas para una propuesta ', br, 'de ', { strong: 'campaña de Starbucks' }, ' que celebra momentos icónicos de ', br,
          'la cultura estadounidense: la Navidad en Nueva York, ', br, 'el 4 de julio y el US Open.'],
        ['Con colores vibrantes, personajes expresivos y composiciones ', br, 'dinámicas, el proyecto capta el espíritu de cada ocasión ', br,
          'con un lenguaje visual coherente que celebra la diversidad, ', br, 'la comunidad y las experiencias compartidas.'],
      ],
    },

    stap: {
      configuratorLabel: 'Abrir el configurador 3D de lámparas de STAP',
      videoLabel: 'Grabación de pantalla del configurador 3D de lámparas de STAP: elección del modelo de lámpara, el color, el material, la temperatura de la luz y el fondo',
      alt: { hero: 'El logotipo de stap en blanco sobre una textura oxidada y un fondo rosa suave' },
      // Los saltos de línea siguen el diseño en pantallas grandes; en pantallas estrechas el texto se ajusta solo.
      paragraphs: [
        [{ strong: 'STAP' }, ' es una marca conceptual ', br, 'neerlandesa de iluminación ', br, 'que combina colores lúdicos, ', br, 'formas escultóricas y ', br, 'diseño contemporáneo.'],
        ['Construido en torno a la idea ', br, 'de “Light, stacked differently”, ', br, 'el proyecto da vida a la marca ', br, 'con un configurador 3D ', br,
          'interactivo que permite a los ', br, 'usuarios personalizar sus ', br, 'lámparas experimentando con ', br, 'colores, materiales, estampados ', br, 'e iluminación.'],
        ['La experiencia convierte ', br, 'la compra online en un ', br, 'proceso creativo lúdico ', br, 'e inmersivo.'],
      ],
    },
  },
}
