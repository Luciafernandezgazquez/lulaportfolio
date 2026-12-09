// Web copies of the On Bloom assets (public/images/on-bloom) with lowercase ASCII names.
// Originals stay in public/ONBLOOM_PROJECT (mockups) and ONBLOOM_PROJECT/ONBLOOM_PHOTOS.
const image = name => `/images/on-bloom/${name}`

const photo = (number, ratio = 1.5) => ({ number, src: image(`on-bloom-photo-${number}.jpg`), ratio })

// From IMG_6809ONBLOOM_01.jpg … IMG_6933ONBLOOM_01.jpg; every photo is revealed once.
const photos = [
  photo(6809, 2 / 3),
  photo(6818),
  photo(6828),
  photo(6840),
  photo(6844),
  photo(6846),
  photo(6847),
  photo(6848),
  photo(6852),
  photo(6860),
  photo(6865),
  photo(6871),
  photo(6873),
  photo(6879),
  photo(6881, 2 / 3),
  photo(6886),
  photo(6902),
  photo(6910),
  photo(6918),
  photo(6922),
  photo(6933),
]

// Text lives in src/i18n/en.js and es.js.
export const onBloomContent = t => ({
  year: 2026,
  categories: ['Photography', 'Editorial'],
  // From ONBLOOM_MOCKUP.png and ONBLOOM_MOCKUP2.png.
  hero: { src: image('on-bloom-hero.jpg'), width: 2400, height: 1800, alt: t.alt.hero },
  footer: { src: image('on-bloom-footer.jpg'), width: 2880, height: 1920, alt: t.alt.footer },
  photos,
  // Descriptions of the photos, by photo number (the photo list itself never changes, so a
  // language switch keeps the photos already revealed).
  photoAlts: t.photos,
  paragraphs: t.paragraphs,
})
