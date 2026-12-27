import axios, { type AxiosInstance } from 'axios'

const DEFAULT_TIMEOUT_MS = 30_000

export interface AxiosInstanceParams {
  origin: string
  initPath: string
}

export const AxiosConfig = ({
  origin,
  initPath,
}: AxiosInstanceParams): AxiosInstance =>
  axios.create({
    baseURL: `${origin}/${initPath}`,
    timeout: DEFAULT_TIMEOUT_MS,
  })
