import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { brandConfig, legalConfig, socialConfig, whatsappConfig } from '../config/site'
import { whatsappUrl } from '../lib/whatsapp'
import { Logo } from './Logo'
import { socialIconMap, WhatsAppIcon } from './Icon'

type LegalKey = 'mentionsLegales' | 'politiqueConfidentialite'

const legalTitles: Record<LegalKey, string> = {
  mentionsLegales: 'Mentions légales',
  politiqueConfidentialite: 'Politique de confidentialité',
}

function LegalModal({
  openKey,
  onClose,
}: {
  openKey: LegalKey | null
  onClose: () => void
}) {
  useEffect(() => {
    if (!openKey) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [openKey, onClose])

  return (
    <AnimatePresence>
      {openKey ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={legalTitles[openKey]}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-t-[1.75rem] bg-cream p-6 shadow-card sm:rounded-[1.75rem] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 className="font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                {legalTitles[openKey]}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink"
                aria-label="Fermer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-ink/65">
              {legalConfig[openKey].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export function Footer() {
  const [legalKey, setLegalKey] = useState<LegalKey | null>(null)
  const socials = (Object.entries(socialConfig) as [string, string][]).filter(
    ([, url]) => url.trim() !== '',
  )

  return (
    <footer className="border-t border-cream/10 bg-ink text-cream">
      <div className="container-x py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo size="lg" className="text-cream" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              {brandConfig.slogan}
            </p>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-cream/45">
              {brandConfig.description}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cream/40">
              Navigation
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <a href="#accueil" className="text-cream/70 transition-colors hover:text-cream">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#fonctionnement" className="text-cream/70 transition-colors hover:text-cream">
                  Comment ça marche
                </a>
              </li>
              <li>
                <a href="#cartes" className="text-cream/70 transition-colors hover:text-cream">
                  Nos cartes
                </a>
              </li>
              <li>
                <a href="#bientot" className="text-cream/70 transition-colors hover:text-cream">
                  Bientôt disponible
                </a>
              </li>
              <li>
                <a href="#metiers" className="text-cream/70 transition-colors hover:text-cream">
                  Par métier
                </a>
              </li>
              <li>
                <a href="#faq" className="text-cream/70 transition-colors hover:text-cream">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cream/40">
              Contact
            </p>
            <a
              href={whatsappUrl("Bonjour ID ONE ! J'aimerais des informations sur vos cartes NFC.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cream transition-colors hover:text-wa"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>

            {whatsappConfig.display ? (
              <p className="mt-2 text-sm text-cream/60">{whatsappConfig.display}</p>
            ) : null}

            {brandConfig.email ? (
              <p className="mt-3 text-sm text-cream/60">{brandConfig.email}</p>
            ) : null}
            {brandConfig.ville ? (
              <p className="mt-2 text-sm text-cream/60">{brandConfig.ville}</p>
            ) : null}

            {socials.length ? (
              <div className="mt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cream/40">
                  Réseaux
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {socials.map(([key, url]) => {
                    const SocialIcon = socialIconMap[key]
                    return (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={key}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-colors hover:border-cream/40 hover:text-cream"
                      >
                        {SocialIcon ? <SocialIcon className="h-4 w-4" strokeWidth={1.6} /> : null}
                      </a>
                    )
                  })}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-cream/40">
            © {new Date().getFullYear()} {brandConfig.name}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
            <button
              type="button"
              onClick={() => setLegalKey('mentionsLegales')}
              className="text-cream/55 underline-offset-4 transition-colors hover:text-cream hover:underline"
            >
              Mentions légales
            </button>
            <button
              type="button"
              onClick={() => setLegalKey('politiqueConfidentialite')}
              className="text-cream/55 underline-offset-4 transition-colors hover:text-cream hover:underline"
            >
              Politique de confidentialité
            </button>
          </div>
        </div>
      </div>

      <LegalModal openKey={legalKey} onClose={() => setLegalKey(null)} />
    </footer>
  )
}
