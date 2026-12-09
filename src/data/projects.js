import { komvidaContent } from './komvida.js'
import { pamiContent } from './pami.js'
import { wilderContent } from './wilder.js'
import { peterPanContent } from './peterPan.js'
import { onBloomContent } from './onBloom.js'
import { starbucksContent } from './starbucks.js'
import { stapContent } from './stap.js'
import { dictionaries, useLanguage } from '../i18n/index.js'

// Categories are English keys; the pills show them translated (categories in src/i18n).
const cards = [
  ['komvida', 'Komvida', 'P1_KOMVIDA_CARD.png', ['Branding'], { pagePath: '/projects/komvida', content: komvidaContent }],
  ['pami', 'Pamí', 'P2_PAMÍ_CARD.png', ['Branding'], { pagePath: '/projects/pami', content: pamiContent }],
  ['wilder', 'Wilder', 'P3_WILDER_CARD.png', ['Branding', 'Retail'], { pagePath: '/projects/wilder', content: wilderContent }],
  ['peter-pan', 'Peter Pan', 'P4_PETERPAN_CARD.png', ['Editorial'], { pagePath: '/projects/peter-pan', content: peterPanContent }],
  ['on-bloom', 'On Bloom', 'P5_ONBLOOM_CARD.png', ['Editorial', 'Photography'], { pagePath: '/projects/on-bloom', content: onBloomContent }],
  ['starbucks', 'Starbucks', 'P6_STARBUCKS_CARD.png', ['Illustration'], { pagePath: '/projects/starbucks', content: starbucksContent }],
  ['stap', 'STAP', 'P7_STAP_CARD copia.png', ['UX/UI'], { pagePath: '/projects/stap', content: stapContent }],
]

// Language-independent card data: id, title, card image, categories and page path.
export const projects = cards.map(([id, title, filename, categories, { pagePath }]) => ({
  id, title, image: '/images/' + filename, categories, pagePath,
}))

const contentBuilders = Object.fromEntries(cards.map(([id, , , , { content }]) => [id, content]))
const cache = new Map()

// One project with its page content in the given language. Built once per language, so the
// objects stay the same between renders.
export function getProject(id, language) {
  const cacheKey = `${id}:${language}`
  if (!cache.has(cacheKey)) {
    const project = projects.find(item => item.id === id)
    cache.set(cacheKey, { ...project, content: contentBuilders[id](dictionaries[language].projects[id]) })
  }
  return cache.get(cacheKey)
}

export const useProject = id => getProject(id, useLanguage())
