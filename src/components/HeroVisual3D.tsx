import { useRef, useState } from 'react'
import { motion } from 'motion/react'

export default function HeroVisual3D() {
  const stageRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number>(0)
  const [flipped, setFlipped] = useState(false)

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (
      !stageRef.current ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5

    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      if (!stageRef.current) return
      stageRef.current.style.setProperty('--hero-rx', `${(y * -10).toFixed(2)}deg`)
      stageRef.current.style.setProperty('--hero-ry', `${(x * 12).toFixed(2)}deg`)
      stageRef.current.style.setProperty('--glare-x', `${((x + 0.5) * 100).toFixed(1)}%`)
      stageRef.current.style.setProperty('--glare-y', `${((y + 0.5) * 100).toFixed(1)}%`)
    })
  }

  const handleLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (!stageRef.current) return
    stageRef.current.style.setProperty('--hero-rx', '0deg')
    stageRef.current.style.setProperty('--hero-ry', '0deg')
  }

  return (
    /* Outer wrapper: owned exclusively by GSAP ScrollTrigger parallax */
    <div className="hero-visual">
      {/* Middle wrapper: owned exclusively by Framer Motion entrance */}
      <motion.div
        className="hero-visual-entrance"
        initial={{ opacity: 0, scale: 0.94, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.28, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <div className="hero-glow" aria-hidden="true" />

        {/* Inner stage: owned exclusively by pointer 3D tilt */}
        <div ref={stageRef} className="hero-stage-3d">
          {/* Dual 3D orbital rings with glowing satellite nodes */}
          <div className="orbit-3d orbit-one" aria-hidden="true">
            <span className="orbit-node" />
          </div>
          <div className="orbit-3d orbit-two" aria-hidden="true">
            <span className="orbit-node node-beige" />
          </div>

          {/* Rotating 3D wireframe cube (pure GPU, no backdrop-filter) */}
          <div className="cube-anchor" aria-hidden="true">
            <div className="cube-3d">
              <span className="face front" />
              <span className="face back" />
              <span className="face right" />
              <span className="face left" />
              <span className="face top" />
              <span className="face bottom" />
            </div>
          </div>

          {/* Floating shaded sphere */}
          <div className="shape shape-two" aria-hidden="true" />

          {/* Flippable 3D code window: hover on desktop, tap/click or focus+Enter on mobile/keyboard */}
          <div
            className={`code-window-depth ${flipped ? 'is-flipped' : ''}`}
            role="button"
            tabIndex={0}
            aria-label="Toggle developer profile details"
            aria-pressed={flipped}
            onClick={() => setFlipped((prev) => !prev)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                setFlipped((prev) => !prev)
              }
            }}
          >
            <div className="code-flip-inner">
              {/* Front Face */}
              <div className="code-window code-face code-front">
                <div className="code-sheen" aria-hidden="true" />
                <div className="window-bar">
                  <span />
                  <span />
                  <span />
                  <small className="flip-hint">hover to flip ↻</small>
                  <b>ritesh.dev</b>
                </div>
                <div className="code-line">
                  <i>01</i>
                  <span className="sage">const</span>&nbsp;developer = {'{'}
                </div>
                <div className="code-line">
                  <i>02</i>&nbsp;&nbsp;name:&nbsp;<span>&quot;Ritesh&quot;</span>,
                </div>
                <div className="code-line">
                  <i>03</i>&nbsp;&nbsp;focus:&nbsp;[<span>&quot;Full Stack&quot;</span>,&nbsp;
                  <span>&quot;AI&quot;</span>],
                </div>
                <div className="code-line">
                  <i>04</i>&nbsp;&nbsp;status:&nbsp;<span>&quot;Building&quot;</span>
                  <em className="code-cursor" aria-hidden="true" />
                </div>
                <div className="code-line">
                  <i>05</i>
                  {'}'}
                </div>
              </div>

              {/* Back Face */}
              <div className="code-window code-face code-back" aria-hidden={!flipped}>
                <div className="code-sheen" aria-hidden="true" />
                <div className="window-bar">
                  <span />
                  <span />
                  <span />
                  <small className="flip-hint">profile stats ↺</small>
                  <b>profile.ts</b>
                </div>
                <div className="code-line">
                  <i>01</i>
                  <span className="sage">edu</span>:&nbsp;<span>&quot;MCA · NIT Jsr&quot;</span>,
                </div>
                <div className="code-line">
                  <i>02</i>
                  <span className="sage">rank</span>:&nbsp;<span>&quot;AIR 51 · CUET-PG&quot;</span>,
                </div>
                <div className="code-line">
                  <i>03</i>
                  <span className="sage">cet</span>:&nbsp;<span>&quot;99.99%ile&quot;</span>,
                </div>
                <div className="code-line">
                  <i>04</i>
                  <span className="sage">dsa</span>:&nbsp;<span>&quot;500+ Solved&quot;</span>,
                </div>
                <div className="code-line">
                  <i>05</i>
                  <span className="sage">open</span>:&nbsp;<span className="bool">true</span>
                  <em className="code-comment">&nbsp;// let&apos;s build</em>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Z-layered telemetry chips (kept strictly inside right column) */}
          <div className="visual-chip chip-top">
            <span /> SYSTEM ONLINE
          </div>
          <div className="visual-chip chip-bottom">NAGPUR / INDIA</div>
          <div className="visual-chip chip-mid">AI • MERN • CLOUD</div>
        </div>
      </motion.div>
    </div>
  )
}
