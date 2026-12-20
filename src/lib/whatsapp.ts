import { whatsappConfig } from '../config/site'

export type OrderLink = { label: string; value: string }

export type OrderPayload = {
  fullName: string
  company: string
  metier: string
  phone: string
  model: string
  color: string
  quantity: string
  options: string[]
  notes: string
  links: OrderLink[]
  priceLabel: string
}

/**
 * Construit le message WhatsApp structuré envoyé à ID ONE.
 * Le client peut le relire et le modifier avant de l'envoyer depuis WhatsApp.
 */
export function buildOrderMessage(p: OrderPayload): string {
  const lines: string[] = []

  lines.push('Bonjour ID ONE !')
  lines.push('')
  lines.push('Je souhaite commander une carte NFC personnalisée.')
  lines.push('')

  lines.push(`Nom : ${p.fullName || '—'}`)
  lines.push(`Entreprise : ${p.company || '—'}`)
  lines.push(`Métier : ${p.metier || '—'}`)
  if (p.phone.trim()) lines.push(`Téléphone : ${p.phone.trim()}`)
  lines.push('')

  lines.push(`Modèle : ${p.model || '—'}`)
  lines.push(`Couleur : ${p.color || '—'}`)
  lines.push(`Quantité : ${p.quantity || '1'}`)
  lines.push('')

  lines.push(
    `Personnalisation : ${p.options.length ? p.options.join(', ') : 'Aucune option sélectionnée'}`,
  )
  lines.push('')

  lines.push('Informations à intégrer :')
  const links = p.links.filter((l) => l.value.trim() !== '')
  if (links.length === 0) {
    lines.push('— Aucune information renseignée')
  } else {
    links.forEach((l) => lines.push(`— ${l.label} : ${l.value.trim()}`))
  }
  lines.push('')

  lines.push('Demandes supplémentaires :')
  lines.push(p.notes.trim() ? p.notes.trim() : '—')
  lines.push('')
  lines.push(
    'Je transmettrai mon logo et mes visuels dans cette conversation WhatsApp si nécessaire.',
  )
  lines.push('')
  lines.push('Merci de me communiquer le tarif final et les modalités de commande.')

  return lines.join('\n')
}

/** Génère l'URL officielle WhatsApp : https://wa.me/NUMERO?text=MESSAGE_ENCODE */
export function whatsappUrl(message: string): string {
  const number = whatsappConfig.number
  const encoded = encodeURIComponent(message)
  return number ? `https://wa.me/${number}?text=${encoded}` : `https://wa.me/?text=${encoded}`
}

/** Ouvre WhatsApp avec le message prérempli (dans un nouvel onglet). */
export function openWhatsApp(message: string): void {
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
}
