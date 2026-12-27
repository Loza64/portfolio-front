import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { cn } from '@/lib/utils'
import styles from './Reveal.module.css'

interface RevealProps {
  from: string
  className?: string
  children: ReactNode
}

export function Reveal({ from, className, children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === 'undefined'
  )

  useEffect(() => {
    if (visible || !ref.current) {
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
        }
      },
      { rootMargin: '0px 0px 80px 0px' }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div
      ref={ref}
      className={cn(styles.reveal, visible && styles.visible, className)}
      style={{ '--from': from } as CSSProperties}
    >
      {children}
    </div>
  )
}
