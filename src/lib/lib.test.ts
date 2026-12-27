import { describe, expect, it } from 'vitest'
import { imageUrl } from './cloudinary'
import { formatMonth } from './date'

describe('formatMonth', () => {
  it('muestra el mes guardado en cualquier zona horaria', () => {
    expect(formatMonth('2026-05-01', 'es')).toBe('May 2026')
    expect(formatMonth('2026-01-01', 'es')).toBe('Ene 2026')
    expect(formatMonth('2026-01-01', 'en')).toBe('Jan 2026')
  })
})

describe('imageUrl', () => {
  const base = 'res.cloudinary.com/demo/image/upload'

  it('usa https y pide la imagen reducida', () => {
    expect(imageUrl({ url: `http://${base}/v1/a.png` }, 800)).toBe(
      `https://${base}/c_limit,w_800,f_auto,q_auto/v1/a.png`
    )
  })

  it('no transforma los SVG', () => {
    expect(imageUrl({ url: `https://${base}/v1/a.svg` }, 96)).toBe(
      `https://${base}/v1/a.svg`
    )
  })
})
