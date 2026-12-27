import { createElement } from 'react'
import { getIcon } from '@/config/icons'
import { useLanguage } from '@/hooks/useLanguage'
import type ProfessionalSkill from '@/models/entities/ProfessionalSkill'
import styles from './SkillTag.module.css'

export function SkillTag({ skill }: { skill: ProfessionalSkill }) {
  const { language } = useLanguage()

  return (
    <span className={styles['tag-chip']}>
      <span className={styles['icon-wrap']}>
        {createElement(getIcon(skill.icon), { 'aria-hidden': true })}
      </span>
      <span className={styles.name}>{skill.name[language]}</span>
    </span>
  )
}
