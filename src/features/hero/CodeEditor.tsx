import type { CSSProperties } from 'react'
import { GitBranch } from 'lucide-react'
import { WindowDots } from '@/components/ui/WindowDots'
import { useLanguage } from '@/hooks/useLanguage'
import { cn } from '@/lib/utils'
import styles from './Hero.module.css'

type Token = string | [text: string, style: 'k' | 't' | 'p' | 's' | 'b' | 'o']

const list = (name: string, values: string[]): Token[] => [
  '  ',
  [name, 'p'],
  ': [',
  ...values.flatMap((value, index): Token[] => [
    ...(index > 0 ? [', '] : []),
    [`"${value}"`, 's'],
  ]),
  '],',
]

const code: Token[][] = [
  [
    ['const', 'k'],
    ' dev',
    [':', 'o'],
    ' ',
    ['Developer', 't'],
    ' ',
    ['=', 'o'],
    ' {',
  ],
  ['  ', ['name', 'p'], ': ', ['"Roberto Loza"', 's'], ','],
  ['  ', ['role', 'p'], ': ', ['"Full Stack"', 's'], ','],
  list('backend', ['Java', 'NodeJS', 'Python']),
  list('frontend', ['Angular', 'React']),
  list('api', ['REST', 'JWT', 'RBAC']),
  ['  ', ['available', 'p'], ': ', ['true', 'b'], ','],
  ['};'],
]

const textOf = (token: Token) => (typeof token === 'string' ? token : token[0])

const START_SECONDS = 0.5
const SECONDS_PER_CHARACTER = 0.022

const lines = code.map((tokens, index) => {
  const previous = code.slice(0, index).flat().map(textOf).join('').length
  return {
    tokens,
    length: tokens.map(textOf).join('').length,
    delay: START_SECONDS + previous * SECONDS_PER_CHARACTER,
  }
})
const total = code.flat().map(textOf).join('').length

const timing = (length: number, delay: number) =>
  ({ '--n': length, '--d': `${delay.toFixed(2)}s` }) as CSSProperties

export function CodeEditor() {
  const { t } = useLanguage()

  return (
    <div className={styles.editor} role="img" aria-label={t.hero.code}>
      <div className={styles.editor__bar} aria-hidden="true">
        <WindowDots />
        <span className={styles.tab}>developer.ts</span>
      </div>

      <div className={styles.editor__code} aria-hidden="true">
        {lines.map(({ tokens, length, delay }, index) => (
          <div
            key={index}
            className={styles.line}
            style={timing(length, delay)}
          >
            {tokens.map((token, position) =>
              typeof token === 'string' ? (
                token
              ) : (
                <span key={position} className={styles[token[1]]}>
                  {token[0]}
                </span>
              )
            )}
          </div>
        ))}
        <div
          className={cn(styles.line, styles['line--caret'])}
          style={timing(1, START_SECONDS + total * SECONDS_PER_CHARACTER)}
        >
          <span className={styles.caret} />
        </div>
      </div>

      <div className={styles.editor__status} aria-hidden="true">
        <span>
          <GitBranch size={12} /> main
        </span>
        <span>TypeScript</span>
      </div>
    </div>
  )
}
