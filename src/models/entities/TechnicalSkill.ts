import type BaseEntity from '@/sdk/model/entities/BaseEntity'
import type Category from './Category'
import type Upload from './Upload'

export default interface TechnicalSkill extends BaseEntity {
  name: string
  image: Upload | null
  category: Category | null
  percentage: number | null
}
