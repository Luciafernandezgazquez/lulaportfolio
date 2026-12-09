// Web copies of the STAP assets (public/images/stap) with lowercase ASCII names.
// Originals stay in public/STAP_PROJECT; VIDEO_STAP.mov is kept there as the backup.
const image = name => `/images/stap/${name}`

// Text lives in src/i18n/en.js and es.js.
export const stapContent = t => ({
  year: 2026,
  categories: ['UX/UI', '3D'],
  // From STAP_1.png, trimmed of its 10 transparent rows at the bottom.
  hero: { src: image('stap-hero.jpg'), width: 2400, height: 1339, alt: t.alt.hero },
  // From VIDEO_STAP.mov: H.264, 1920 px wide, no audio, index at the start of the file. The
  // recording's 4 px grey top edge is trimmed. The poster is the first frame; reduced motion
  // shows the still, the configurator's final frame.
  video: {
    src: image('stap-configurator.mp4'),
    width: 1920,
    height: 1084,
    poster: image('stap-configurator-poster.jpg'),
    still: { src: image('stap-configurator-still.jpg'), width: 1920, height: 1085 },
    label: t.videoLabel,
  },
  // The video opens the live configurator in a new tab.
  configurator: { href: 'https://my-lamp-omega.vercel.app', label: t.configuratorLabel },
  paragraphs: t.paragraphs,
})
