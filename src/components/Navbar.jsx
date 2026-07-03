import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { List, X, WhatsappLogo } from '@phosphor-icons/react'
import Logo from './Logo.jsx'
import { waLink } from '../lib/whatsapp.js'
import './Navbar.css'

const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // Cierra el menú móvil al cambiar de ruta.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Bloquea el scroll de fondo cuando el menú móvil está abierto.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="nav">
      <div className="nav__inner container">
        <Link to="/" className="nav__brand" aria-label="Rosas & Arte, inicio">
          <Logo />
        </Link>

        <nav className="nav__links" aria-label="Principal">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `nav__link${isActive ? ' is-active' : ''}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav__actions">
          <a
            className="btn btn--primary nav__cta"
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsappLogo weight="fill" size={18} />
            Pedir ahora
          </a>
          <button
            className="nav__burger"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <List size={26} />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <div className={`nav__mobile${open ? ' is-open' : ''}`}>
        <nav aria-label="Móvil">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `nav__mobile-link${isActive ? ' is-active' : ''}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <a
          className="btn btn--primary btn--block"
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsappLogo weight="fill" size={18} />
          Pedir por WhatsApp
        </a>
      </div>
      {open && (
        <div
          className="nav__scrim"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  )
}
