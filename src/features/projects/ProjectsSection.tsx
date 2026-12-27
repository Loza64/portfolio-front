import { projectService } from '@/api'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { queryKeys } from '@/config/queryClient'
import { snapshot } from '@/data'
import { SectionsEnum } from '@/enum/sections'
import { useFindAll } from '@/hooks/core/useFindAll'
import { useLanguage } from '@/hooks/useLanguage'
import { ProjectCard } from './ProjectCard'
import styles from './ProjectsSection.module.css'

export default function ProjectsSection() {
  const { t } = useLanguage()
  const { data: projects } = useFindAll({
    service: projectService,
    queryKey: queryKeys.projects,
    fallback: snapshot.projects,
  })
  const oldestFirst = [...projects].sort((a, b) =>
    a.createdAt.localeCompare(b.createdAt)
  )

  return (
    <Section
      id={SectionsEnum.PROJECTS}
      title={t.projects.title}
      lead={t.projects.lead}
    >
      <div className={styles.list}>
        {oldestFirst.map((project) => (
          <Reveal key={project.id} from="translateY(-30px)">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
