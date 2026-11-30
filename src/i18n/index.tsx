import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { ui, type UiKey } from './ui'

export const langs = ['ca', 'es', 'en', 'fr'] as const
export type Lang = (typeof langs)[number]

/** A piece of text in every language. */
export type L<T = string> = Record<Lang, T>

const STORAGE_KEY = 'lang'

// First visit: use the browser language if we have it, otherwise Catalan.
function initialLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved && (langs as readonly string[]).includes(saved)) return saved as Lang
  const browser = navigator.language.slice(0, 2)
  return (langs as readonly string[]).includes(browser) ? (browser as Lang) : 'ca'
}

interface LangContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Interface string by key. */
  t: (key: UiKey) => string
  /** Pick the current language from a translated value. */
  tr: <T>(value: L<T>) => T
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = ui['meta.title'][lang]
    localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const value: LangContextValue = {
    lang,
    setLang: setLangState,
    t: (key) => ui[key][lang],
    tr: (v) => v[lang],
  }

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>')
  return ctx
}
