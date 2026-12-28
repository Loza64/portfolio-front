import { useLanguage } from '@/hooks/useLanguage'
import type Project from '@/models/entities/Project'
import { imageUrl } from '@/lib/cloudinary'
import { cn } from '@/lib/utils'
import styles from './ProjectTechnologies.module.css'

interface ProjectTechnologiesProps {
  technologies: Project['technologies']
  compact?: boolean
}

export function ProjectTechnologies({
  technologies = [],
  compact = false,
}: ProjectTechnologiesProps) {
  const { t } = useLanguage()

  if (technologies.length === 0) {
    return null
  }

  return (
    <ul
      className={cn(styles.list, compact && styles['list--compact'])}
      aria-label={t.projects.technologies}
    >
      {technologies.map(({ id, name, image }) => (
        <li key={id}>
          {image && (
            <img
              src={imageUrl(image, 64)}
              alt={compact ? name : ''}
              loading="lazy"
              decoding="async"
            />
          )}
          {(!compact || !image) && <span>{name}</span>}
        </li>
      ))}
    </ul>
  )
}
