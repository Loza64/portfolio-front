import type { LocalizedText } from '@/models/app/language'
import type BaseEntity from '@/sdk/model/entities/BaseEntity'

export default interface Category extends BaseEntity {
  name: LocalizedText
  icon: string
  order: number
}
