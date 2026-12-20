import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let rx = 0, ry = 0, x = 0, y = 0
    const move = (event: MouseEvent) => { x = event.clientX; y = event.clientY; if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)` }
    let frame = 0
    const loop = () => {
      rx += (x - rx) * 0.14
      ry += (y - ry) * 0.14
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      frame = requestAnimationFrame(loop)
    }
    const enter = (event: Event) => { const target = event.target as HTMLElement; if (target.closest('a, button, [data-cursor="project"]')) ring.current?.classList.add('active') }
    const leave = (event: Event) => { const target = event.target as HTMLElement; if (target.closest('a, button, [data-cursor="project"]')) ring.current?.classList.remove('active') }
    window.addEventListener('mousemove', move); document.addEventListener('mouseover', enter); document.addEventListener('mouseout', leave)
    frame = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('mousemove', move); document.removeEventListener('mouseover', enter); document.removeEventListener('mouseout', leave) }
  }, [])
  return <><div ref={dot} className="cursor-dot" /><div ref={ring} className="cursor-ring" /></>
}
