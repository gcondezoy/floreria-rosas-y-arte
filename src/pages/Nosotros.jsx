import { Link } from 'react-router-dom'
import {
  Flower,
  PaintBrush,
  HandHeart,
  CheckCircle,
  ArrowRight,
} from '@phosphor-icons/react'
import Reveal from '../components/Reveal.jsx'
import './Nosotros.css'

const valores = [
  {
    icon: Flower,
    title: 'Frescura',
    text: 'Compramos flores frescas cada mañana para que lleguen radiantes y duren mucho más.',
  },
  {
    icon: PaintBrush,
    title: 'Diseño',
    text: 'Cada arreglo se piensa como una pequeña obra de arte, nunca como un producto en serie.',
  },
  {
    icon: HandHeart,
    title: 'Cercanía',
    text: 'Te acompañamos por WhatsApp de principio a fin, con la confianza de una florería de barrio.',
  },
]

const compromisos = [
  'Flores frescas garantizadas',
  'Entrega el mismo día en Lima',
  'Diseño personalizado para ti',
  'Atención cercana por WhatsApp',
]

export default function Nosotros() {
  return (
    <>
      {/* Historia */}
      <section className="section about-hero">
        <div className="container about-hero__inner">
          <div className="about-hero__copy">
            <Reveal as="p" className="eyebrow">
              Sobre nosotros
            </Reveal>
            <Reveal as="h1" delay={0.05}>
              Flores con alma, <span className="display-italic">hechas a mano</span>
            </Reveal>
            <Reveal as="p" delay={0.1} className="about-hero__text">
              Rosas & Arte nació del amor por las flores y por esos detalles que
              hacen sonreír. Somos una florería familiar en Lima dedicada a crear
              ramos y arreglos que emocionan.
            </Reveal>
            <Reveal as="p" delay={0.15} className="about-hero__text">
              Detrás de cada pedido hay manos que eligen, cortan y componen con
              cuidado, para que tus flores digan justo lo que quieres decir.
            </Reveal>
          </div>
          <Reveal className="about-hero__media" delay={0.1}>
            <img
              src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1000&q=80"
              alt="Florista componiendo un arreglo de Rosas & Arte"
            />
          </Reveal>
        </div>
      </section>

      {/* Valores */}
      <section className="section bg-cream">
        <div className="container">
          <Reveal className="head-center">
            <h2>Lo que nos mueve</h2>
            <p className="section-lead">
              Tres cosas guían cada ramo que sale de nuestro taller.
            </p>
          </Reveal>
          <div className="valores">
            {valores.map((v, i) => {
              const Icon = v.icon
              return (
                <Reveal key={v.title} className="valor" delay={i * 0.08}>
                  <span className="valor__icon">
                    <Icon size={28} weight="light" />
                  </span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Compromiso */}
      <section className="section">
        <div className="container about-mission">
          <Reveal className="about-mission__media">
            <img
              src="https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=1000&q=80"
              alt="Arreglo floral en tonos suaves de Rosas & Arte"
            />
          </Reveal>
          <Reveal className="about-mission__copy" delay={0.08}>
            <p className="eyebrow">Nuestro compromiso</p>
            <h2>Que cada entrega sea inolvidable</h2>
            <p className="about-mission__text">
              Cuidamos cada paso, desde la flor que elegimos hasta el momento en
              que tocan tu puerta. Queremos que confíes en nosotros para tus
              fechas más importantes.
            </p>
            <ul className="checklist">
              {compromisos.map((c) => (
                <li key={c}>
                  <CheckCircle size={22} weight="fill" />
                  {c}
                </li>
              ))}
            </ul>
            <Link to="/catalogo" className="btn btn--primary">
              Ver el catálogo
              <ArrowRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
