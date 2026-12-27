import {
  createElement,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { BriefcaseBusiness, ChevronDown } from 'lucide-react'
import { Period } from '@/components/ui/Period'
import { getIcon } from '@/config/icons'
import { useLanguage } from '@/hooks/useLanguage'
import type About from '@/models/entities/About'
import { cn } from '@/lib/utils'
import styles from './ExperienceSection.module.css'

export function ExperienceEntry({ item }: { item: About }) {
  const { language, t } = useLanguage()
  const descriptionId = useId()
  const descriptionRef = useRef<HTMLDivElement>(null)
  const entryRef = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [collapsible, setCollapsible] = useState(false)
  const [fullHeight, setFullHeight] = useState<number>()

  useEffect(() => {
    const element = descriptionRef.current
    if (!element || typeof ResizeObserver === 'undefined') {
      return
    }
    const observer = new ResizeObserver(() => {
      setFullHeight(element.scrollHeight)
      if (!open) {
        setCollapsible(element.scrollHeight - element.clientHeight > 1)
      }
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [open])

  const toggle = () => {
    const entry = entryRef.current
    if (open && entry && entry.getBoundingClientRect().top < 0) {
      entry.scrollIntoView({ block: 'start' })
    }
    setOpen(!open)
  }

  return (
    <article
      ref={entryRef}
      className={cn(styles.entry, open && styles['is-open'])}
    >
      <Period
        from={item.from}
        to={item.to}
        className={styles.entry__date}
        toClassName={styles.entry__to}
      />

      <span className={styles.icon} aria-hidden="true">
        {createElement(getIcon(item.icon, BriefcaseBusiness))}
      </span>

      <div className={styles.content}>
        <h3>{item.title[language]}</h3>

        <div
          ref={descriptionRef}
          id={descriptionId}
          className={cn(
            styles.desc,
            open && styles['is-open'],
            collapsible && styles['is-collapsible']
          )}
          style={
            { '--full-h': fullHeight && `${fullHeight}px` } as CSSProperties
          }
        >
          <p>{item.description[language]}</p>
        </div>

        {collapsible && (
          <button
            type="button"
            className={styles['toggle-btn']}
            onClick={toggle}
            aria-expanded={open}
            aria-controls={descriptionId}
          >
            <span>{open ? t.about.less : t.about.more}</span>
            <ChevronDown aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  )
}
