import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { aboutService } from '@/api'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { queryKeys } from '@/config/queryClient'
import { snapshot } from '@/data'
import { SectionsEnum } from '@/enum/sections'
import { useFindAll } from '@/hooks/core/useFindAll'
import { useLanguage } from '@/hooks/useLanguage'
import { scrollToSection } from '@/lib/scroll'
import { ExperienceEntry } from './ExperienceEntry'
import styles from './ExperienceSection.module.css'

const INITIAL_VISIBLE = 7

export default function ExperienceSection() {
  const { t } = useLanguage()
  const [showAll, setShowAll] = useState(false)
  const { data: items } = useFindAll({
    service: aboutService,
    queryKey: queryKeys.about,
    fallback: snapshot.about,
  })

  const visible = showAll ? items : items.slice(0, INITIAL_VISIBLE)
  const hiddenCount = items.length - INITIAL_VISIBLE

  const toggleList = () => {
    setShowAll(!showAll)
    if (showAll) {
      scrollToSection(SectionsEnum.ABOUT)
    }
  }

  return (
    <Section id={SectionsEnum.ABOUT} title={t.about.title} lead={t.about.lead}>
      <div className={styles.timeline}>
        {visible.map((item) => (
          <Reveal
            key={item.id}
            from="translateY(18px)"
            className={styles.entry__wrap}
          >
            <ExperienceEntry item={item} />
          </Reveal>
        ))}
      </div>

      {hiddenCount > 0 && (
        <div className={styles.more}>
          <button
            type="button"
            className={styles.more__btn}
            onClick={toggleList}
            aria-expanded={showAll}
          >
            <span>
              {showAll ? t.about.showLess : t.about.showAll(hiddenCount)}
            </span>
            {showAll ? (
              <ChevronUp aria-hidden="true" />
            ) : (
              <ChevronDown aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </Section>
  )
}
