import {
  Activity,
  Briefcase,
  CodeXml,
  FolderOpen,
  House,
  Mail,
  type LucideIcon,
} from 'lucide-react'
import { SectionsEnum, type SectionId } from '@/enum/sections'

interface NavigationItem {
  id: SectionId
  icon: LucideIcon
}

export const navigation: NavigationItem[] = [
  { id: SectionsEnum.HOME, icon: House },
  { id: SectionsEnum.PROJECTS, icon: FolderOpen },
  { id: SectionsEnum.SERVICES, icon: Briefcase },
  { id: SectionsEnum.ABOUT, icon: Activity },
  { id: SectionsEnum.SKILLS, icon: CodeXml },
  { id: SectionsEnum.CONTACT, icon: Mail },
]

export const sectionPath = (id: SectionId) =>
  id === SectionsEnum.HOME ? '/' : `/${id}`
