// Web copies of the PaMí assets with lowercase ASCII names. Accented folder names such as
// “PAMÍ_PROJECT” can be requested in two Unicode spellings, which broke images in Safari.
const folder = '/images/pami'
const label = (variety, side) => `${folder}/pami-label-${variety}-${side}.jpg`
const web = name => `${folder}/${name}`

// Both mockups share one symmetric crop of the original 11673 × 8253 canvases
// (x 2436–9236, y 900–7350), which removes most of the transparent padding.
// The layout restores the remaining canvas spacing so the bottles sit where the design places them.
const bottles = (side, alt) => ({
  alt,
  width: 1800,
  height: 1707,
  // PNG only: Chrome decodes large macOS-encoded AVIFs with transparency as fully transparent.
  srcSet: `${web(`pami-bottles-${side}-900.png`)} 900w, ${web(`pami-bottles-${side}-1800.png`)} 1800w`,
  src: web(`pami-bottles-${side}-1800.png`),
})

// Text lives in src/i18n/en.js and es.js.
export const pamiContent = t => ({
  year: 2025,
  categories: ['Branding', 'Packaging'],
  // Interim asset: cropped from the 1440 px page design because the original green PaMí artwork
  // is not in public/PAMÍ_PROJECT. Replace this file with the original export when available.
  mainArtwork: {
    src: web('pami-main-artwork.jpg'),
    width: 1314,
    height: 739,
    alt: t.alt.mainArtwork,
  },
  labelSize: { width: 1050, height: 1181 },
  labelPairs: [
    {
      name: t.wines.red,
      front: { src: label('red', 'front'), alt: t.alt.redFront },
      back: { src: label('red', 'back'), alt: t.alt.redBack },
    },
    {
      name: t.wines.white,
      front: { src: label('white', 'front'), alt: t.alt.whiteFront },
      back: { src: label('white', 'back'), alt: t.alt.whiteBack },
    },
    {
      name: t.wines.rose,
      front: { src: label('rose', 'front'), alt: t.alt.roseFront },
      back: { src: label('rose', 'back'), alt: t.alt.roseBack },
    },
  ],
  mockups: [
    bottles('front', t.alt.bottlesFront),
    bottles('back', t.alt.bottlesBack),
  ],
  paragraphs: t.paragraphs,
})
