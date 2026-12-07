const cards = [
  ['komvida', 'Komvida', 'P1_KOMVIDA_CARD.png'],
  ['pami', 'Pamí', 'P2_PAMÍ_CARD.png'],
  ['wilder', 'Wilder', 'P3_WILDER_CARD.png'],
  ['peter-pan', 'Peter Pan', 'P4_PETERPAN_CARD.png'],
  ['on-bloom', 'On Bloom', 'P5_ONBLOOM_CARD.png'],
  ['starbucks', 'Starbucks', 'P6_STARBUCKS_CARD.png'],
  ['stap', 'STAP', 'P7_STAP_CARD copia.png'],
]

export const projects = cards.map(([id, title, filename]) => ({
  id, title, image: '/images/' + filename, category: null, pagePath: null,
}))
