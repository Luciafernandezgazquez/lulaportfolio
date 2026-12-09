import { useSyncExternalStore } from 'react'
import en from './en.js'
import es from './es.js'

// The site's languages. English is the default; the visitor's choice is remembered in localStorage.
export const dictionaries = { en, es }
const STORAGE_KEY = 'lang'
const listeners = new Set()

function stored() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return Object.hasOwn(dictionaries, value ?? '') ? value : 'en'
  } catch {
    return 'en'
  }
}

let current = stored()
document.documentElement.lang = current

function apply(language) {
  if (language === current || !Object.hasOwn(dictionaries, language)) return
  current = language
  document.documentElement.lang = language
  listeners.forEach(notify => notify())
}

export function setLanguage(language) {
  try { localStorage.setItem(STORAGE_KEY, language) } catch { /* private mode: the choice lasts this visit */ }
  apply(language)
}

// Keeps other open tabs of the site in the same language.
window.addEventListener('storage', event => { if (event.key === STORAGE_KEY) apply(stored()) })

function subscribe(notify) {
  listeners.add(notify)
  return () => listeners.delete(notify)
}

export const useLanguage = () => useSyncExternalStore(subscribe, () => current)
export const useText = () => dictionaries[useLanguage()]

// Fills {placeholders}: format('Slide {n} of {total}.', { n: 1, total: 4 }).
export const format = (text, values) => text.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match)
