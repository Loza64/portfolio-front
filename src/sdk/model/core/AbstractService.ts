import type BaseEntity from '../entities/BaseEntity'
import type PaginationResponse from '../response/PaginationResponse'
import type { FindAllParams } from './ParamsService'

export abstract class AbstractService<Entity extends BaseEntity> {
  abstract findAll(params?: FindAllParams): Promise<PaginationResponse<Entity>>
  abstract create(payload: Omit<Entity, keyof BaseEntity>): Promise<Entity>
}
