import { Code } from 'lucide-react'
import type TechnicalSkill from '@/models/entities/TechnicalSkill'
import { imageUrl } from '@/lib/cloudinary'
import styles from './SkillCard.module.css'

export function SkillCard({ skill }: { skill: TechnicalSkill }) {
  return (
    <article className={styles.skill}>
      <div className={styles.skill__icon}>
        {skill.image ? (
          <img
            src={imageUrl(skill.image, 96)}
            alt=""
            width={32}
            height={32}
            loading="lazy"
          />
        ) : (
          <Code aria-hidden="true" />
        )}
      </div>
      <span className={styles.skill__name}>{skill.name}</span>
    </article>
  )
}
