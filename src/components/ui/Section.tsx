import type { ReactNode } from 'react'
import type { SectionId } from '@/enum/sections'

interface SectionProps {
  id: SectionId
  title: string
  lead: string
  children: ReactNode
}

export function Section({ id, title, lead, children }: SectionProps) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="section-head">
          <h2 id={`${id}-title`} className="section-title">
            {title}
          </h2>
          <p className="section-lead">{`// ${lead}`}</p>
        </div>
        {children}
      </div>
    </section>
  )
}
