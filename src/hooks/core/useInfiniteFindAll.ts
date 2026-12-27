import {
  useInfiniteQuery,
  type InfiniteData,
  type UseInfiniteQueryOptions,
} from '@tanstack/react-query'
import type { AbstractService } from '@/sdk/model/core/AbstractService'
import type BaseEntity from '@/sdk/model/entities/BaseEntity'
import type PaginationResponse from '@/sdk/model/response/PaginationResponse'

type QueryData<Entity> = PaginationResponse<Entity>
type PageParam = { page: number }

interface UseInfiniteFindAllOptions<Entity extends BaseEntity> extends Omit<
  UseInfiniteQueryOptions<
    QueryData<Entity>,
    Error,
    InfiniteData<QueryData<Entity>, PageParam>,
    readonly unknown[],
    PageParam
  >,
  'queryKey' | 'queryFn' | 'getNextPageParam' | 'initialPageParam'
> {
  service: AbstractService<Entity>
  queryKey: string[]
  queryParams?: Record<string, unknown>
}

export function useInfiniteFindAll<Entity extends BaseEntity>({
  service,
  queryKey,
  queryParams = {},
  ...options
}: UseInfiniteFindAllOptions<Entity>) {
  return useInfiniteQuery({
    queryKey: [...queryKey, 'infinite', JSON.stringify(queryParams)],
    queryFn: ({ pageParam }) =>
      service.findAll({ config: { params: { ...queryParams, ...pageParam } } }),
    initialPageParam: { page: 1 },
    getNextPageParam: ({ pagination: { nextCursor } }) =>
      nextCursor ? { page: Number(nextCursor) } : undefined,
    ...options,
  })
}
