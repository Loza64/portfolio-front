import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { useLanguage } from '@/hooks/useLanguage'
import type Project from '@/models/entities/Project'
import { cn } from '@/lib/utils'
import styles from './ProjectCard.module.css'

export function ProjectLinks({
  project: { title, links },
}: {
  project: Project
}) {
  const { t } = useLanguage()

  return (
    <>
      {links.github && (
        <a
          className={styles.card__cmd}
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.projects.codeOf(title)}
        >
          <FaGithub aria-hidden="true" />
          <span>{t.projects.code}</span>
        </a>
      )}
      {links.app && (
        <a
          className={cn(styles.card__cmd, styles['card__cmd--accent'])}
          href={links.app}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.projects.demoOf(title)}
        >
          <ExternalLink size={14} aria-hidden="true" />
          <span>{t.projects.demo}</span>
        </a>
      )}
    </>
  )
}
