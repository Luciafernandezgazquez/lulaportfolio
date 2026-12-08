// Web copies of the Peter Pan assets (public/images/peter-pan) with lowercase ASCII names.
// Originals stay in public/PETERPAN_PROJECT. PNGs with transparent margins are trimmed
// to their visible content; the layout restores the design positions.
const image = name => `/images/peter-pan/${name}`

export const peterPanContent = {
  year: 2026,
  // From PETER_PAN1.png.
  hero: { src: image('peter-pan-hero.jpg'), width: 2400, height: 1433, alt: 'Closed Peter Pan book with a soft blue and green gradient cover on a light blue background' },
  // From PETER_PAN2.png.
  posterAndCover: { src: image('peter-pan-poster-and-cover.png'), width: 605, height: 525, alt: 'Unfolded Peter Pan poster with typewriter text beside a small gradient book cover' },
  // From PETER_PAN3.png.
  gradientCircle: { src: image('peter-pan-gradient-circle.png'), width: 565, height: 545, alt: 'Soft blurred circle fading from mint green to pale blue' },
  // From PETER_PAN5.png and PETER_PAN4.png.
  openSpreads: { src: image('peter-pan-open-spreads.jpg'), width: 1600, height: 1067, alt: 'Open Peter Pan books arranged diagonally, showing gradient pages and curved typography' },
  stackedBooks: { src: image('peter-pan-stacked-books.jpg'), width: 1600, height: 1057, alt: 'Stack of Peter Pan books on a mint background' },
  // From PETER_PAN6.png.
  floatingBooks: { src: image('peter-pan-floating-books.jpg'), width: 1600, height: 913, alt: 'Two Peter Pan books floating against a grey-blue background' },
  // Trimmed from PETER_PAN7.png; the band behind it uses the image’s own background colour.
  silhouette: { src: image('peter-pan-silhouette.png'), width: 222, height: 349, alt: '' },
  paragraphs: [
    ['A contemporary editorial reinterpretation of ', { strong: 'Peter Pan' }, ', exploring nostalgia, fading memories and ', { br: true }, 'the fear of growing up.'],
    ['Through experimental typography, soft gradients, fragmented compositions and tactile interactions, the publication transforms a familiar childhood story into a reflective reading experience for an adult audience, positioning the book as a collectible design object.'],
  ],
}
