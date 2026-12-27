import type { SectionId } from '@/enum/sections'

export function scrollToSection(
  id: SectionId,
  behavior: ScrollBehavior = 'smooth'
) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: reduceMotion ? 'instant' : behavior })
}
