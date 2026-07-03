import { Link } from 'react-router-dom'
import {
  InstagramLogo,
  FacebookLogo,
  TiktokLogo,
  MapPin,
  Phone,
  EnvelopeSimple,
} from '@phosphor-icons/react'
import Logo from './Logo.jsx'
import { site } from '../data/site.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer bg-wine">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo onDark />
          <p className="footer__pitch">
            Flores frescas y arreglos hechos a mano en Lima. Llevamos belleza a
            tus momentos más importantes.
          </p>
          <div className="footer__social">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <InstagramLogo size={22} />
            </a>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FacebookLogo size={22} />
            </a>
            <a
              href={site.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <TiktokLogo size={22} />
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">Explora</h4>
          <Link to="/">Inicio</Link>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/contacto">Contacto</Link>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">Contáctanos</h4>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(site.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__contact"
          >
            <MapPin size={19} weight="fill" />
            <span>
              {site.address}
              <br />
              {site.addressDetail}
            </span>
          </a>
          <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="footer__contact">
            <Phone size={19} weight="fill" />
            <span>{site.phone}</span>
          </a>
          <a href={`mailto:${site.email}`} className="footer__contact">
            <EnvelopeSimple size={19} weight="fill" />
            <span>{site.email}</span>
          </a>
        </div>

        <div className="footer__col">
          <h4 className="footer__title">Horario</h4>
          {site.hours.map((h) => (
            <p key={h.day} className="footer__hours">
              <span>{h.day}</span>
              <span>{h.time}</span>
            </p>
          ))}
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {2026} {site.legalName}. Todas las flores, hechas con cariño.
        </p>
        <p className="footer__note">Diseño y desarrollo web a medida.</p>
      </div>
    </footer>
  )
}
