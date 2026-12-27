import type About from '@/models/entities/About'
import type Category from '@/models/entities/Category'
import type ProfessionalSkill from '@/models/entities/ProfessionalSkill'
import type Project from '@/models/entities/Project'
import type ServiceOffer from '@/models/entities/ServiceOffer'
import type TechnicalSkill from '@/models/entities/TechnicalSkill'
import data from './snapshot.json'

export const snapshot: {
  projects: Project[]
  categories: Category[]
  technical: TechnicalSkill[]
  professional: ProfessionalSkill[]
  about: About[]
  services: ServiceOffer[]
} = data
