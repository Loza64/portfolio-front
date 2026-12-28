import { BriefcaseBusiness, Maximize2, ReceiptText } from 'lucide-react'
import { ImageWithBlurHash } from '@/components/ui/ImageWithBlurHash'
import { Period } from '@/components/ui/Period'
import { WindowDots } from '@/components/ui/WindowDots'
import { useLanguage } from '@/hooks/useLanguage'
import type Project from '@/models/entities/Project'
import { imageUrl } from '@/lib/cloudinary'
import { cn } from '@/lib/utils'
import { ProjectLinks } from './ProjectLinks'
import { ProjectTechnologies } from './ProjectTechnologies'
import { toFileName } from './toFileName'
import styles from './ProjectCard.module.css'

interface ProjectCardProps {
  project: Project
  onOpen: () => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { language, t } = useLanguage()
  const { title, description, image, from, to, experience, technologies } =
    project

  return (
    <article className={styles.card}>
      <div className={styles.card__titlebar}>
        <WindowDots />
        <span className={styles.card__filename}>{toFileName(title)}</span>
      </div>

      <div className={styles.card__media}>
        {image ? (
          <ImageWithBlurHash
            src={imageUrl(image, 800)}
            blurHash={image.blurhash}
            alt={t.projects.screenshotOf(title)}
            className={styles.card__image}
          />
        ) : (
          <ReceiptText
            className={styles.card__placeholder}
            aria-hidden="true"
          />
        )}
      </div>

      <div className={styles.card__body}>
        <h3 className={styles.card__title}>{title}</h3>
        {from && <Period from={from} to={to} />}
        {experience && (
          <p className={styles.card__experience}>
            <BriefcaseBusiness size={14} aria-hidden="true" />
            <span>{experience.title[language]}</span>
          </p>
        )}
        <p className={styles.card__desc}>{description[language]}</p>
        <ProjectTechnologies technologies={technologies} compact />

        <div className={styles.card__actions}>
          <button
            type="button"
            className={cn(styles.card__cmd, styles.card__open)}
            onClick={onOpen}
            aria-label={t.projects.detailOf(title)}
            aria-haspopup="dialog"
          >
            <Maximize2 size={14} aria-hidden="true" />
            <span>{t.projects.detail}</span>
          </button>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}
