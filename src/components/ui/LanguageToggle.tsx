import { useLanguage } from '@/hooks/useLanguage'

export function LanguageToggle({ className }: { className?: string }) {
  const { language, toggleLanguage } = useLanguage()
  const [code, lang, label] =
    language === 'es'
      ? ['EN', 'en', 'Switch to English']
      : ['ES', 'es', 'Cambiar a español']

  return (
    <button
      type="button"
      className={className}
      onClick={toggleLanguage}
      lang={lang}
      aria-label={label}
      title={label}
    >
      {code}
    </button>
  )
}
