import { WhatsappLogo } from '@phosphor-icons/react'
import { waProductLink } from '../lib/whatsapp.js'
import './ProductCard.css'

export default function ProductCard({ product }) {
  return (
    <article className="pcard">
      <div className="pcard__media">
        {product.badge && <span className="badge">{product.badge}</span>}
        <img
          src={product.img}
          alt={`${product.name}, arreglo floral de Rosas & Arte`}
          loading="lazy"
        />
      </div>
      <div className="pcard__body">
        {product.tags?.length > 0 && (
          <div className="pcard__tags">
            {product.tags.slice(0, 2).map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
        )}
        <h3 className="pcard__name">{product.name}</h3>
        <p className="pcard__blurb">{product.blurb}</p>
        <div className="pcard__foot">
          <span className="pcard__price">S/ {product.price}</span>
          <a
            className="btn btn--primary pcard__cta"
            href={waProductLink(product)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsappLogo weight="fill" size={18} />
            Pedir
          </a>
        </div>
      </div>
    </article>
  )
}
