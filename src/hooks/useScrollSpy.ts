import { useEffect, useState, type RefObject } from 'react'
import type { SectionId } from '@/enum/sections'

const REFERENCE_LINE = 0.4

export function useScrollSpy(
  sections: readonly SectionId[],
  progressRef: RefObject<HTMLElement | null>
): SectionId {
  const [active, setActive] = useState<SectionId>(sections[0])

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const { scrollHeight, clientHeight, scrollTop } = document.documentElement
      const max = scrollHeight - clientHeight
      const ratio = max > 0 ? Math.min(scrollTop / max, 1) : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`
      }

      const line = clientHeight * REFERENCE_LINE
      const reached = sections.filter((id) => {
        const element = document.getElementById(id)
        return element && element.getBoundingClientRect().top <= line
      })
      const atBottom = max > 0 && scrollTop >= max - 2
      const current = atBottom ? sections.at(-1) : reached.at(-1)
      setActive(current ?? sections[0])
    }

    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [sections, progressRef])

  return active
}
