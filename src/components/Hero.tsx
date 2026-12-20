import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { brandConfig } from '../config/site'
import { NfcCard } from './CardVisual'
import { PhoneMock } from './PhoneMock'
import { WhatsAppIcon } from './Icon'

const benefits = [
  'Sans application pour le destinataire',
  'Compatible avec les smartphones NFC récents',
  'Réutilisable',
  'Personnalisable',
  'Sans abonnement obligatoire',
]

/** Profil de démonstration affiché dans le smartphone (fictif). */
const heroProfile = {
  name: 'Nom Prénom',
  role: 'Votre métier',
  tagline: 'Votre identité numérique, vos réseaux et vos liens en un geste.',
  accent: '#3E2723',
  links: [
    { icon: 'Globe', label: 'Site internet' },
    { icon: 'Instagram', label: 'Instagram' },
    { icon: 'Linkedin', label: 'LinkedIn' },
    { icon: 'MessageCircle', label: 'WhatsApp' },
  ],
}

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative scroll-mt-24 overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pb-28 lg:pt-36"
    >
      {/* Halos discrets en arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-24 h-[520px] w-[520px] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(166,124,96,.20) 0%, rgba(166,124,96,0) 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(41,26,18,.10) 0%, rgba(41,26,18,0) 70%)',
        }}
      />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* Colonne texte */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-ink/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-cocoa-600"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cocoa-500" />
            Cartes de visite
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-[4.1rem]"
          >
            Une rencontre.
            <br />
            Une connex'.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink/65 sm:text-lg"
          >
            Votre identité, vos réseaux et votre univers professionnel en un seul
            geste.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a href="#cartes" className="btn-primary btn-lg">
              Découvrir nos cartes
            </a>
            <a href="#commander" className="btn-secondary btn-lg">
              <WhatsAppIcon className="h-4 w-4" />
              Commander ma carte
            </a>
          </motion.div>

          {/* Avantages — affichage discret */}
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.34 }}
            className="mt-10 grid gap-x-6 gap-y-2.5 sm:grid-cols-2"
          >
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-2 text-[13px] text-ink/60"
              >
                <Check
                  className="mt-[3px] h-3.5 w-3.5 shrink-0 text-cocoa-500"
                  strokeWidth={2.4}
                  aria-hidden="true"
                />
                {benefit}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Colonne visuelle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex w-full max-w-[420px] items-center justify-center py-6"
        >
          <PhoneMock profile={heroProfile} className="translate-x-6 sm:translate-x-10" />

          {/* Carte NFC flottante */}
          <div className="absolute -left-1 bottom-2 w-[60%] max-w-[250px] sm:-left-4">
            {/* Ondes NFC */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[180%] w-[180%] -translate-x-1/2 -translate-y-1/2"
            >
              <span className="absolute inset-0 rounded-[2rem] border border-cocoa-400/40 animate-ripple" />
              <span
                className="absolute inset-0 rounded-[2rem] border border-cocoa-400/30 animate-ripple"
                style={{ animationDelay: '1.2s' }}
              />
            </div>

            <motion.div
              animate={{ y: [0, -12, 0], rotate: [-7, -4, -7] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <NfcCard variant="brown" name="Nom Prénom" role="Votre métier" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bandeau de réassurance */}
      <div className="container-x relative mt-16 sm:mt-20">
        <p className="text-center text-[11px] uppercase tracking-[0.3em] text-ink/35">
          {brandConfig.slogan}
        </p>
      </div>
    </section>
  )
}
