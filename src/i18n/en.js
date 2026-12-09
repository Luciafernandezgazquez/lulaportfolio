/*
  English text for the whole site. es.js has exactly the same keys in Spanish.

  Paragraph format: each paragraph is a list of pieces.
    'plain text'            → normal text
    { strong: 'text' }      → bold
    { br: true }            → line break (used where the design breaks lines on wide screens)
    { keep: 'text' }        → text that never splits across two lines (e.g. “pop-up”);
                              add strong: true to make it bold too
  Text in {braces}, such as {n} or {total}, is filled in by the site.
*/
const br = { br: true }

export default {
  // Browser tab titles and the descriptions search engines and link previews show.
  seo: {
    home: { title: 'Lucía Fernandez — Graphic Design', description: 'Portfolio of Lucía Fernandez, graphic designer: branding, editorial design, illustration, photography and UX/UI.' },
    about: { title: 'About — Lucía Fernandez', description: 'Lucía Fernandez is a Graphic Design and Multimedia student who grew up between Spain and Canada, currently on Erasmus in Antwerp.' },
    projects: { title: 'Projects — Lucía Fernandez', description: 'A selection of branding, editorial, illustration and UX/UI projects by Lucía Fernandez.' },
    komvida: { title: 'Komvida — Lucía Fernandez', description: 'A brand identity for Komvida kombucha, built around fermentation as a living, transformative process.' },
    pami: { title: 'PaMí — Lucía Fernandez', description: 'Branding and packaging for PaMí, a conceptual wine brand inspired by the metamorphosis of a butterfly.' },
    wilder: { title: 'Wilder — Lucía Fernandez', description: 'Memory Garden, an immersive pop-up concept for Wilder, a creative floral studio in Antwerp.' },
    'peter-pan': { title: 'Peter Pan — Lucía Fernandez', description: 'A contemporary editorial reinterpretation of Peter Pan about nostalgia, fading memories and the fear of growing up.' },
    'on-bloom': { title: 'On Bloom — Lucía Fernandez', description: 'On Bloom, a photographic and editorial exploration of the tulip, presented as a collectible coffee table book.' },
    starbucks: { title: 'Starbucks — Lucía Fernandez', description: 'Three illustrations for a conceptual Starbucks campaign: Christmas in New York, the Fourth of July and the US Open.' },
    stap: { title: 'STAP — Lucía Fernandez', description: 'STAP, a conceptual Dutch lighting brand with an interactive 3D lamp configurator.' },
    notFound: { title: 'Page not found — Lucía Fernandez', description: 'This page doesn’t exist.' },
  },

  // The EN / ES switch on the home page, for screen readers. Each button is named in its own
  // language, so only `label` and `en` are used from this file.
  languageSwitch: { label: 'Language', en: 'English', es: 'Spanish' },

  nav: { label: 'Main navigation', about: 'About', projects: 'Projects', home: 'Home' },

  home: { hi: 'Hi', im: 'I’m' },

  // Category pills and the moving labels on the project cards.
  categories: {
    Branding: 'Branding', Packaging: 'Packaging', Retail: 'Retail', Editorial: 'Editorial',
    Photography: 'Photography', Illustration: 'Illustration', 'UX/UI': 'UX/UI', '3D': '3D',
  },

  about: {
    label: 'About Lucía Fernandez',
    // { place: … } starts on its own line on wide screens; { keep: … } never breaks across lines.
    bio: [
      ['Hi again! I’m Lucia, a third-year Graphic Design and Multimedia student currently on ', { place: 'Erasmus in Antwerp.' }],
      ['Growing up between Spain and Canada gave me the opportunity to experience different cultures and perspectives, shaping the way I see the world and approach creativity.'],
      ["I've always had a mind full of ideas, and design has become my way of exploring and communicating them visually. Throughout my studies, I've completed two summer internships, gaining experience in branding, digital design and the creative industry. ", { keep: "I'm constantly" }, ' looking for new ways to experiment, learn and grow as a designer.'],
    ],
    cvLabel: 'Open CV (PDF, new tab)',
  },

  projectsPage: {
    welcomeLabel: 'Welcome',
    categoriesLabel: 'Project categories',
    // The first line is the large “Welcome”; each following item is one line of the headline.
    headline: ['Welcome', 'to my portfolio. Here', 'you’ll find a selection', 'of my work.'],
    contact: 'Contact',
    instagram: 'Instagram profile (opens in a new tab)',
    linkedin: 'LinkedIn profile (opens in a new tab)',
    // The project wheel. {title} is the project name.
    carousel: {
      label: 'Featured projects',
      wheel: 'Project wheel. Use the arrow keys to turn it, Enter to choose a project and Esc to put it back.',
      open: 'Open project',
      openProject: 'Open the {title} project',
    },
  },

  contact: {
    // Each item is one line of the heading.
    title: ['Let’s make', 'beautiful things', 'together'],
    subtitle: 'Let’s connect!',
    name: 'Name',
    email: 'Your email',
    question: 'Your question',
    submit: 'SUBMIT',
    sending: 'SENDING...',
    success: 'Thank you! Your message has been sent.',
    error: 'Something went wrong. Please try again.',
    required: 'Please fill out this field.',
  },

  // Slideshow buttons and the announcements screen readers make.
  slideshow: {
    previousSlide: 'Previous slide', nextSlide: 'Next slide',
    previousImage: 'Previous image', nextImage: 'Next image',
    previousPair: 'Previous label pair', nextPair: 'Next label pair',
    pause: 'Pause slideshow', resume: 'Resume slideshow',
    slideStatus: 'Slide {n} of {total}.',
    imageStatus: 'Image {n} of {total}.',
    pairStatus: '{name}, {n} of {total}.',
  },

  photoReveal: { showAll: 'Show all photographs' },
  cup3d: { hint: 'Drag, or use the arrow keys, to turn it.' },

  notFound: { message: 'This page doesn’t exist.', back: 'Projects', backLabel: 'Back to Projects' },

  projects: {
    komvida: {
      slideshowTitle: 'Komvida brand identity guidelines',
      slides: [
        'Pink cover with the Komvida wordmark and 2025 edition date',
        'Contents of the brand identity manual',
        'Introduction to the identity',
        'Brand mission', 'Brand vision', 'Brand values',
        'Introduction to logo construction', 'Annotated construction of the Komvida wordmark',
        'The spiral O', 'Wordmark proportions and alignment', 'Logo variations',
        'Wordmark with the “The Real Kombucha” tagline', 'Clear space around the logo',
        'Corporate colour palette', 'Introduction to corporate typography',
        'Gilroy Bold type specimen', 'Gilroy Regular type specimen', 'Gilroy Italic type specimen',
      ],
      alt: {
        phone: 'Smartphone surrounded by colourful Komvida promotional materials',
        billboard: 'Outdoor billboard with three colourful Komvida campaign posters',
        phoneCases: 'Three patterned Komvida phone cases in blue, pink and yellow',
      },
      paragraphs: [
        ['This project reimagines ', { strong: 'Komvida’s identity' }, ' through the lens of fermentation as a living, transformative process.'],
        ['The custom logotype, featuring a spiral “O”, symbolizes movement, vitality, and growth, becoming the core element of the visual system. Organic shapes, vibrant colors, and fluid graphics extend this idea across all applications, creating a cohesive and dynamic identity.'],
        ['The result is a fresh, contemporary brand that feels approachable and energetic while staying true to Komvida’s values of health, sustainability, and authenticity.'],
      ],
    },

    pami: {
      labelsTitle: 'Label Design',
      slideshowTitle: 'PaMí front and back wine labels',
      wines: { red: 'Red', white: 'White', rose: 'Rosé' },
      alt: {
        mainArtwork: 'PaMí logotype in blue hand-painted letters around a cream butterfly on a green background',
        redFront: 'Front label of PaMí red wine: a pink butterfly with dark red spirals, Vino Tinto, Moscatel de Alejandría',
        redBack: 'Back label of PaMí red wine: a cream butterfly silhouette on pink with production details',
        whiteFront: 'Front label of PaMí white wine: a turquoise butterfly with yellow spots, Vino Blanco, Cabernet Franc',
        whiteBack: 'Back label of PaMí white wine: a cream butterfly silhouette on turquoise with production details',
        roseFront: 'Front label of PaMí rosé wine: a lilac butterfly with orange outlines, Vino Rosado, Cabernet Franc',
        roseBack: 'Back label of PaMí rosé wine: a cream butterfly silhouette on lilac with production details',
        bottlesFront: 'Fronts of the PaMí rosé, white and red wine bottles',
        bottlesBack: 'Backs of the PaMí rosé, white and red wine bottles',
      },
      paragraphs: [
        [{ strong: 'PaMí' }, ' is a conceptual wine brand inspired by the metamorphosis of a butterfly, symbolising transformation, openness and human connection.'],
        ['Built around the idea of “A metamorphosis in every sip,” the visual identity combines hand-painted illustrations, vibrant colours and organic textures. The project reimagines traditional wine branding through a youthful, expressive and approachable visual language.'],
      ],
    },

    wilder: {
      slideshowTitle: 'Wilder presentation slides',
      sketchesTitle: 'Sketches',
      aiTitle: 'AI generated images',
      aiSlideshowTitle: 'AI generated images of the Memory Garden',
      floorPlanTitle: 'Floor Plan',
      legendLabel: 'Floor plan zones',
      // Zone names of the Memory Garden concept (also used in the floor plan legend).
      zones: {
        materialLibrary: 'Material Library',
        memoryGarden: 'Memory Garden',
        flowerStudio: 'Flower Studio',
        memoriesThatLast: 'Memories that last',
        flowerAtelier: 'Flower Atelier',
      },
      slides: [
        'Wilder logotype with the Memory Garden tagline beside a paper flower arrangement',
        'Future Vision: Flowers that last, beside a red vase of paper flowers',
        'Concept: More Than Just Flowers, beside a white paper flower on blue',
        'Tone, Vibe and Story: Delicate, Raw and Carefully Curated, beside red paper flowers in a white vase',
      ],
      alt: {
        hero: 'Wilder logotype in black serif letters overlapping a photo of a green ceramic dish',
        poster: 'Memory Garden poster: paper flower collage with event dates, 20–22 November 2026, Prekersstraat 55, Antwerp',
        socialMockup: 'Memory Garden Instagram stories and a phone showing the Wilder event page',
        spatialSlide: 'Spatial Experience diagram: Discover, Feel, Create, Remember and Observe around a circle',
        sketchTableCanopy: 'Sketch of people around a table under a sheer hoop canopy',
        sketchPaperGarden: 'Sketch of a visitor walking between giant paper flowers',
        sketchCurtains: 'Sketch of a visitor touching layered fabric curtains',
        sketchEnvelopeWall: 'Sketch of a woman placing a card in a wall of envelopes',
        sketchFlowerGrid: 'Sketch of a grid of pressed paper flowers in frames',
        aiPressedFlowerGallery: 'AI render of a gallery wall of framed pressed paper flowers',
        aiLetters: 'AI render of a visitor placing a card in a wall of paper envelopes',
        aiTextile: 'AI render of a visitor touching sheer pastel fabric in a minimalist gallery',
        aiGiantFlowers: 'AI render of a visitor walking among giant pastel paper flowers',
        aiPavilion: 'AI render of a flower workshop around a table inside a pastel sheer pavilion',
        floorPlan: 'Floor plan of the Memory Garden pop-up with each zone marked by its colour',
      },
      paragraphs: [
        [{ strong: 'Memory Garden' }, ' is an immersive pop-up concept designed for Wilder, a creative floral studio in Antwerp.'],
        ['Built around the idea of “Flowers that last,” the project explores the connection between flowers, nostalgia and personal memories. Through spatial design, visual communication and interactive experiences, handmade paper flowers become meaningful keepsakes rather than temporary objects.'],
      ],
    },

    'peter-pan': {
      alt: {
        hero: 'Closed Peter Pan book with a soft blue and green gradient cover on a light blue background',
        posterAndCover: 'Unfolded Peter Pan poster with typewriter text beside a small gradient book cover',
        gradientCircle: 'Soft blurred circle fading from mint green to pale blue',
        openSpreads: 'Open Peter Pan books arranged diagonally, showing gradient pages and curved typography',
        stackedBooks: 'Stack of Peter Pan books on a mint background',
        floatingBooks: 'Two Peter Pan books floating against a grey-blue background',
      },
      paragraphs: [
        ['A contemporary editorial reinterpretation of ', { strong: 'Peter Pan' }, ', exploring nostalgia, fading memories and ', br, 'the fear of growing up.'],
        ['Through experimental typography, soft gradients, fragmented compositions and tactile interactions, the publication transforms a familiar childhood story into a reflective reading experience for an adult audience, positioning the book as a collectible design object.'],
      ],
    },

    'on-bloom': {
      revealLabel: 'On Bloom photographs, revealed as you move across this area',
      alt: {
        hero: 'On Bloom hardcover book with four translucent tulip petals on its cover',
        footer: 'Open On Bloom books showing tulip petals, a red tulip on its leaf and glass spheres',
      },
      // One description per photograph, by photo number.
      photos: {
        6809: 'Drooping yellow tulip bud on a curved stem',
        6818: 'Dark red tulip among yellow and white tulips',
        6828: 'Pink and white tulip head seen from below',
        6840: 'Single pink tulip petal',
        6844: 'Pink and yellow tulip petals arranged like a pinwheel',
        6846: 'Glass sphere resting on a yellow tulip',
        6847: 'Yellow tulip lying on its side with a loose petal',
        6848: 'Yellow tulip petal seen through a glass sphere',
        6852: 'Pink tulip petal seen through a glass sphere',
        6860: 'Green tulip leaf curving behind a glass sphere',
        6865: 'Tulip stamens magnified through a glass sphere',
        6871: 'Open red tulip seen from above',
        6873: 'Open red tulip lying on a green leaf',
        6879: 'Two pink petals beside a green tulip stem',
        6881: 'Red tulip on a tall stem with curling leaves',
        6886: 'Red tulip on a long stem beside a glass sphere',
        6902: 'Red tulip resting across a green leaf',
        6910: 'Four tulip petals in a row, from yellow to lilac',
        6918: 'Upright yellow tulip, backlit',
        6922: 'Translucent yellow tulip petal around its stamen',
        6933: 'Scattered tulip petals, stems and leaves',
      },
      // Line breaks follow the design on desktop; on mobile they are hidden and the text wraps.
      paragraphs: [
        [{ strong: 'On Bloom' }, ' is a photographic ', br, 'and editorial exploration of ', br, 'the tulip beyond its ', br, 'conventional form. Inspired by ', br, 'a personal connection to ', br, 'flowers, the project uses ', br, 'close-up photography, soft ', br, 'lighting and experimental ', br, 'compositions to reveal the ', br, 'flower’s textures, ', br, 'translucency and anatomy.'],
        ['Presented as a collectible ', br, 'coffee table book, it explores ', br, 'the boundaries between ', br, 'nature, abstraction ', br, 'and visual storytelling.'],
      ],
    },

    starbucks: {
      cupLabel: 'Takeaway paper cup with a black lid, printed with the Fourth of July illustration',
      alt: {
        hero: 'Three Starbucks posters side by side: a Fourth of July crowd with fireworks, a US Open tennis court seen from above, and a Christmas coffee stand in New York',
        posterFourthOfJuly: 'Starbucks poster of a Fourth of July crowd with flags, fireworks and iced drinks',
        posterUsOpen: 'Starbucks poster of a US Open tennis match seen from above, with spectators and a coffee stand',
        posterChristmas: 'Starbucks poster of people with coffee cups at a Christmas stand in New York',
        cups: 'Loose lid and two paper cups printed with the Fourth of July illustration pattern',
        wall: 'Street wall pasted with the three campaign posters alternating with Starbucks logo posters',
        usOpen: 'Illustration of a US Open tennis match seen from above',
        fourthOfJuly: 'Illustration of a Fourth of July crowd celebrating with Starbucks drinks',
        christmas: 'Illustration of people with coffee cups at a Christmas stand on a snowy New York street',
      },
      // Line breaks follow the design on wide screens; narrow screens wrap naturally.
      paragraphs: [
        ['A series of three illustrations developed for a conceptual ', br, { strong: 'Starbucks campaign' }, ' celebrating iconic moments in American ', br,
          'culture: Christmas in New York, the Fourth of July ', br, 'and the US Open.'],
        ['Through vibrant colors, expressive characters and dynamic ', br, 'compositions, the project captures the spirit of each occasion ', br,
          'while maintaining a cohesive visual language that celebrates ', br, 'diversity, community and shared experiences.'],
      ],
    },

    stap: {
      configuratorLabel: 'Open the STAP 3D lamp configurator',
      videoLabel: 'Screen recording of the STAP 3D lamp configurator: choosing a lamp model, colour, material, light temperature and background',
      alt: { hero: 'The stap logotype in white over a rusty texture on a soft pink background' },
      // Line breaks follow the design on wide screens; narrow screens wrap naturally.
      paragraphs: [
        [{ strong: 'STAP' }, ' is a conceptual ', br, 'Dutch lighting brand that ', br, 'combines playful colours, ', br, 'sculptural forms and ', br, 'contemporary design.'],
        ['Built around the idea of “Light, ', br, 'stacked differently,” the ', br, 'project brings the brand to life ', br, 'through an interactive 3D ', br,
          'configurator, allowing users ', br, 'to personalise their lamps by ', br, 'experimenting with colours, ', br, 'materials, patterns and ', br, 'lighting.'],
        ['The experience transforms ', br, 'online shopping into a playful ', br, 'and immersive creative ', br, 'process.'],
      ],
    },
  },
}
