// Web copies of the STAP assets (public/images/stap) with lowercase ASCII names.
// Originals stay in public/STAP_PROJECT; VIDEO_STAP.mov is kept there as the backup.
const image = name => `/images/stap/${name}`
const br = { br: true }

export const stapContent = {
  year: 2026,
  categories: ['UX/UI', '3D'],
  // From STAP_1.png, trimmed of its 10 transparent rows at the bottom.
  hero: { src: image('stap-hero.jpg'), width: 2400, height: 1339, alt: 'The stap logotype in white over a rusty texture on a soft pink background' },
  // From VIDEO_STAP.mov: H.264, 1920 px wide, no audio, index at the start of the file. The
  // recording's 4 px grey top edge is trimmed. The poster is the first frame; reduced motion
  // shows the still, the configurator's final frame.
  video: {
    src: image('stap-configurator.mp4'),
    width: 1920,
    height: 1084,
    poster: image('stap-configurator-poster.jpg'),
    still: { src: image('stap-configurator-still.jpg'), width: 1920, height: 1085 },
    label: 'Screen recording of the STAP 3D lamp configurator: choosing a lamp model, colour, material, light temperature and background',
  },
  // The video opens the live configurator in a new tab.
  configurator: { href: 'https://my-lamp-omega.vercel.app', label: 'Open the STAP 3D lamp configurator' },
  // Line breaks follow the design on wide screens; narrow screens wrap naturally.
  paragraphs: [
    [{ strong: 'STAP' }, ' is a conceptual ', br, 'Dutch lighting brand that ', br, 'combines playful colours, ', br, 'sculptural forms and ', br, 'contemporary design.'],
    ['Built around the idea of “Light, ', br, 'stacked differently,” the ', br, 'project brings the brand to life ', br, 'through an interactive 3D ', br,
      'configurator, allowing users ', br, 'to personalise their lamps by ', br, 'experimenting with colours, ', br, 'materials, patterns and ', br, 'lighting.'],
    ['The experience transforms ', br, 'online shopping into a playful ', br, 'and immersive creative ', br, 'process.'],
  ],
}
