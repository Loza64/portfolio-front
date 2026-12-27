import type { LocalizedText } from '@/models/app/language'
import type BaseEntity from '@/sdk/model/entities/BaseEntity'

export default interface About extends BaseEntity {
  title: LocalizedText
  description: LocalizedText
  icon: string
  from: string
  to: string | null
}
