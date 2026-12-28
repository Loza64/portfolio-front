import { useEffect, useRef } from 'react'
import { BriefcaseBusiness, X } from 'lucide-react'
import { ImageWithBlurHash } from '@/components/ui/ImageWithBlurHash'
import { Period } from '@/components/ui/Period'
import { WindowDots } from '@/components/ui/WindowDots'
import { useLanguage } from '@/hooks/useLanguage'
import type Project from '@/models/entities/Project'
import { imageUrl } from '@/lib/cloudinary'
import { ProjectLinks } from './ProjectLinks'
import { ProjectTechnologies } from './ProjectTechnologies'
import { toFileName } from './toFileName'
import styles from './ProjectDialog.module.css'

interface ProjectDialogProps {
  project: Project
  onClose: () => void
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const { language, t } = useLanguage()
  const ref = useRef<HTMLDialogElement>(null)
  const { title, description, image, links, from, to, experience } = project

  useEffect(() => {
    if (!ref.current?.open) {
      ref.current?.showModal()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close()
        }
      }}
    >
      <div className={styles.window}>
        <div className={styles.titlebar}>
          <WindowDots />
          <span className={styles.filename}>{toFileName(title)}</span>
          <button
            type="button"
            className={styles.close}
            onClick={() => ref.current?.close()}
            aria-label={t.projects.close}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className={styles.content}>
          {image && (
            <div
              className={styles.media}
              style={{
                aspectRatio: `${image.width || 16} / ${image.height || 9}`,
              }}
            >
              <ImageWithBlurHash
                src={imageUrl(image, 1600)}
                blurHash={image.blurhash}
                alt={t.projects.screenshotOf(title)}
              />
            </div>
          )}

          <div className={styles.body}>
            <h3 id="project-dialog-title" className={styles.title}>
              {title}
            </h3>
            <div className={styles.facts}>
              {from && <Period from={from} to={to} />}
              {experience && (
                <span className={styles.experience}>
                  <BriefcaseBusiness size={14} aria-hidden="true" />
                  {experience.title[language]}
                </span>
              )}
            </div>
            <p className={styles.desc}>{description[language]}</p>
            <ProjectTechnologies technologies={project.technologies} />
            {(links.github || links.app) && (
              <div className={styles.actions}>
                <ProjectLinks project={project} />
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}
