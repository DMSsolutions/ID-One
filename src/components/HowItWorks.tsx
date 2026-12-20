import { motion } from 'framer-motion'
import { Link2, Palette, Smartphone } from 'lucide-react'
import { NfcCard } from './CardVisual'
import { Reveal } from './Reveal'

const steps = [
  {
    number: '01',
    title: 'Personnalisez',
    text: 'Choisissez votre carte, votre design et les informations que vous souhaitez partager.',
    Icon: Palette,
  },
  {
    number: '02',
    title: 'Approchez',
    text: 'Approchez votre carte du smartphone de votre interlocuteur.',
    Icon: Smartphone,
  },
  {
    number: '03',
    title: 'Connectez',
    text: 'Votre profil numérique s’ouvre après activation du lien et permet d’accéder à toutes vos informations.',
    Icon: Link2,
  },
]

/** Démonstration visuelle animée : une carte approchée d'un smartphone. */
function NfcTapDemo() {
  return (
    <div className="relative flex h-[340px] items-center justify-center overflow-hidden rounded-[2rem] border border-ink/10 bg-gradient-to-b from-white/80 to-cream/40 p-6 sm:h-[400px]">
      {/* Grille de fond discrète */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(41,26,18,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(41,26,18,.05) 1px, transparent 1px)',
          backgroundSize: '38px 38px',
        }}
      />

      <div className="relative flex w-full max-w-[360px] items-center justify-between">
        {/* Carte animée */}
        <motion.div
          className="relative z-10 w-[150px] sm:w-[170px]"
          animate={{ x: [0, 62, 62, 0], rotate: [-8, -3, -3, -8] }}
          transition={{
            duration: 6.5,
            times: [0, 0.32, 0.62, 1],
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <NfcCard variant="black" compact name="Nom Prénom" role="Votre métier" />
        </motion.div>

        {/* Ondes NFC entre la carte et le téléphone */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
        >
          {[0, 0.8, 1.6].map((delay) => (
            <motion.span
              key={delay}
              className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cocoa-500/40"
              animate={{ scale: [0.4, 2.1], opacity: [0.6, 0] }}
              transition={{
                duration: 2.4,
                delay,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>

        {/* Téléphone simplifié */}
        <div className="relative z-10 w-[112px] shrink-0 rounded-[1.6rem] bg-ink p-[5px] shadow-float sm:w-[126px]">
          <div className="relative aspect-[9/17] overflow-hidden rounded-[1.3rem] bg-white">
            <div className="absolute left-1/2 top-1.5 h-3 w-8 -translate-x-1/2 rounded-full bg-ink" />
            <div className="flex h-full flex-col items-center justify-center gap-2 px-3 pt-6">
              <motion.div
                className="h-9 w-9 rounded-full"
                style={{
                  background: 'linear-gradient(140deg, #6C4A36 0%, #291A12 100%)',
                }}
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="h-1.5 w-12 rounded-full bg-ink/15" />
              <div className="h-1.5 w-8 rounded-full bg-ink/10" />
              <div className="mt-2 w-full space-y-1.5">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-4 w-full rounded-md border border-ink/10 bg-cream/70"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="absolute bottom-4 text-[11px] uppercase tracking-[0.28em] text-ink/35">
        Sans contact — Sans application
      </p>
    </div>
  )
}

export function HowItWorks() {
  return (
    <section id="fonctionnement" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Comment ça marche</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-[2.6rem]">
            Trois gestes, rien de plus.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/60">
            De la personnalisation au partage, tout se fait en quelques minutes.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14">
          <Reveal>
            <NfcTapDemo />
          </Reveal>

          <ol className="space-y-8">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08}>
                <li className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-ink/10 bg-white/70 text-cocoa-600">
                    <step.Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-[11px] font-bold tracking-[0.28em] text-cocoa-500">
                      {step.number}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-md text-[15px] leading-relaxed text-ink/60">
                      {step.text}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
