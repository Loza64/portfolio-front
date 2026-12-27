import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import type { AbstractService } from '@/sdk/model/core/AbstractService'
import type BaseEntity from '@/sdk/model/entities/BaseEntity'
import type PaginationResponse from '@/sdk/model/response/PaginationResponse'

interface UseFindAllOptions<Entity extends BaseEntity> {
  service: AbstractService<Entity>
  queryKey: string[]
  queryParams?: Record<string, unknown>
  enabled?: boolean
  fallback: Entity[]
}

const toPage = <Entity>(data: Entity[]): PaginationResponse<Entity> => ({
  data,
  pagination: {
    total: data.length,
    page: 1,
    pageSize: data.length,
    nextCursor: '',
    pageCount: 1,
  },
})

const ALL = { page: 1, pageSize: 200 }

export function useFindAll<Entity extends BaseEntity>({
  service,
  queryKey,
  queryParams,
  enabled = true,
  fallback,
}: UseFindAllOptions<Entity>): PaginationResponse<Entity> & {
  isPlaceholder: boolean
} {
  const params = { ...ALL, ...queryParams }
  const fallbackPage = useMemo(() => toPage(fallback), [fallback])
  const { data = fallbackPage, isPlaceholderData } = useQuery({
    queryKey: [...queryKey, JSON.stringify(params)],
    queryFn: () => service.findAll({ config: { params } }),
    enabled,
    placeholderData: (previous) => previous ?? fallbackPage,
  })
  return { ...data, isPlaceholder: isPlaceholderData }
}
