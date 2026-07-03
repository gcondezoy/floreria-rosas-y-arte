import { useState } from 'react'
import { WhatsappLogo } from '@phosphor-icons/react'
import Reveal from '../components/Reveal.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { products, categories } from '../data/products.js'
import { waLink } from '../lib/whatsapp.js'
import './Catalogo.css'

export default function Catalogo() {
  const [cat, setCat] = useState('todos')
  const list =
    cat === 'todos' ? products : products.filter((p) => p.category === cat)

  return (
    <>
      <section className="page-head">
        <div className="container">
          <Reveal as="p" className="eyebrow eyebrow--center">
            Nuestro catálogo
          </Reveal>
          <Reveal as="h1" delay={0.05}>
            Ramos, rosas y arreglos
          </Reveal>
          <Reveal as="p" delay={0.1} className="section-lead page-head__lead">
            Flores frescas para cada ocasión. Elige tu favorito y confirma el
            pedido por WhatsApp en minutos.
          </Reveal>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <div className="filters" role="tablist" aria-label="Categorías">
            {categories.map((c) => (
              <button
                key={c.id}
                className={`filter${cat === c.id ? ' is-active' : ''}`}
                onClick={() => setCat(c.id)}
                aria-pressed={cat === c.id}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="cat-grid">
            {list.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 0.06}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>

          <p className="cat-note">
            Los precios pueden variar según la temporada y la disponibilidad de
            cada flor.
          </p>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <Reveal className="cat-cta">
            <h2>¿Buscas algo especial?</h2>
            <p>
              Diseñamos arreglos a medida para bodas, empresas y eventos.
              Cuéntanos tu idea y la hacemos realidad.
            </p>
            <a
              className="btn btn--on-dark btn--lg"
              href={waLink(
                '¡Hola Rosas & Arte! Quiero un arreglo a medida. ¿Me ayudan?',
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsappLogo weight="fill" size={18} />
              Pedir a medida
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
