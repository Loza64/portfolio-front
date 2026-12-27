import { technicalSkillService } from '@/api'
import { queryKeys } from '@/config/queryClient'
import { snapshot } from '@/data'
import { useFindAll } from '@/hooks/core/useFindAll'
import { useLanguage } from '@/hooks/useLanguage'
import { SkillGrid } from './SkillGrid'
import styles from './SkillsSection.module.css'

interface CategorySkillsProps {
  categoryId: string
  ready: boolean
}

export function CategorySkills({ categoryId, ready }: CategorySkillsProps) {
  const { t } = useLanguage()
  const { data: skills } = useFindAll({
    service: technicalSkillService,
    queryKey: queryKeys.technicalSkills,
    queryParams: { category: categoryId },
    enabled: ready,
    fallback: snapshot.technical.filter(
      ({ category }) => category?.id === categoryId
    ),
  })

  return skills.length > 0 ? (
    <SkillGrid skills={skills} />
  ) : (
    <p className={styles.empty}>{t.skills.empty}</p>
  )
}
