import { useEffect, useRef } from 'react'

interface Flake {
  x: number
  y: number
  r: number
  speedY: number
  drift: number
  swaySpeed: number
  swayOffset: number
  vx: number
  vy: number
  alpha: number
  color: string
  depth: number
}

const PALETTE = [
  '239, 239, 233', // soft ivory (--text)
  '184, 198, 159', // bright sage (--sage-bright)
  '163, 177, 138', // sage (--sage)
  '207, 195, 163', // warm beige (--beige)
]

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0

    // Cursor tracking + smoothed velocity wind
    const pointer = { x: -9999, y: -9999, lastX: -9999, lastY: -9999, active: false }
    let windX = 0
    let targetWindX = 0
    let mouseIdleTimer = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const createFlake = (randomY = true): Flake => {
      const depth = Math.random() * 0.75 + 0.25 // 0.25 (far) -> 1 (near)
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)]
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12,
        r: depth * 2.1 + 0.55,
        speedY: depth * 0.62 + 0.22,
        drift: (Math.random() - 0.5) * 0.22,
        swaySpeed: Math.random() * 0.012 + 0.005,
        swayOffset: Math.random() * Math.PI * 2,
        vx: 0,
        vy: 0,
        alpha: depth * 0.34 + 0.1,
        color,
        depth,
      }
    }

    resize()

    // Minimal, balanced particle count scaled to viewport area
    const targetCount = Math.min(96, Math.max(46, Math.floor((width * height) / 18500)))
    const flakes: Flake[] = Array.from({ length: targetCount }, () => createFlake(true))

    const onPointerMove = (event: MouseEvent) => {
      if (pointer.active) {
        const dx = event.clientX - pointer.lastX
        // Smooth subtle global breeze driven by horizontal cursor motion
        targetWindX = Math.max(-1.6, Math.min(1.6, dx * 0.055))
      }
      pointer.lastX = event.clientX
      pointer.lastY = event.clientY
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true

      window.clearTimeout(mouseIdleTimer)
      mouseIdleTimer = window.setTimeout(() => {
        targetWindX = 0
      }, 180)
    }

    const onPointerLeave = () => {
      pointer.active = false
      pointer.x = -9999
      pointer.y = -9999
      targetWindX = 0
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('mousemove', onPointerMove, { passive: true })
    document.addEventListener('mouseleave', onPointerLeave)

    const repelRadius = 128
    const repelRadiusSq = repelRadius * repelRadius
    let tick = 0

    const render = () => {
      tick += 1
      windX += (targetWindX - windX) * 0.06
      targetWindX *= 0.96

      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i]

        // Gentle radial cursor deflection
        if (pointer.active) {
          const dx = f.x - pointer.x
          const dy = f.y - pointer.y
          const distSq = dx * dx + dy * dy
          if (distSq > 0.01 && distSq < repelRadiusSq) {
            const dist = Math.sqrt(distSq)
            const force = (1 - dist / repelRadius) * 0.28 * f.depth
            f.vx += (dx / dist) * force
            f.vy += (dy / dist) * force * 0.65
          }
        }

        // Dampen interaction velocity back to calm falling motion
        f.vx *= 0.94
        f.vy *= 0.94

        const sway = Math.sin(tick * f.swaySpeed + f.swayOffset) * 0.28 * f.depth
        f.x += f.drift + sway + windX * f.depth + f.vx
        f.y += f.speedY + f.vy

        // Seamless wrap-around on edges
        if (f.y > height + 14) {
          f.y = -10
          f.x = Math.random() * width
          f.vx = 0
          f.vy = 0
        }
        if (f.x > width + 14) f.x = -10
        if (f.x < -14) f.x = width + 10

        // Soft glowing minimal flake
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${f.color}, ${f.alpha.toFixed(3)})`
        ctx.fill()
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.clearTimeout(mouseIdleTimer)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onPointerMove)
      document.removeEventListener('mouseleave', onPointerLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />
}
