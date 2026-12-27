import { BriefcaseBusiness, ExternalLink, ReceiptText } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { ImageWithBlurHash } from '@/components/ui/ImageWithBlurHash'
import { Period } from '@/components/ui/Period'
import { WindowDots } from '@/components/ui/WindowDots'
import { useLanguage } from '@/hooks/useLanguage'
import type Project from '@/models/entities/Project'
import { imageUrl } from '@/lib/cloudinary'
import { cn } from '@/lib/utils'
import styles from './ProjectCard.module.css'

const toFileName = (title: string) =>
  `${title
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')}.tsx`

export function ProjectCard({ project }: { project: Project }) {
  const { language, t } = useLanguage()
  const { title, description, image, links, from, to, experience } = project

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

        {(links.github || links.app) && (
          <div className={styles.card__actions}>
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
          </div>
        )}
      </div>
    </article>
  )
}
