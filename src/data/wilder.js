// Web copies of the Wilder assets (public/images/wilder) with lowercase ASCII names.
// Originals stay in public/WILDER_PROJECT; the floor plan came from ~/Downloads.
const image = name => `/images/wilder/${name}`
// Bump when slide files are replaced so browsers fetch the new versions instead of cached ones.
const slideVersion = '?v=2'

// Shared by the floor plan legend and the dots beside each sketch.
const zoneColors = {
  materialLibrary: '#f0c195',
  memoryGarden: '#f4cfd5',
  flowerStudio: '#b9d2f3',
  memoriesThatLast: '#d6d4b1',
  flowerAtelier: '#fdf4c3',
}

// Text lives in src/i18n/en.js and es.js.
export const wilderContent = t => {
const zones = Object.fromEntries(Object.entries(zoneColors).map(([key, color]) => [key, { label: t.zones[key], color }]))
return {
  year: 2026,
  categories: ['Branding', 'Retail'],
  // From WILDER_SLIDESHOW6.jpg.
  hero: { src: image('wilder-hero.jpg') + slideVersion, width: 2400, height: 1350, alt: t.alt.hero },
  poster: { src: image('wilder-poster.jpg'), width: 1600, height: 2264, alt: t.alt.poster },
  // Trimmed to the visible phones with 40 source pixels of transparent margin.
  socialMockup: {
    src: image('wilder-social-mockup.png'), width: 1100, height: 800,
    alt: t.alt.socialMockup,
  },
  // Only this slideshow changes. It starts on the Wilder logo slide (WILDER_SLIDESHOW1–4.jpg).
  slides: [
    { src: image('wilder-slide-1.jpg') + slideVersion, description: t.slides[0] },
    { src: image('wilder-slide-2.jpg') + slideVersion, description: t.slides[1] },
    { src: image('wilder-slide-3.jpg') + slideVersion, description: t.slides[2] },
    { src: image('wilder-slide-4.jpg') + slideVersion, description: t.slides[3] },
  ],
  // From WILDER_SLIDESHOW5.jpg.
  spatialSlide: { src: image('wilder-slide-5.jpg') + slideVersion, width: 1600, height: 900, alt: t.alt.spatialSlide },
  // left, top and width are design pixels inside the 640 px sketch column; the dot sits on the given corner.
  sketches: [
    { src: image('wilder-sketch-table-canopy.jpg'), width: 900, height: 636, zone: zones.flowerStudio, left: 0, top: 13, size: 235, corner: 'right', alt: t.alt.sketchTableCanopy },
    { src: image('wilder-sketch-paper-garden.jpg'), width: 900, height: 636, zone: zones.memoryGarden, left: 300, top: 155, size: 202, corner: 'right', alt: t.alt.sketchPaperGarden },
    { src: image('wilder-sketch-curtains.jpg'), width: 900, height: 636, zone: zones.materialLibrary, left: 56, top: 213, size: 179, corner: 'left', alt: t.alt.sketchCurtains },
    { src: image('wilder-sketch-envelope-wall.jpg'), width: 900, height: 1273, zone: zones.memoriesThatLast, left: 284, top: 360, size: 145, corner: 'right', alt: t.alt.sketchEnvelopeWall },
    // The design shows only this sketch’s yellow dot; the image is anchored to it.
    { src: image('wilder-sketch-flower-grid.jpg'), width: 900, height: 1273, zone: zones.flowerAtelier, left: 20, top: 375, size: 145, corner: 'left', alt: t.alt.sketchFlowerGrid },
  ],
  aiImages: [
    { src: image('wilder-ai-pressed-flower-gallery.jpg'), alt: t.alt.aiPressedFlowerGallery },
    { src: image('wilder-ai-letters-and-sheer-flowers.jpg'), alt: t.alt.aiLetters },
    { src: image('wilder-ai-textile-installation.jpg'), alt: t.alt.aiTextile },
    { src: image('wilder-ai-giant-paper-flowers.jpg'), alt: t.alt.aiGiantFlowers },
    { src: image('wilder-ai-pastel-pavilion-workshop.jpg'), alt: t.alt.aiPavilion },
  ],
  legend: [zones.materialLibrary, zones.memoryGarden, zones.flowerStudio, zones.memoriesThatLast, zones.flowerAtelier],
  floorPlan: { src: image('wilder-floor-plan.jpg'), width: 628, height: 1288, alt: t.alt.floorPlan },
  paragraphs: t.paragraphs,
}
}
