import type { AxiosInstance } from 'axios'
import { AxiosConfig } from './AxiosConfig'
import { sdkSettings } from './SdkSettings'
import type BaseEntity from '../model/entities/BaseEntity'
import type { AbstractService } from '../model/core/AbstractService'
import type { FindAllParams } from '../model/core/ParamsService'
import type PaginationResponse from '../model/response/PaginationResponse'

interface ServiceParams {
  endpoint: string
  origin?: string
  initPath?: string
}

export default class Service<
  Entity extends BaseEntity,
> implements AbstractService<Entity> {
  protected readonly axios: AxiosInstance
  protected readonly endpoint: string

  constructor({
    endpoint,
    origin = sdkSettings.apiService,
    initPath = 'api',
  }: ServiceParams) {
    this.endpoint = endpoint
    this.axios = AxiosConfig({ origin, initPath })
  }

  async findAll(params?: FindAllParams): Promise<PaginationResponse<Entity>> {
    const { data } = await this.axios.get<PaginationResponse<Entity>>(
      this.endpoint,
      params?.config
    )
    if (!Array.isArray(data?.data)) {
      throw new Error(`Respuesta inesperada de ${this.endpoint}`)
    }
    return data
  }

  async create(payload: Omit<Entity, keyof BaseEntity>): Promise<Entity> {
    const { data } = await this.axios.post<Entity>(this.endpoint, payload)
    return data
  }
}
