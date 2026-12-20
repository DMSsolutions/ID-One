import { pricingConfig, whatsappConfig } from '../config/site'

/** Affiche « Sur devis » lorsque le prix n'est pas renseigné. */
export function formatPrice(price: number | null | undefined): string {
  if (price === null || price === undefined) return pricingConfig.fallbackLabel
  return `${price} ${pricingConfig.currency}`
}

/**
 * Indique si le numéro WhatsApp a bien été renseigné dans la configuration.
 * Tant que le numéro d'exemple n'a pas été remplacé, la valeur est `false`.
 */
export function isWhatsAppConfigured(): boolean {
  return /^\d{6,15}$/.test(whatsappConfig.number)
}
