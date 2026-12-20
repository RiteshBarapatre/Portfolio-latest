import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import useActiveSection from '../hooks/useActiveSection'
import { personal } from '../data/personal'

const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['achievements', 'Achievements'],
  ['contact', 'Contact'],
] as const

const sectionIds = links.map(([id]) => id)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const go = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false) }
  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
      <button className="brand" onClick={() => go('home')} aria-label="Back to top"><span>RB</span><b>Ritesh Barapatre</b></button>
      <div className="nav-links">
        {links.map(([id, label]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => go(id)}>{label}</button>)}
      </div>
      <div className="availability"><i />{personal.availability}</div>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {links.map(([id, label], index) => <button key={id} onClick={() => go(id)}><span>0{index + 1}</span>{label}</button>)}
      </div>
    </nav>
  )
}
