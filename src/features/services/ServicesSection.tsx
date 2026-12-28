import { createElement } from 'react'
import { serviceOfferService } from '@/api'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { getIcon } from '@/config/icons'
import { queryKeys } from '@/config/queryClient'
import { snapshot } from '@/data'
import { SectionsEnum } from '@/enum/sections'
import { useFindAll } from '@/hooks/core/useFindAll'
import { useLanguage } from '@/hooks/useLanguage'
import styles from './ServicesSection.module.css'

export default function ServicesSection() {
  const { language, t } = useLanguage()
  const { data: services } = useFindAll({
    service: serviceOfferService,
    queryKey: queryKeys.services,
    fallback: snapshot.services,
  })
  const oldestFirst = [...services].sort((a, b) =>
    a.createdAt.localeCompare(b.createdAt)
  )

  return (
    <Section
      id={SectionsEnum.SERVICES}
      title={t.services.title}
      lead={t.services.lead}
    >
      <div className={styles.list}>
        {oldestFirst.map(({ id, name, description, icon }) => (
          <Reveal key={id} from="translateX(-20px)">
            <article className={styles.item}>
              <span className={styles['icon-box']}>
                {createElement(getIcon(icon), { 'aria-hidden': true })}
              </span>
              <div>
                <h3>{name[language]}</h3>
                {description && <p>{description[language]}</p>}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
