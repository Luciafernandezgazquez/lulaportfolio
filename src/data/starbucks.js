// Web copies of the Starbucks assets (public/images/starbucks) with lowercase ASCII names.
// Originals stay in public/STARBUCKS_PROJECT. Transparent margins are trimmed to the visible
// content; semi-transparent shadows are flattened onto the page background.
const image = name => `/images/starbucks/${name}`
const br = { br: true }

export const starbucksContent = {
  year: 2026,
  // From STARBUCKS_1.png: the three posters, trimmed to their edges.
  hero: { src: image('starbucks-hero.jpg'), width: 2200, height: 1171, alt: 'Three Starbucks posters side by side: a Fourth of July crowd with fireworks, a US Open tennis court seen from above, and a Christmas coffee stand in New York' },
  // The same three posters cut apart, stacked on narrow screens.
  posters: [
    { src: image('starbucks-poster-fourth-of-july.jpg'), width: 800, height: 1462, alt: 'Starbucks poster of a Fourth of July crowd with flags, fireworks and iced drinks' },
    { src: image('starbucks-poster-us-open.jpg'), width: 800, height: 1115, alt: 'Starbucks poster of a US Open tennis match seen from above, with spectators and a coffee stand' },
    { src: image('starbucks-poster-christmas.jpg'), width: 800, height: 1382, alt: 'Starbucks poster of people with coffee cups at a Christmas stand in New York' },
  ],
  // From STARBUCKS2.png, trimmed to the lid and cups. Shown instead of the 3D cup without WebGL
  // or with reduced motion.
  cups: { src: image('starbucks-cups.png'), width: 1000, height: 848, alt: 'Loose lid and two paper cups printed with the Fourth of July illustration pattern' },
  // From CUP_PRINT.png, trimmed to the artwork; wrapped around the interactive 3D cup.
  cupPrint: image('starbucks-cup-print.webp'),
  // From STARBUCKS_3.png.
  wall: { src: image('starbucks-wall.jpg'), width: 1300, height: 1814, alt: 'Street wall pasted with the three campaign posters alternating with Starbucks logo posters' },
  // Flat illustrations, in design order: STARBUCKS_4.png, STARBUCKS_5.png and STARBUCKS_6.png.
  illustrations: [
    { src: image('starbucks-us-open.jpg'), width: 800, height: 1067, alt: 'Illustration of a US Open tennis match seen from above' },
    { src: image('starbucks-fourth-of-july.jpg'), width: 800, height: 1067, alt: 'Illustration of a Fourth of July crowd celebrating with Starbucks drinks' },
    { src: image('starbucks-christmas.jpg'), width: 800, height: 1067, alt: 'Illustration of people with coffee cups at a Christmas stand on a snowy New York street' },
  ],
  // Line breaks follow the design on wide screens; narrow screens wrap naturally.
  paragraphs: [
    ['A series of three illustrations developed for a conceptual ', br, { strong: 'Starbucks campaign' }, ' celebrating iconic moments in American ', br,
      'culture: Christmas in New York, the Fourth of July ', br, 'and the US Open.'],
    ['Through vibrant colors, expressive characters and dynamic ', br, 'compositions, the project captures the spirit of each occasion ', br,
      'while maintaining a cohesive visual language that celebrates ', br, 'diversity, community and shared experiences.'],
  ],
}
