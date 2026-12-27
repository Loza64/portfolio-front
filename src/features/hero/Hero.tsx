import type { PointerEvent } from 'react'
import { FileText } from 'lucide-react'
import { Link } from 'react-router'
import { profile, socialLinks } from '@/config/profile'
import { sectionPath } from '@/config/navigation'
import { SectionsEnum } from '@/enum/sections'
import { useLanguage } from '@/hooks/useLanguage'
import { scrollToSection } from '@/lib/scroll'
import { cn } from '@/lib/utils'
import { CodeEditor } from './CodeEditor'
import styles from './Hero.module.css'

function followPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') {
    return
  }
  const element = event.currentTarget
  const { left, top } = element.getBoundingClientRect()
  element.style.setProperty('--mx', `${event.clientX - left}px`)
  element.style.setProperty('--my', `${event.clientY - top}px`)
}

export default function Hero() {
  const { t } = useLanguage()

  return (
    <header
      id={SectionsEnum.HOME}
      className={styles.hero}
      onPointerMove={followPointer}
    >
      <div className={styles.hero__grid} aria-hidden="true" />

      <div className={cn('container', styles.hero__inner)}>
        <div className={styles.hero__copy}>
          <div className={styles.who}>
            <img
              className={styles.who__photo}
              src={profile.photoUrl}
              alt={profile.name}
              width={52}
              height={52}
            />
            <div className={styles.who__text}>
              <strong>{profile.name}</strong>
              <span>{t.hero.role}</span>
            </div>
            <span className={styles.status}>
              <i className={styles.status__dot} aria-hidden="true" />
              {t.hero.available}
            </span>
          </div>

          <h1 className={styles.title}>
            <span>{t.hero.title}</span>
            <span className={styles.muted}>{t.hero.titleMuted}</span>
          </h1>

          <p className={styles.lead}>{t.hero.lead}</p>

          <div className={styles.actions}>
            <Link
              className={cn(styles.btn, styles['btn--primary'])}
              to={sectionPath(SectionsEnum.CONTACT)}
              onClick={() => scrollToSection(SectionsEnum.CONTACT)}
            >
              {t.hero.contact}
            </Link>
            <Link
              className={styles.btn}
              to={sectionPath(SectionsEnum.PROJECTS)}
              onClick={() => scrollToSection(SectionsEnum.PROJECTS)}
            >
              {t.hero.projects}
            </Link>

            <span className={styles.social}>
              {[...socialLinks].reverse().map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </span>
          </div>

          <a
            className={styles.resume}
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText size={16} aria-hidden="true" />
            {t.hero.resume}
          </a>
        </div>

        <CodeEditor />
      </div>
    </header>
  )
}
