import type { Language } from '@/models/app/language'
import type { MessageFormValues } from '@/schemas/message'
import type BaseEntity from '@/sdk/model/entities/BaseEntity'

export default interface Message extends BaseEntity, MessageFormValues {
  language: Language
}
