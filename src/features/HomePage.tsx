import { useEffect } from 'react'
import { SectionsEnum, type SectionId } from '@/enum/sections'
import { scrollToSection } from '@/lib/scroll'
import ContactSection from './contact/ContactSection'
import ExperienceSection from './experience/ExperienceSection'
import Hero from './hero/Hero'
import ProjectsSection from './projects/ProjectsSection'
import ServicesSection from './services/ServicesSection'
import SkillsSection from './skills/SkillsSection'

export default function HomePage({
  initialSection,
}: {
  initialSection: SectionId
}) {
  useEffect(() => {
    if (initialSection !== SectionsEnum.HOME) {
      scrollToSection(initialSection, 'instant')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <Hero />
      <ProjectsSection />
      <ServicesSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
    </>
  )
}
