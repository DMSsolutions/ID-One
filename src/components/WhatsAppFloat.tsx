import { whatsappConfig } from '../config/site'
import { whatsappUrl } from '../lib/whatsapp'
import { WhatsAppIcon } from './Icon'

/** Bouton WhatsApp flottant, visible sur toutes les sections du site. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl(whatsappConfig.floatMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Nous contacter sur WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-wa py-3 pl-3.5 pr-4 text-ink shadow-float transition-all duration-300 hover:-translate-y-0.5 hover:bg-wa-dark sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  )
}
