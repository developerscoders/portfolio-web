import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type TouchEvent, type ReactNode } from 'react'

type Props = { children: ReactNode; className?: string }

/**
 * Adapted from 21st.dev's Optimized Tilt Card by sh20raj.
 * Original component: https://21st.dev/@sh20raj/components/optimized-tilt-card
 * Keeps the pointer-driven perspective and touch interaction, using this
 * portfolio's own CSS instead of requiring Tailwind.
 */
export default function OptimizedTiltCard({ children, className = '' }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const hideRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [touchActive, setTouchActive] = useState(false)

  useEffect(() => () => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    if (hideRef.current !== null) clearTimeout(hideRef.current)
  }, [])

  const apply = useCallback((x: number, y: number, scale: number) => {
    const node = cardRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const px = Math.max(0, Math.min(100, ((x - rect.left) / rect.width) * 100))
    const py = Math.max(0, Math.min(100, ((y - rect.top) / rect.height) * 100))
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      node.style.setProperty('--tilt-x', `${((py - 50) / 50) * -8}deg`)
      node.style.setProperty('--tilt-y', `${((px - 50) / 50) * 8}deg`)
      node.style.setProperty('--tilt-scale', String(scale))
      node.style.setProperty('--tilt-pointer-x', `${px}%`)
      node.style.setProperty('--tilt-pointer-y', `${py}%`)
    })
  }, [])

  const reset = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      const node = cardRef.current
      if (!node) return
      node.style.setProperty('--tilt-x', '0deg')
      node.style.setProperty('--tilt-y', '0deg')
      node.style.setProperty('--tilt-scale', '1')
    })
  }, [])

  const onMouseMove = (event: MouseEvent<HTMLDivElement>) => apply(event.clientX, event.clientY, 1.025)
  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const point = event.touches[0]
    if (!point) return
    if (hideRef.current) clearTimeout(hideRef.current)
    apply(point.clientX, point.clientY, 1.025)
    setTouchActive(true)
  }
  const onTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    const point = event.touches[0]
    if (point) apply(point.clientX, point.clientY, 1.025)
  }
  const onTouchEnd = () => {
    reset()
    hideRef.current = setTimeout(() => setTouchActive(false), 380)
  }

  const style = {
    '--tilt-x': '0deg',
    '--tilt-y': '0deg',
    '--tilt-scale': '1',
    '--tilt-pointer-x': '50%',
    '--tilt-pointer-y': '50%',
  } as CSSProperties

  return <div ref={cardRef} className={`optimized-tilt-card ${className}`} style={style}
    onMouseMove={onMouseMove} onMouseLeave={reset}
    onTouchStart={onTouchStart} onTouchMove={onTouchMove}
    onTouchEnd={onTouchEnd} onTouchCancel={onTouchEnd}>
    {children}
    <span className={`optimized-tilt-sheen ${touchActive ? 'is-active' : ''}`} aria-hidden="true" />
  </div>
}
