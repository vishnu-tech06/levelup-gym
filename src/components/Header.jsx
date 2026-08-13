import { useEffect, useState } from 'react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#plans', label: 'Plans' },
    { href: '#trainers', label: 'Trainers' },
    { href: '/blog', label: 'Blog' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <nav className="nav">
        <a href="#home" className="logo">LEVEL<span>UP</span></a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <a href="#plans" className="btn btn-primary">Claim Free Trial</a>
        <button
          className="burger"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span></span><span></span><span></span>
        </button>
      </nav>
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
        ))}
        <a href="#plans" className="btn btn-primary" onClick={() => setMenuOpen(false)}>Claim Free Trial</a>
      </div>
    </header>
  )
}
