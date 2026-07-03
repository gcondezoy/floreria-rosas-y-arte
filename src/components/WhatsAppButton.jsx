import { WhatsappLogo } from '@phosphor-icons/react'
import { waLink } from '../lib/whatsapp.js'
import './WhatsAppButton.css'

export default function WhatsAppButton() {
  return (
    <a
      className="wa-float"
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
    >
      <WhatsappLogo weight="fill" size={30} />
      <span className="wa-float__label">Pídelo por WhatsApp</span>
    </a>
  )
}
