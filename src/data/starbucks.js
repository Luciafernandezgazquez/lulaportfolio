// Web copies of the Starbucks assets (public/images/starbucks) with lowercase ASCII names.
// Originals stay in public/STARBUCKS_PROJECT. Transparent margins are trimmed to the visible
// content; semi-transparent shadows are flattened onto the page background.
const image = name => `/images/starbucks/${name}`

// Text lives in src/i18n/en.js and es.js.
export const starbucksContent = t => ({
  year: 2026,
  // From STARBUCKS_1.png: the three posters, trimmed to their edges.
  hero: { src: image('starbucks-hero.jpg'), width: 2200, height: 1171, alt: t.alt.hero },
  // The same three posters cut apart, stacked on narrow screens.
  posters: [
    { src: image('starbucks-poster-fourth-of-july.jpg'), width: 800, height: 1462, alt: t.alt.posterFourthOfJuly },
    { src: image('starbucks-poster-us-open.jpg'), width: 800, height: 1115, alt: t.alt.posterUsOpen },
    { src: image('starbucks-poster-christmas.jpg'), width: 800, height: 1382, alt: t.alt.posterChristmas },
  ],
  // From STARBUCKS2.png, trimmed to the lid and cups. Shown instead of the 3D cup without WebGL
  // or with reduced motion.
  cups: { src: image('starbucks-cups.png'), width: 1000, height: 848, alt: t.alt.cups },
  // From CUP_PRINT.png, trimmed to the artwork; wrapped around the interactive 3D cup.
  cupPrint: image('starbucks-cup-print.webp'),
  // From STARBUCKS_3.png.
  wall: { src: image('starbucks-wall.jpg'), width: 1300, height: 1814, alt: t.alt.wall },
  // Flat illustrations, in design order: STARBUCKS_4.png, STARBUCKS_5.png and STARBUCKS_6.png.
  illustrations: [
    { src: image('starbucks-us-open.jpg'), width: 800, height: 1067, alt: t.alt.usOpen },
    { src: image('starbucks-fourth-of-july.jpg'), width: 800, height: 1067, alt: t.alt.fourthOfJuly },
    { src: image('starbucks-christmas.jpg'), width: 800, height: 1067, alt: t.alt.christmas },
  ],
  paragraphs: t.paragraphs,
})
