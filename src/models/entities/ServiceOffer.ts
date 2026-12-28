import type { LocalizedText } from '@/models/app/language'
import type BaseEntity from '@/sdk/model/entities/BaseEntity'

export default interface ServiceOffer extends BaseEntity {
  name: LocalizedText
  description: LocalizedText | null
  icon: string
}
