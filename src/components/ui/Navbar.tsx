import { useRef } from 'react'
import { Link } from 'react-router'
import { navigation, sectionPath } from '@/config/navigation'
import { useLanguage } from '@/hooks/useLanguage'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { scrollToSection } from '@/lib/scroll'
import { cn } from '@/lib/utils'
import { LanguageToggle } from './LanguageToggle'
import { ThemeToggle } from './ThemeToggle'
import styles from './Navbar.module.css'

const sectionIds = navigation.map(({ id }) => id)

export function Navbar() {
  const { t } = useLanguage()
  const progressRef = useRef<HTMLDivElement>(null)
  const active = useScrollSpy(sectionIds, progressRef)

  return (
    <>
      <div ref={progressRef} className={styles.progress} aria-hidden="true" />

      <div className={styles['navbar-container']}>
        <nav className={styles.nav} aria-label={t.nav.label}>
          {navigation.map(({ id, icon: Icon }) => (
            <Link
              key={id}
              to={sectionPath(id)}
              onClick={() => scrollToSection(id)}
              className={cn(styles.link, active === id && styles.active)}
              aria-current={active === id ? 'location' : undefined}
            >
              <Icon aria-hidden="true" />
              <span>{t.nav[id]}</span>
            </Link>
          ))}
          <LanguageToggle
            className={cn(styles.toggle, styles['toggle--text'])}
          />
          <ThemeToggle className={styles.toggle} />
        </nav>
      </div>
    </>
  )
}
