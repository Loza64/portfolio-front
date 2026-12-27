import { isAxiosError } from 'axios'
import type { Dictionary } from '@/i18n'

export default function requestErrorKey(
  error: unknown
): keyof Dictionary['requestErrors'] {
  if (!isAxiosError(error)) {
    return 'unknown'
  }
  if (!error.response) {
    return 'network'
  }
  return error.response.status === 429 ? 'tooMany' : 'unknown'
}
