import type { LocalizedText } from '@/models/app/language'
import type BaseEntity from '@/sdk/model/entities/BaseEntity'
import type Upload from './Upload'

export default interface Project extends BaseEntity {
  title: string
  description: LocalizedText
  image: Upload | null
  from: string
  to: string | null
  experience?: { id: string; title: LocalizedText } | null
  technologies?: { id: string; name: string; image: Upload | null }[]
  links: {
    github?: string | null
    app?: string | null
  }
}
