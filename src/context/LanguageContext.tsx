import { createContext } from 'react'
import type { Dictionary } from '@/i18n'
import type { Language } from '@/models/app/language'

export interface LanguageContextValue {
  language: Language
  t: Dictionary
  toggleLanguage: () => void
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
)
