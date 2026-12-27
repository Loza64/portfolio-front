import { Reveal } from '@/components/ui/Reveal'
import type TechnicalSkill from '@/models/entities/TechnicalSkill'
import { SkillCard } from './SkillCard'
import styles from './SkillsSection.module.css'

export function SkillGrid({ skills }: { skills: TechnicalSkill[] }) {
  return (
    <div className={styles.list}>
      {skills.map((skill) => (
        <Reveal key={skill.id} from="translateY(16px)">
          <SkillCard skill={skill} />
        </Reveal>
      ))}
    </div>
  )
}
