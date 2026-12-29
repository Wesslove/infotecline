import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ChevronDown, Menu, X, Mail } from 'lucide-react'
import { nav } from '../../content/home'
import './Header.css'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => { setOpen(false); setSub(false) }
  const light = scrolled || open
  const isActive = href => href && location.pathname === href

  return (
    <header className={light ? 'nav light' : 'nav'} onKeyDown={e => e.key === 'Escape' && close()}>
      <Link className="nav-brand" to="/#accueil" onClick={close}>
        <img src={`${import.meta.env.BASE_URL}images/logo.svg`} alt="Logo Infotecline" width="40" height="40" />
        Infotecline
      </Link>

      <button className="nav-burger" aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOpen(v => !v)}>
        {open ? <X size={21} /> : <Menu size={21} />}
        <span>{open ? 'Fermer' : 'Menu'}</span>
      </button>

      <nav id="primary-navigation" className={open ? 'nav-menu open' : 'nav-menu'} aria-label="Navigation principale">
        <ul className="nav-links">
          {nav.map(item => {
            return (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <button aria-expanded={sub} aria-controls="about-navigation" onClick={() => setSub(v => !v)}>
                      <span>{item.label}</span>
                      <ChevronDown className={sub ? 'nav-chevron open' : 'nav-chevron'} size={16} aria-hidden="true" />
                    </button>
                    {sub && (
                      <ul id="about-navigation" className="nav-sub">
                        {item.children.map(c => (
                          <li key={c.label}><Link className={isActive(c.href) ? 'active' : ''} to={c.href} onClick={close}>{c.label}</Link></li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link className={isActive(item.href) ? 'active' : ''} to={item.href} onClick={close}>
                    <span>{item.label}</span>
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
        <Link className="nav-cta" to="/contact" onClick={close}>
          <Mail size={18} aria-hidden="true" />
          <span>Contact</span>
          <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </header>
  )
}