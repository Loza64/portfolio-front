import { createElement, useState } from 'react'
import { categoryService, professionalSkillService } from '@/api'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { getIcon } from '@/config/icons'
import { queryKeys } from '@/config/queryClient'
import { snapshot } from '@/data'
import { SectionsEnum } from '@/enum/sections'
import { useFindAll } from '@/hooks/core/useFindAll'
import { useLanguage } from '@/hooks/useLanguage'
import { cn } from '@/lib/utils'
import { AllSkills } from './AllSkills'
import { CategorySkills } from './CategorySkills'
import { SkillTag } from './SkillTag'
import styles from './SkillsSection.module.css'

const ALL = 'all'

export default function SkillsSection() {
  const { language, t } = useLanguage()
  const [selected, setSelected] = useState<string>()
  const { data: categories, isPlaceholder } = useFindAll({
    service: categoryService,
    queryKey: queryKeys.categories,
    fallback: snapshot.categories,
  })
  const { data: professional } = useFindAll({
    service: professionalSkillService,
    queryKey: queryKeys.professionalSkills,
    fallback: snapshot.professional,
  })

  const options = [
    ...categories.map(({ id, icon, name }) => ({
      id,
      icon,
      label: name[language],
    })),
    { id: ALL, icon: 'layout-dashboard', label: t.skills.all },
  ]
  const active = (options.find(({ id }) => id === selected) ?? options[0]).id

  return (
    <Section
      id={SectionsEnum.SKILLS}
      title={t.skills.title}
      lead={t.skills.lead}
    >
      <div>
        <div className={styles['group-head']}>
          <h3>{t.skills.technical}</h3>
          <div
            className={styles.options}
            role="group"
            aria-label={t.skills.filter}
          >
            {options.map(({ id, icon, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => setSelected(id)}
                className={cn(id === active && styles.active)}
                aria-pressed={id === active}
              >
                {createElement(getIcon(icon), { 'aria-hidden': true })}
                {label}
              </button>
            ))}
          </div>
        </div>
        {active === ALL ? (
          <AllSkills />
        ) : (
          <CategorySkills categoryId={active} ready={!isPlaceholder} />
        )}
      </div>

      <div className={styles.professional}>
        <div className={styles['group-head']}>
          <h3>{t.skills.professional}</h3>
        </div>
        <div className={styles.tags}>
          {professional.map((skill) => (
            <Reveal key={skill.id} from="translateY(50px)">
              <SkillTag skill={skill} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
