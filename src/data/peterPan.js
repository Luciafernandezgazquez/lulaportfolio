// Web copies of the Peter Pan assets (public/images/peter-pan) with lowercase ASCII names.
// Originals stay in public/PETERPAN_PROJECT. PNGs with transparent margins are trimmed
// to their visible content; the layout restores the design positions.
const image = name => `/images/peter-pan/${name}`

// Text lives in src/i18n/en.js and es.js.
export const peterPanContent = t => ({
  year: 2026,
  // From PETER_PAN1.png.
  hero: { src: image('peter-pan-hero.jpg'), width: 2400, height: 1433, alt: t.alt.hero },
  // From PETER_PAN2.png.
  posterAndCover: { src: image('peter-pan-poster-and-cover.png'), width: 605, height: 525, alt: t.alt.posterAndCover },
  // From PETER_PAN3.png.
  gradientCircle: { src: image('peter-pan-gradient-circle.png'), width: 565, height: 545, alt: t.alt.gradientCircle },
  // From PETER_PAN5.png and PETER_PAN4.png.
  openSpreads: { src: image('peter-pan-open-spreads.jpg'), width: 1600, height: 1067, alt: t.alt.openSpreads },
  stackedBooks: { src: image('peter-pan-stacked-books.jpg'), width: 1600, height: 1057, alt: t.alt.stackedBooks },
  // From PETER_PAN6.png.
  floatingBooks: { src: image('peter-pan-floating-books.jpg'), width: 1600, height: 913, alt: t.alt.floatingBooks },
  // Trimmed from PETER_PAN7.png; the band behind it uses the image’s own background colour.
  silhouette: { src: image('peter-pan-silhouette.png'), width: 222, height: 349, alt: '' },
  paragraphs: t.paragraphs,
})
