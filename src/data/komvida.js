const slideDescriptions = [
  'Pink cover with the Komvida wordmark and 2025 edition date',
  'Contents of the brand identity manual',
  'Introduction to the identity',
  'Brand mission', 'Brand vision', 'Brand values',
  'Introduction to logo construction', 'Annotated construction of the Komvida wordmark',
  'The spiral O', 'Wordmark proportions and alignment', 'Logo variations',
  'Wordmark with the “The Real Kombucha” tagline', 'Clear space around the logo',
  'Corporate colour palette', 'Introduction to corporate typography',
  'Gilroy Bold type specimen', 'Gilroy Regular type specimen', 'Gilroy Italic type specimen',
]

export const komvidaContent = {
  year: 2026,
  slides: slideDescriptions.map((description, index) => ({
    src: `/KOMVIDA_PROJECT/Component 4/KOMVIDA ${index + 1}.png`, description,
  })),
  mockups: [
    { src: '/images/mokcup_komvida-10 1.jpg', alt: 'Smartphone surrounded by colourful Komvida promotional materials', width: 1920, height: 1078 },
    { src: '/images/KOMVIDA_billboard.jpg', alt: 'Outdoor billboard with three colourful Komvida campaign posters', width: 3840, height: 2155 },
    { src: '/images/KOMVIDA_mockup3.jpg', alt: 'Three patterned Komvida phone cases in blue, pink and yellow', width: 5491, height: 3082 },
  ],
  paragraphs: [
    ['This project reimagines ', { strong: 'Komvida’s identity' }, ' through the lens of fermentation as a living, transformative process.'],
    ['The custom logotype, featuring a spiral “O”, symbolizes movement, vitality, and growth, becoming the core element of the visual system. Organic shapes, vibrant colors, and fluid graphics extend this idea across all applications, creating a cohesive and dynamic identity.'],
    ['The result is a fresh, contemporary brand that feels approachable and energetic while staying true to Komvida’s values of health, sustainability, and authenticity.'],
  ],
}
