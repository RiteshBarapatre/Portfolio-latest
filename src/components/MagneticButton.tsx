import { useRef, type AnchorHTMLAttributes, type ReactNode } from 'react'

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> { children: ReactNode }

export default function MagneticButton({ children, className = '', ...props }: Props) {
  const ref = useRef<HTMLAnchorElement>(null)
  const move = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current || window.matchMedia('(pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * 0.16
    const y = (event.clientY - rect.top - rect.height / 2) * 0.16
    ref.current.style.transform = `translate(${x}px, ${y}px)`
  }
  const reset = () => { if (ref.current) ref.current.style.transform = 'translate(0, 0)' }
  return <a ref={ref} className={`magnetic ${className}`} onMouseMove={move} onMouseLeave={reset} {...props}>{children}</a>
}
