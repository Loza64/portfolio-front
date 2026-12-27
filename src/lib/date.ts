import type { Language } from '@/models/app/language'

export function formatMonth(value: string, language: Language): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return value
  }

  const text = new Intl.DateTimeFormat(language, {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(date)
    .replace(/\./g, '')
    .replace(' de ', ' ')

  return text.charAt(0).toUpperCase() + text.slice(1)
}
