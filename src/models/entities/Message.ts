import type { MessageFormValues } from '@/schemas/message'
import type BaseEntity from '@/sdk/model/entities/BaseEntity'

export default interface Message extends BaseEntity, MessageFormValues {}
