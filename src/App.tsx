import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'motion/react'
import { ArrowDown, ArrowUp, ArrowUpRight, Copy, Download, Mail, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import MagneticButton from './components/MagneticButton'
import ScrollProgress from './components/ScrollProgress'
import SectionHeading from './components/SectionHeading'
import HeroVisual3D from './components/HeroVisual3D'
import TiltCard3D from './components/TiltCard3D'
import Snowfall from './components/Snowfall'
import { personal } from './data/personal'
import { skillCategories } from './data/skills'
import { experience } from './data/experience'
import { projects } from './data/projects'
import { achievements } from './data/achievements'
import { education } from './data/education'
import './styles/globals.css'
import './styles/animations.css'

gsap.registerPlugin(ScrollTrigger)

const aboutMeta = [
  ['Education', 'MCA — NIT Jamshedpur'],
  ['Location', 'Nagpur, India'],
  ['Experience', '6 Months'],
  ['Focus', 'Full Stack Development & AI'],
]

function App() {
  const [copied, setCopied] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lenis = new Lenis({
      duration: reduceMotion ? 0 : 0.72,
      wheelMultiplier: 1.25,
      smoothWheel: true,
    })
    let raf = 0
    const frame = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const ctx = gsap.context(() => {
      if (reduceMotion) return

      // Smooth GPU-only hero scroll parallax (no Z-overlap or library conflict)
      gsap.to('.hero-copy', {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero-visual', {
        y: -24,
        scale: 0.96,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // 3D perspective scroll reveal for sections & blocks
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 28,
            opacity: 0,
            rotateX: 8,
            transformPerspective: 1100,
            transformOrigin: 'center top',
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: element, start: 'top 92%', once: true },
          },
        )
      })

      // Staggered 3D flip-in for card grids
      gsap.utils.toArray<HTMLElement>('.stagger-3d').forEach((grid) => {
        const items = grid.querySelectorAll<HTMLElement>('.stagger-item')
        if (!items.length) return
        gsap.fromTo(
          items,
          {
            y: 28,
            opacity: 0,
            rotateX: 14,
            scale: 0.97,
            transformPerspective: 1000,
            transformOrigin: 'center bottom',
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            scale: 1,
            duration: 0.62,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: grid, start: 'top 90%', once: true },
          },
        )
      })

      // 3D heading kicker & title entrance
      gsap.utils.toArray<HTMLElement>('.section-heading').forEach((heading) => {
        gsap.fromTo(
          heading,
          {
            y: 22,
            opacity: 0,
            rotateX: 12,
            transformPerspective: 900,
            transformOrigin: 'left top',
          },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.62,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: heading, start: 'top 92%', once: true },
          },
        )
      })

      // Timeline vertical fill scrub
      gsap.utils.toArray<HTMLElement>('.timeline-fill').forEach((element) => {
        gsap.fromTo(
          element,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: 'top',
            duration: 1.4,
            ease: 'none',
            scrollTrigger: {
              trigger: element.parentElement,
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 1,
            },
          },
        )
      })

      // Achievement animated counters preserving suffix
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((element) => {
        const raw = element.dataset.count ?? '0'
        const suffix = element.dataset.suffix ?? ''
        const numeric = Number.parseFloat(raw)
        const obj = { value: 0 }
        gsap.to(obj, {
          value: numeric,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          onUpdate: () => {
            if (raw.includes('.')) {
              element.textContent = `${obj.value.toFixed(2)}${suffix}`
            } else if (raw.includes('+')) {
              element.textContent = `${Math.round(obj.value)}+${suffix}`
            } else {
              element.textContent = `${Math.round(obj.value)}${suffix}`
            }
          },
        })
      })
    }, rootRef)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      ctx.revert()
    }
  }, [])

  useEffect(() => {
    const ambient = (event: MouseEvent) => {
      if (window.matchMedia('(pointer: coarse)').matches) return
      document.documentElement.style.setProperty('--mx', `${event.clientX}px`)
      document.documentElement.style.setProperty('--my', `${event.clientY}px`)
    }
    window.addEventListener('mousemove', ambient, { passive: true })
    return () => window.removeEventListener('mousemove', ambient)
  }, [])

  const copyEmail = async () => {
    await navigator.clipboard?.writeText(personal.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div ref={rootRef} className="portfolio">
      <CustomCursor />
      <Snowfall />
      <ScrollProgress />
      <Navbar />

      {/* Subtle ambient 3D depth orbs */}
      <div className="ambient-orbs" aria-hidden="true">
        <span className="orb orb-sage" />
        <span className="orb orb-beige" />
      </div>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-grid-wrap" aria-hidden="true">
            <div className="hero-grid" />
          </div>

          <div className="hero-copy">
            <motion.p
              className="eyebrow"
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.12, duration: 0.6 }}
            >
              HELLO, I&apos;M RITESH — FULL STACK AI DEVELOPER
            </motion.p>
            <motion.h1
              initial={{ y: 34, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            >
              Building digital
              <br />
              experiences that
              <br />
              <span>make an impact.</span>
            </motion.h1>
            <motion.p
              className="hero-intro"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.38, duration: 0.65 }}
            >
              I&apos;m a Full Stack AI Developer passionate about building scalable web
              applications, exploring Generative AI, and turning complex ideas into
              meaningful digital experiences.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.48, duration: 0.6 }}
            >
              <MagneticButton href="#projects" className="button primary">
                Explore My Work <ArrowDown size={17} />
              </MagneticButton>
              <MagneticButton
                href={personal.resumePath}
                download="Ritesh_Resume_New.pdf"
                className="button secondary"
              >
                <Download size={17} /> Download Resume
              </MagneticButton>
            </motion.div>
            <motion.div
              className="hero-socials"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.58, duration: 0.55 }}
            >
              <a href={personal.githubUrl} target="_blank" rel="noreferrer">
                <FaGithub size={16} /> GitHub
              </a>
              <a href={personal.linkedinUrl} target="_blank" rel="noreferrer">
                <FaLinkedin size={16} /> LinkedIn
              </a>
              <a href={`mailto:${personal.email}`}>
                <Mail size={16} /> Email
              </a>
            </motion.div>
          </div>

          <HeroVisual3D />

          <div className="hero-meta">
            <MapPin size={15} /> Nagpur, India <b>•</b>
            <i /> Open to Opportunities
          </div>
          <button
            className="scroll-indicator"
            onClick={() =>
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            <span>SCROLL</span>
            <ArrowDown size={16} />
          </button>
        </section>

        <section id="about" className="section about-section">
          <SectionHeading number="01" label="ABOUT" title="A little about me." />
          <div className="about-grid reveal">
            <div className="about-statement">
              Curiosity drives the code.
              <br />
              <span>Creativity shapes the experience.</span>
            </div>
            <div className="about-copy">
              <p>
                I&apos;m Ritesh Barapatre, an MCA student at the National Institute of
                Technology, Jamshedpur. I enjoy building full-stack applications and
                exploring how emerging technologies can solve real-world problems.
              </p>
              <p>
                I have hands-on experience in MERN stack development, working with
                React.js, REST APIs, debugging, and collaborative development workflows.
              </p>
              <p>
                Recently, I&apos;ve been exploring Generative AI, LangChain, LangGraph,
                RAG, and agent-based applications while strengthening my knowledge of
                cloud computing and DevOps.
              </p>
              <p>
                Beyond coding, I enjoy basketball, chess, competitive programming, and
                continuously learning new technologies.
              </p>
            </div>
          </div>
          <div className="info-grid stagger-3d">
            {aboutMeta.map(([label, value]) => (
              <div className="stagger-item" key={label}>
                <span>{label}</span>
                <b>{value}</b>
              </div>
            ))}
          </div>
        </section>

        <section id="stack" className="section stack-section">
          <SectionHeading number="02" label="STACK" title="Tools I work with." />
          <div className="skills-grid stagger-3d">
            {skillCategories.map((category, index) => (
              <TiltCard3D
                as="article"
                className="skill-card stagger-item"
                maxTilt={9}
                key={category.title}
              >
                <div className="skill-index">0{index + 1}</div>
                <h3>{category.title}</h3>
                <div className="skill-items">
                  {category.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        <section id="experience" className="section experience-section">
          <SectionHeading number="03" label="EXPERIENCE" title="Where I've worked." />
          <div className="timeline reveal">
            <div className="timeline-track">
              <div className="timeline-fill" />
            </div>
            <div className="timeline-dot" />
            <TiltCard3D className="experience-card" maxTilt={5}>
              <div className="experience-meta">
                <span>{experience.duration}</span>
                <span>INTERNSHIP</span>
              </div>
              <h3>{experience.role}</h3>
              <h4>{experience.company}</h4>
              <ul>
                {experience.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </TiltCard3D>
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <SectionHeading
            number="04"
            label="PROJECTS"
            title="Things I've built."
            description="A selection of projects where ideas meet engineering."
          />
          <div className="projects-list stagger-3d">
            {projects.map((project) => (
              <TiltCard3D
                as="article"
                className="project-card stagger-item"
                maxTilt={5}
                key={project.slug}
                data-cursor="project"
              >
                <div className="project-visual">
                  <div className="project-browser">
                    <div className="browser-bar">
                      <span />
                      <span />
                      <span />
                      <b>{project.title.toLowerCase().replace(/\s+/g, '-')}.dev</b>
                    </div>
                    <img
                      src={project.image}
                      alt={`${project.title} project preview`}
                      loading="lazy"
                    />
                  </div>
                  <div className="project-number" aria-hidden="true">
                    {project.slug}
                  </div>
                </div>

                <div className="project-copy">
                  <div className="project-category">{project.category}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech-badges">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <ul className="feature-list">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <div className="project-actions">
                    {project.githubUrl && (
                      <MagneticButton
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="button secondary"
                      >
                        <FaGithub size={16} /> GitHub
                      </MagneticButton>
                    )}
                    {project.liveUrl && (
                      <MagneticButton
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="button primary"
                      >
                        Live Demo <ArrowUpRight size={16} />
                      </MagneticButton>
                    )}
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        <section id="achievements" className="section achievements-section">
          <SectionHeading number="05" label="ACHIEVEMENTS" title="Milestones that matter." />
          <div className="achievement-grid stagger-3d">
            {achievements.map((item, index) => (
              <TiltCard3D
                as="article"
                className="achievement-card stagger-item"
                maxTilt={10}
                key={item.label}
              >
                <span>0{index + 1}</span>
                <strong data-count={item.value} data-suffix={item.suffix ?? ''}>
                  {item.value}
                  {item.suffix ?? ''}
                </strong>
                <p>{item.label}</p>
              </TiltCard3D>
            ))}
          </div>
        </section>

        <section id="education" className="section education-section">
          <SectionHeading number="06" label="EDUCATION" title="Academic journey." />
          <div className="education-list stagger-3d">
            {education.map((item, index) => (
              <article className="education-row stagger-item" key={item.degree}>
                <span>0{index + 1}</span>
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.institution}</p>
                </div>
                <div className="education-status">
                  <b>{item.status}</b>
                  <span>{item.period}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="contact-grid reveal">
            <div>
              <SectionHeading
                number="07"
                label="CONTACT"
                title="Have an interesting idea? Let's talk."
              />
            </div>
            <div className="contact-copy">
              <p>
                I&apos;m always interested in exciting projects, collaborations, and
                opportunities to build something meaningful.
              </p>
              <div className="contact-actions">
                <MagneticButton
                  href={`mailto:${personal.email}`}
                  className="button primary email-button"
                >
                  {personal.email} <ArrowUpRight size={18} />
                </MagneticButton>
                <button className="copy-button" onClick={copyEmail}>
                  <Copy size={16} /> {copied ? 'Copied to clipboard' : 'Copy email'}
                </button>
              </div>
            </div>
          </div>

          <div className="contact-details stagger-3d">
            <TiltCard3D className="contact-cell stagger-item" maxTilt={6}>
              <span>LOCATION</span>
              <p>
                <MapPin size={17} /> Nagpur, Maharashtra, India
              </p>
            </TiltCard3D>
            <TiltCard3D className="contact-cell stagger-item" maxTilt={6}>
              <span>EMAIL</span>
              <p>{personal.email}</p>
            </TiltCard3D>
            <TiltCard3D className="contact-socials contact-cell stagger-item" maxTilt={6}>
              <span>CONNECT</span>
              <div>
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
              </div>
            </TiltCard3D>
          </div>
        </section>
      </main>

      <footer>
        <button
          className="footer-brand"
          onClick={() =>
            document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
          }
          aria-label="Back to top"
        >
          <span>RB</span>
        </button>
        <p>Designed &amp; Built by Ritesh Barapatre.</p>
        <p>© {new Date().getFullYear()}</p>
        <div className="footer-links">
          <a href={personal.githubUrl} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={personal.linkedinUrl} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${personal.email}`}>Email</a>
        </div>
        <button
          className="back-top"
          onClick={() =>
            document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
          }
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      </footer>
    </div>
  )
}

export default App
