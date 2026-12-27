import type Upload from '@/models/entities/Upload'

const MARKER = '/image/upload/'

export function imageUrl(image: Upload, width: number): string {
  const url = image.secureUrl || image.url.replace(/^http:/, 'https:')
  if (!url.includes(MARKER) || url.endsWith('.svg')) {
    return url
  }
  return url.replace(MARKER, `${MARKER}c_limit,w_${width},f_auto,q_auto/`)
}
