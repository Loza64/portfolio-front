import { useContext } from 'react'
import { LanguageContext } from '@/context/LanguageContext'

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('LanguageProvider no ha sido inicializado')
  }
  return context
}
