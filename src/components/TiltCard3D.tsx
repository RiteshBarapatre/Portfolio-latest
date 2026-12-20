import { useRef, type HTMLAttributes, type ReactNode } from 'react'

interface TiltCard3DProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  as?: 'div' | 'article'
  maxTilt?: number
  glare?: boolean
}

export default function TiltCard3D({
  children,
  as = 'div',
  className = '',
  maxTilt = 8,
  glare = true,
  onMouseMove,
  onMouseLeave,
  ...props
}: TiltCard3DProps) {
  const ref = useRef<HTMLElement>(null)

  const handleMove = (event: React.MouseEvent<HTMLElement>) => {
    onMouseMove?.(event)
    if (
      !ref.current ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }
    const rect = ref.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    const rotateY = (px - 0.5) * maxTilt * 2
    const rotateX = (0.5 - py) * maxTilt * 2

    ref.current.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`)
    ref.current.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`)
    ref.current.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
    ref.current.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
    ref.current.classList.add('is-tilting')
  }

  const handleLeave = (event: React.MouseEvent<HTMLElement>) => {
    onMouseLeave?.(event)
    if (!ref.current) return
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
    ref.current.classList.remove('is-tilting')
  }

  const classes = `tilt-card ${glare ? 'tilt-glare' : ''} ${className}`.trim()

  if (as === 'article') {
    return (
      <article
        ref={ref as React.RefObject<HTMLElement>}
        className={classes}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        {...props}
      >
        {children}
      </article>
    )
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={classes}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      {...props}
    >
      {children}
    </div>
  )
}
