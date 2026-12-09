import { dictionaries, setLanguage, useLanguage, useText } from '../i18n/index.js'
import './LanguageSwitch.css'

const languages = ['en', 'es']

// EN / ES on the home page. The choice is saved, so every other page opens in that language.
export default function LanguageSwitch() {
  const current = useLanguage()
  const t = useText().languageSwitch
  return <div className="language-switch" role="group" aria-label={t.label}>
    {languages.map(language => <button key={language} type="button" lang={language}
      aria-label={dictionaries[language].languageSwitch[language]} aria-pressed={language === current} onClick={() => setLanguage(language)}>
      {language.toUpperCase()}
    </button>)}
  </div>
}
