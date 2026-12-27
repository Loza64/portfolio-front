import type { Language } from '@/models/app/language'
import { en } from './en'
import { es, type Dictionary } from './es'

export type { Dictionary }

export const dictionaries: Record<Language, Dictionary> = { es, en }
