// Text (slide descriptions, alt texts, paragraphs) lives in src/i18n/en.js and es.js.
export const komvidaContent = t => ({
  year: 2026,
  slides: t.slides.map((description, index) => ({
    src: `/KOMVIDA_PROJECT/Component 4/KOMVIDA ${index + 1}.png`, description,
  })),
  mockups: [
    { src: '/images/mokcup_komvida-10 1.jpg', alt: t.alt.phone, width: 1920, height: 1078 },
    { src: '/images/KOMVIDA_billboard.jpg', alt: t.alt.billboard, width: 3840, height: 2155 },
    { src: '/images/KOMVIDA_mockup3.jpg', alt: t.alt.phoneCases, width: 5491, height: 3082 },
  ],
  paragraphs: t.paragraphs,
})
