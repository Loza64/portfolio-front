import { useLanguage } from '@/hooks/useLanguage'
import { formatMonth } from '@/lib/date'
import { cn } from '@/lib/utils'
import styles from './Period.module.css'

interface PeriodProps {
  from: string
  to: string | null
  className?: string
  toClassName?: string
}

export function Period({ from, to, className, toClassName }: PeriodProps) {
  const { language, t } = useLanguage()

  const singleMonth = to?.slice(0, 7) === from.slice(0, 7)

  return (
    <div className={cn(styles.period, className)}>
      <time dateTime={from}>{formatMonth(from, language)}</time>{' '}
      {!singleMonth && (
        <span className={toClassName}>
          <span aria-hidden="true">– </span>
          {to ? (
            <time dateTime={to}>{formatMonth(to, language)}</time>
          ) : (
            <strong>{t.about.present}</strong>
          )}
        </span>
      )}
    </div>
  )
}
