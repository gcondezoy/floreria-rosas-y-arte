import { useState } from 'react'
import {
  WhatsappLogo,
  Phone,
  EnvelopeSimple,
  MapPin,
  Clock,
  InstagramLogo,
  FacebookLogo,
  PaperPlaneTilt,
  CheckCircle,
} from '@phosphor-icons/react'
import Reveal from '../components/Reveal.jsx'
import { site } from '../data/site.js'
import { waLink } from '../lib/whatsapp.js'
import './Contacto.css'

const tipos = ['Un ramo', 'Caja de rosas', 'Un arreglo', 'Evento / boda', 'Otro']

export default function Contacto() {
  const [form, setForm] = useState({
    nombre: '',
    telefono: '',
    tipo: 'Un ramo',
    mensaje: '',
  })
  const [sent, setSent] = useState(false)

  const update = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg =
      `¡Hola Rosas & Arte! Soy ${form.nombre}. ` +
      `Me interesa: ${form.tipo}.` +
      (form.mensaje ? ` ${form.mensaje}` : '') +
      ` Mi número: ${form.telefono}.`
    window.open(waLink(msg), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <>
      <section className="page-head">
        <div className="container">
          <Reveal as="p" className="eyebrow eyebrow--center">
            Contacto
          </Reveal>
          <Reveal as="h1" delay={0.05}>
            Hablemos de flores
          </Reveal>
          <Reveal as="p" delay={0.1} className="section-lead page-head__lead">
            Escríbenos por WhatsApp o déjanos tus datos y te respondemos lo antes
            posible.
          </Reveal>
        </div>
      </section>

      <section className="section--tight">
        <div className="container contact-grid">
          {/* Formulario */}
          <Reveal className="contact-form-wrap">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Cuéntanos tu pedido</h2>
              <p className="contact-form__hint">
                Al enviar se abrirá WhatsApp con tu mensaje ya listo.
              </p>

              <div className="field">
                <label htmlFor="nombre">Nombre</label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  placeholder="Tu nombre"
                  value={form.nombre}
                  onChange={update}
                />
              </div>

              <div className="field">
                <label htmlFor="telefono">Teléfono</label>
                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  required
                  placeholder="999 888 777"
                  value={form.telefono}
                  onChange={update}
                />
              </div>

              <div className="field">
                <label htmlFor="tipo">¿Qué buscas?</label>
                <select
                  id="tipo"
                  name="tipo"
                  value={form.tipo}
                  onChange={update}
                >
                  {tipos.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor="mensaje">Mensaje</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  placeholder="Cuéntanos la ocasión, la fecha y el distrito de entrega."
                  value={form.mensaje}
                  onChange={update}
                />
              </div>

              <button type="submit" className="btn btn--primary btn--lg btn--block">
                <PaperPlaneTilt weight="fill" size={18} />
                Enviar por WhatsApp
              </button>

              {sent && (
                <p className="contact-form__ok" role="status">
                  <CheckCircle weight="fill" size={20} />
                  ¡Listo! Abrimos WhatsApp con tu mensaje. Si no se abrió,
                  escríbenos al {site.whatsappDisplay}.
                </p>
              )}
            </form>
          </Reveal>

          {/* Información */}
          <Reveal className="contact-info" delay={0.08}>
            <a
              className="contact-item"
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-item__icon">
                <WhatsappLogo weight="fill" size={22} />
              </span>
              <span>
                <strong>WhatsApp</strong>
                {site.whatsappDisplay}
              </span>
            </a>
            <a className="contact-item" href={`tel:${site.phone.replace(/\s/g, '')}`}>
              <span className="contact-item__icon">
                <Phone weight="fill" size={22} />
              </span>
              <span>
                <strong>Teléfono</strong>
                {site.phone}
              </span>
            </a>
            <a className="contact-item" href={`mailto:${site.email}`}>
              <span className="contact-item__icon">
                <EnvelopeSimple weight="fill" size={22} />
              </span>
              <span>
                <strong>Correo</strong>
                {site.email}
              </span>
            </a>
            <div className="contact-item">
              <span className="contact-item__icon">
                <MapPin weight="fill" size={22} />
              </span>
              <span>
                <strong>Dónde estamos</strong>
                {site.address}, {site.addressDetail}
              </span>
            </div>
            <div className="contact-item">
              <span className="contact-item__icon">
                <Clock weight="fill" size={22} />
              </span>
              <span>
                <strong>Horario</strong>
                {site.hours.map((h) => (
                  <span key={h.day} className="contact-hours-row">
                    {h.day}: {h.time}
                  </span>
                ))}
              </span>
            </div>

            <div className="contact-social">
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
            </div>

            <div className="contact-map">
              <iframe
                title="Ubicación de Rosas & Arte en el mapa"
                src={site.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
