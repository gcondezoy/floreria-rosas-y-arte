import { Link } from 'react-router-dom'
import {
  Truck,
  HandHeart,
  ChatCircleDots,
  Star,
  ArrowRight,
  WhatsappLogo,
} from '@phosphor-icons/react'
import Reveal from '../components/Reveal.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products, occasions } from '../data/products.js'
import { waLink } from '../lib/whatsapp.js'
import './Home.css'

const favoritos = products.slice(0, 3)

const steps = [
  {
    n: '01',
    title: 'Elige tu arreglo',
    text: 'Explora el catálogo y encuentra el ramo o la caja perfecta para la ocasión.',
  },
  {
    n: '02',
    title: 'Escríbenos por WhatsApp',
    text: 'Confirmamos disponibilidad, dirección y fecha de entrega en minutos.',
  },
  {
    n: '03',
    title: 'Lo entregamos',
    text: 'Llevamos tus flores frescas a domicilio, el mismo día en Lima.',
  },
]

const testimonios = [
  {
    text: 'Pedí un ramo para mi mamá y llegó impecable, igual a la foto. Repetiré sin dudar.',
    name: 'Lucía Fernández',
    place: 'Miraflores',
  },
  {
    text: 'El arreglo de nuestro aniversario fue una obra de arte. Quedamos encantados.',
    name: 'Rodrigo Salazar',
    place: 'San Isidro',
  },
  {
    text: 'Muy atentos por WhatsApp y súper rápidos. Las flores duraron más de una semana.',
    name: 'Andrea Ríos',
    place: 'Surco',
  },
]

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <Reveal as="p" className="eyebrow">
              Florería artesanal en Lima
            </Reveal>
            <Reveal as="h1" delay={0.05} className="hero__title">
              Cada ramo, una <span className="display-italic">obra de arte</span>
            </Reveal>
            <Reveal as="p" delay={0.12} className="hero__lead">
              Ramos, rosas y arreglos hechos a mano en Lima, con entrega el mismo
              día. Sorprende a quien más quieres.
            </Reveal>
            <Reveal className="hero__cta" delay={0.18}>
              <Link to="/catalogo" className="btn btn--primary btn--lg">
                Ver catálogo
                <ArrowRight size={18} />
              </Link>
              <a
                className="btn btn--outline btn--lg"
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsappLogo weight="fill" size={18} />
                Pedir por WhatsApp
              </a>
            </Reveal>
          </div>

          <Reveal className="hero__media" delay={0.1}>
            <div className="hero__media-main">
              <img
                src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1000&q=80"
                alt="Ramo de peonías rosadas de Rosas & Arte"
              />
            </div>
            <div className="hero__media-sub">
              <img
                src="https://images.unsplash.com/photo-1596438459194-f275f413d6ff?auto=format&fit=crop&w=700&q=80"
                alt="Rosa rosada fresca en primer plano"
              />
            </div>
            <div className="hero__seal">
              <span>Hecho</span>
              <span>a mano</span>
            </div>
          </Reveal>
        </div>

        {/* Franja de confianza (fuera del hero visual) */}
        <div className="container">
          <Reveal className="trust" delay={0.1}>
            <div className="trust__item">
              <Truck size={26} weight="light" />
              <p>Entrega el mismo día en Lima</p>
            </div>
            <div className="trust__item">
              <HandHeart size={26} weight="light" />
              <p>Arreglos frescos, hechos a mano</p>
            </div>
            <div className="trust__item">
              <ChatCircleDots size={26} weight="light" />
              <p>Pide fácil, todo por WhatsApp</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- OCASIONES ---------- */}
      <section className="section bg-cream">
        <div className="container">
          <Reveal className="head-center">
            <h2>Flores para cada ocasión</h2>
            <p className="section-lead">
              Desde un "te amo" hasta un "estoy contigo". Tenemos el arreglo
              indicado para cada momento.
            </p>
          </Reveal>

          <div className="occ-grid">
            {occasions.map((o, i) => (
              <Reveal
                key={o.id}
                as={Link}
                to="/catalogo"
                className="occ-card"
                delay={i * 0.07}
              >
                <img src={o.img} alt={o.title} loading="lazy" />
                <div className="occ-card__overlay" />
                <div className="occ-card__text">
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                  <span className="occ-card__link">
                    Ver flores <ArrowRight size={16} />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAVORITOS ---------- */}
      <section className="section">
        <div className="container">
          <Reveal className="head-split">
            <div>
              <p className="eyebrow">Los más pedidos</p>
              <h2>Nuestros favoritos</h2>
            </div>
            <Link to="/catalogo" className="head-split__link">
              Ver todo el catálogo <ArrowRight size={18} />
            </Link>
          </Reveal>

          <div className="fav-grid">
            {favoritos.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BANDA EDITORIAL ---------- */}
      <section className="editorial">
        <div className="editorial__bg" aria-hidden="true" />
        <div className="container editorial__inner">
          <Reveal className="editorial__card">
            <h2>Flores frescas, elegidas cada mañana</h2>
            <p>
              Trabajamos con cultivos peruanos y seleccionamos cada tallo a mano.
              Nada de arreglos genéricos: diseñamos pensando en la persona que va
              a recibirlos.
            </p>
            <Link to="/nosotros" className="btn btn--on-dark">
              Conoce nuestra historia
              <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- PROCESO ---------- */}
      <section className="section">
        <div className="container">
          <Reveal className="head-center">
            <h2>Pedir es así de fácil</h2>
            <p className="section-lead">
              Sin apps ni carritos complicados. Tú eliges, nosotros nos
              encargamos del resto.
            </p>
          </Reveal>

          <div className="steps">
            {steps.map((s, i) => (
              <Reveal key={s.n} className="step" delay={i * 0.1}>
                <span className="step__n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIOS ---------- */}
      <section className="section bg-cream">
        <div className="container">
          <Reveal className="head-center">
            <p className="eyebrow eyebrow--center">Lo que dicen de nosotros</p>
            <h2>Clientes felices en toda Lima</h2>
          </Reveal>

          <div className="tst-grid">
            {testimonios.map((t, i) => (
              <Reveal key={t.name} className="tst-card" delay={i * 0.08}>
                <div className="tst-stars" aria-label="5 de 5 estrellas">
                  {[0, 1, 2, 3, 4].map((k) => (
                    <Star key={k} size={17} weight="fill" />
                  ))}
                </div>
                <p className="tst-text">{t.text}</p>
                <p className="tst-author">
                  <strong>{t.name}</strong>
                  <span>{t.place}</span>
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA FINAL ---------- */}
      <section className="section--tight cta">
        <div className="container cta__inner">
          <Reveal>
            <div className="leaf-rule" aria-hidden="true">
              <HandHeart size={22} weight="light" />
            </div>
            <h2 className="cta__title">¿Lista o listo para sorprender?</h2>
            <p className="section-lead cta__lead">
              Escríbenos y armamos juntos el arreglo perfecto para esa persona
              especial.
            </p>
            <div className="cta__actions">
              <a
                className="btn btn--primary btn--lg"
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsappLogo weight="fill" size={18} />
                Escríbenos ahora
              </a>
              <Link to="/catalogo" className="btn btn--outline btn--lg">
                Ver catálogo
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
