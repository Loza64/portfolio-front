import { useEffect, useRef } from 'react'
import { technicalSkillService } from '@/api'
import { queryKeys } from '@/config/queryClient'
import { snapshot } from '@/data'
import { useInfiniteFindAll } from '@/hooks/core/useInfiniteFindAll'
import { useLanguage } from '@/hooks/useLanguage'
import { SkillGrid } from './SkillGrid'
import styles from './SkillsSection.module.css'

const QUERY_PARAMS = { pageSize: 12 }

export function AllSkills() {
  const { t } = useLanguage()
  const boxRef = useRef<HTMLDivElement>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const {
    data,
    isError,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  } = useInfiniteFindAll({
    service: technicalSkillService,
    queryKey: queryKeys.technicalSkills,
    queryParams: QUERY_PARAMS,
  })

  const skills =
    data?.pages.flatMap((page) => page.data) ??
    (isError ? snapshot.technical : [])
  const canLoadMore = hasNextPage && !isFetchingNextPage
  const loading = isFetchingNextPage || (!data && !isError)

  useEffect(() => {
    if (!endRef.current || !canLoadMore || isFetchNextPageError) {
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void fetchNextPage()
        }
      },
      { root: boxRef.current, rootMargin: '0px 0px 80px 0px' }
    )
    observer.observe(endRef.current)
    return () => observer.disconnect()
  }, [canLoadMore, isFetchNextPageError, fetchNextPage])

  return (
    <div
      ref={boxRef}
      className={styles.scroll}
      role="region"
      aria-label={t.skills.allLabel}
      aria-busy={loading}
      tabIndex={0}
    >
      <SkillGrid skills={skills} />
      <div ref={endRef} className={styles.end}>
        {loading && <span role="status">{t.skills.loading}</span>}
        {isFetchNextPageError && !isFetchingNextPage && (
          <button type="button" onClick={() => void fetchNextPage()}>
            {t.skills.retry}
          </button>
        )}
      </div>
    </div>
  )
}
