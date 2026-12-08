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

export const pamiContent = {
  year: 2025,
  categories: ['Branding', 'Packaging'],
  // Interim asset: cropped from the 1440 px page design because the original green PaMí artwork
  // is not in public/PAMÍ_PROJECT. Replace this file with the original export when available.
  mainArtwork: {
    src: web('pami-main-artwork.jpg'),
    width: 1314,
    height: 739,
    alt: 'PaMí logotype in blue hand-painted letters around a cream butterfly on a green background',
  },
  labelSize: { width: 1050, height: 1181 },
  labelPairs: [
    {
      name: 'Red',
      front: { src: label('red', 'front'), alt: 'Front label of PaMí red wine: a pink butterfly with dark red spirals, Vino Tinto, Moscatel de Alejandría' },
      back: { src: label('red', 'back'), alt: 'Back label of PaMí red wine: a cream butterfly silhouette on pink with production details' },
    },
    {
      name: 'White',
      front: { src: label('white', 'front'), alt: 'Front label of PaMí white wine: a turquoise butterfly with yellow spots, Vino Blanco, Cabernet Franc' },
      back: { src: label('white', 'back'), alt: 'Back label of PaMí white wine: a cream butterfly silhouette on turquoise with production details' },
    },
    {
      name: 'Rosé',
      front: { src: label('rose', 'front'), alt: 'Front label of PaMí rosé wine: a lilac butterfly with orange outlines, Vino Rosado, Cabernet Franc' },
      back: { src: label('rose', 'back'), alt: 'Back label of PaMí rosé wine: a cream butterfly silhouette on lilac with production details' },
    },
  ],
  mockups: [
    bottles('front', 'Fronts of the PaMí rosé, white and red wine bottles'),
    bottles('back', 'Backs of the PaMí rosé, white and red wine bottles'),
  ],
  paragraphs: [
    [{ strong: 'PaMí' }, ' is a conceptual wine brand inspired by the metamorphosis of a butterfly, symbolising transformation, openness and human connection.'],
    ['Built around the idea of “A metamorphosis in every sip,” the visual identity combines hand-painted illustrations, vibrant colours and organic textures. The project reimagines traditional wine branding through a youthful, expressive and approachable visual language.'],
  ],
}
