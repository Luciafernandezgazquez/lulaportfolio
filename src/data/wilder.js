// Web copies of the Wilder assets (public/images/wilder) with lowercase ASCII names.
// Originals stay in public/WILDER_PROJECT; the floor plan came from ~/Downloads.
const image = name => `/images/wilder/${name}`
// Bump when slide files are replaced so browsers fetch the new versions instead of cached ones.
const slideVersion = '?v=2'

// Shared by the floor plan legend and the dots beside each sketch.
const zones = {
  materialLibrary: { label: 'Material Library', color: '#f0c195' },
  memoryGarden: { label: 'Memory Garden', color: '#f4cfd5' },
  flowerStudio: { label: 'Flower Studio', color: '#b9d2f3' },
  memoriesThatLast: { label: 'Memories that last', color: '#d6d4b1' },
  flowerAtelier: { label: 'Flower Atelier', color: '#fdf4c3' },
}

export const wilderContent = {
  year: 2026,
  categories: ['Branding', 'Retail'],
  // From WILDER_SLIDESHOW6.jpg.
  hero: { src: image('wilder-hero.jpg') + slideVersion, width: 2400, height: 1350, alt: 'Wilder logotype in black serif letters overlapping a photo of a green ceramic dish' },
  poster: { src: image('wilder-poster.jpg'), width: 1600, height: 2264, alt: 'Memory Garden poster: paper flower collage with event dates, 20–22 November 2026, Prekersstraat 55, Antwerp' },
  // Trimmed to the visible phones with 40 source pixels of transparent margin.
  socialMockup: {
    src: image('wilder-social-mockup.png'), width: 1100, height: 800,
    alt: 'Memory Garden Instagram stories and a phone showing the Wilder event page',
  },
  // Only this slideshow changes. It starts on the Wilder logo slide (WILDER_SLIDESHOW1–4.jpg).
  slides: [
    { src: image('wilder-slide-1.jpg') + slideVersion, description: 'Wilder logotype with the Memory Garden tagline beside a paper flower arrangement' },
    { src: image('wilder-slide-2.jpg') + slideVersion, description: 'Future Vision: Flowers that last, beside a red vase of paper flowers' },
    { src: image('wilder-slide-3.jpg') + slideVersion, description: 'Concept: More Than Just Flowers, beside a white paper flower on blue' },
    { src: image('wilder-slide-4.jpg') + slideVersion, description: 'Tone, Vibe and Story: Delicate, Raw and Carefully Curated, beside red paper flowers in a white vase' },
  ],
  // From WILDER_SLIDESHOW5.jpg.
  spatialSlide: { src: image('wilder-slide-5.jpg') + slideVersion, width: 1600, height: 900, alt: 'Spatial Experience diagram: Discover, Feel, Create, Remember and Observe around a circle' },
  // left, top and width are design pixels inside the 640 px sketch column; the dot sits on the given corner.
  sketches: [
    { src: image('wilder-sketch-table-canopy.jpg'), width: 900, height: 636, zone: zones.flowerStudio, left: 0, top: 13, size: 235, corner: 'right', alt: 'Sketch of people around a table under a sheer hoop canopy' },
    { src: image('wilder-sketch-paper-garden.jpg'), width: 900, height: 636, zone: zones.memoryGarden, left: 300, top: 155, size: 202, corner: 'right', alt: 'Sketch of a visitor walking between giant paper flowers' },
    { src: image('wilder-sketch-curtains.jpg'), width: 900, height: 636, zone: zones.materialLibrary, left: 56, top: 213, size: 179, corner: 'left', alt: 'Sketch of a visitor touching layered fabric curtains' },
    { src: image('wilder-sketch-envelope-wall.jpg'), width: 900, height: 1273, zone: zones.memoriesThatLast, left: 284, top: 360, size: 145, corner: 'right', alt: 'Sketch of a woman placing a card in a wall of envelopes' },
    // The design shows only this sketch’s yellow dot; the image is anchored to it.
    { src: image('wilder-sketch-flower-grid.jpg'), width: 900, height: 1273, zone: zones.flowerAtelier, left: 20, top: 375, size: 145, corner: 'left', alt: 'Sketch of a grid of pressed paper flowers in frames' },
  ],
  aiImages: [
    { src: image('wilder-ai-pressed-flower-gallery.jpg'), alt: 'AI render of a gallery wall of framed pressed paper flowers' },
    { src: image('wilder-ai-letters-and-sheer-flowers.jpg'), alt: 'AI render of a visitor placing a card in a wall of paper envelopes' },
    { src: image('wilder-ai-textile-installation.jpg'), alt: 'AI render of a visitor touching sheer pastel fabric in a minimalist gallery' },
    { src: image('wilder-ai-giant-paper-flowers.jpg'), alt: 'AI render of a visitor walking among giant pastel paper flowers' },
    { src: image('wilder-ai-pastel-pavilion-workshop.jpg'), alt: 'AI render of a flower workshop around a table inside a pastel sheer pavilion' },
  ],
  legend: [zones.materialLibrary, zones.memoryGarden, zones.flowerStudio, zones.memoriesThatLast, zones.flowerAtelier],
  floorPlan: { src: image('wilder-floor-plan.jpg'), width: 628, height: 1288, alt: 'Floor plan of the Memory Garden pop-up with each zone marked by its colour' },
  paragraphs: [
    [{ strong: 'Memory Garden' }, ' is an immersive pop-up concept designed for Wilder, a creative floral studio in Antwerp.'],
    ['Built around the idea of “Flowers that last,” the project explores the connection between flowers, nostalgia and personal memories. Through spatial design, visual communication and interactive experiences, handmade paper flowers become meaningful keepsakes rather than temporary objects.'],
  ],
}
