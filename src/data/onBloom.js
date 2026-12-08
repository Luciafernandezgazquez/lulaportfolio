// Web copies of the On Bloom assets (public/images/on-bloom) with lowercase ASCII names.
// Originals stay in public/ONBLOOM_PROJECT (mockups) and ONBLOOM_PROJECT/ONBLOOM_PHOTOS.
const image = name => `/images/on-bloom/${name}`

const br = { br: true }

const photo = (number, alt, ratio = 1.5) => ({ src: image(`on-bloom-photo-${number}.jpg`), alt, ratio })

export const onBloomContent = {
  year: 2026,
  categories: ['Photography', 'Editorial'],
  // From ONBLOOM_MOCKUP.png and ONBLOOM_MOCKUP2.png.
  hero: { src: image('on-bloom-hero.jpg'), width: 2400, height: 1800, alt: 'On Bloom hardcover book with four translucent tulip petals on its cover' },
  footer: { src: image('on-bloom-footer.jpg'), width: 2880, height: 1920, alt: 'Open On Bloom books showing tulip petals, a red tulip on its leaf and glass spheres' },
  // From IMG_6809ONBLOOM_01.jpg … IMG_6933ONBLOOM_01.jpg; every photo is revealed once.
  photos: [
    photo(6809, 'Drooping yellow tulip bud on a curved stem', 2 / 3),
    photo(6818, 'Dark red tulip among yellow and white tulips'),
    photo(6828, 'Pink and white tulip head seen from below'),
    photo(6840, 'Single pink tulip petal'),
    photo(6844, 'Pink and yellow tulip petals arranged like a pinwheel'),
    photo(6846, 'Glass sphere resting on a yellow tulip'),
    photo(6847, 'Yellow tulip lying on its side with a loose petal'),
    photo(6848, 'Yellow tulip petal seen through a glass sphere'),
    photo(6852, 'Pink tulip petal seen through a glass sphere'),
    photo(6860, 'Green tulip leaf curving behind a glass sphere'),
    photo(6865, 'Tulip stamens magnified through a glass sphere'),
    photo(6871, 'Open red tulip seen from above'),
    photo(6873, 'Open red tulip lying on a green leaf'),
    photo(6879, 'Two pink petals beside a green tulip stem'),
    photo(6881, 'Red tulip on a tall stem with curling leaves', 2 / 3),
    photo(6886, 'Red tulip on a long stem beside a glass sphere'),
    photo(6902, 'Red tulip resting across a green leaf'),
    photo(6910, 'Four tulip petals in a row, from yellow to lilac'),
    photo(6918, 'Upright yellow tulip, backlit'),
    photo(6922, 'Translucent yellow tulip petal around its stamen'),
    photo(6933, 'Scattered tulip petals, stems and leaves'),
  ],
  // Line breaks follow the design on desktop; on mobile the breaks are hidden and text wraps.
  paragraphs: [
    [{ strong: 'On Bloom' }, ' is a photographic ', br, 'and editorial exploration of ', br, 'the tulip beyond its ', br, 'conventional form. Inspired by ', br, 'a personal connection to ', br, 'flowers, the project uses ', br, 'close-up photography, soft ', br, 'lighting and experimental ', br, 'compositions to reveal the ', br, 'flower’s textures, ', br, 'translucency and anatomy.'],
    ['Presented as a collectible ', br, 'coffee table book, it explores ', br, 'the boundaries between ', br, 'nature, abstraction ', br, 'and visual storytelling.'],
  ],
}
