import type About from '@/models/entities/About'
import type Category from '@/models/entities/Category'
import type Message from '@/models/entities/Message'
import type ProfessionalSkill from '@/models/entities/ProfessionalSkill'
import type Project from '@/models/entities/Project'
import type ServiceOffer from '@/models/entities/ServiceOffer'
import type TechnicalSkill from '@/models/entities/TechnicalSkill'
import Service from '@/sdk/core/Service'

export const projectService = new Service<Project>({ endpoint: 'projects' })
export const aboutService = new Service<About>({ endpoint: 'about' })
export const messageService = new Service<Message>({ endpoint: 'messages' })

export const serviceOfferService = new Service<ServiceOffer>({
  endpoint: 'services',
})

export const categoryService = new Service<Category>({
  endpoint: 'categories',
})

export const technicalSkillService = new Service<TechnicalSkill>({
  endpoint: 'skills/technical',
})

export const professionalSkillService = new Service<ProfessionalSkill>({
  endpoint: 'skills/professional',
})
