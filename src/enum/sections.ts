export const SectionsEnum = {
  HOME: 'home',
  SKILLS: 'skills',
  SERVICES: 'services',
  PROJECTS: 'projects',
  ABOUT: 'about',
  CONTACT: 'contact',
} as const

export type SectionId = (typeof SectionsEnum)[keyof typeof SectionsEnum]

export const isSection = (value?: string): value is SectionId =>
  Object.values<string>(SectionsEnum).includes(value ?? '')
