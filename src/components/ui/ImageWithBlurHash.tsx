import { useEffect, useRef, useState } from 'react'
import { decode } from 'blurhash'
import { cn } from '@/lib/utils'

export interface ImageWithBlurHashProps {
  src?: string
  blurHash?: string | null
  alt: string
  className?: string
}

const DECODE_SIZE = 32

export function ImageWithBlurHash({
  src,
  blurHash,
  alt,
  className,
}: ImageWithBlurHashProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [loadedSrc, setLoadedSrc] = useState<string>()
  const loaded = !!src && loadedSrc === src

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!blurHash || !ctx) {
      return
    }

    try {
      const imageData = ctx.createImageData(DECODE_SIZE, DECODE_SIZE)
      imageData.data.set(decode(blurHash, DECODE_SIZE, DECODE_SIZE))
      ctx.putImageData(imageData, 0, 0)
    } catch (ex) {
      console.error(ex)
    }
  }, [blurHash])

  return (
    <div className={cn('relative h-full w-full overflow-hidden', className)}>
      {blurHash && (
        <canvas
          ref={canvasRef}
          width={DECODE_SIZE}
          height={DECODE_SIZE}
          aria-hidden="true"
          className={cn(
            'absolute inset-0 h-full w-full scale-110 object-cover blur-lg transition-opacity duration-300',
            loaded ? 'opacity-0' : 'opacity-100'
          )}
        />
      )}

      {src && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoadedSrc(src)}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-300',
            loaded ? 'opacity-100' : 'opacity-0'
          )}
        />
      )}
    </div>
  )
}
