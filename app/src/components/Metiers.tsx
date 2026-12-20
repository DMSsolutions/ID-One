import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { metiersConfig } from '../config/site'
import { NfcCard } from './CardVisual'
import { PhoneMock } from './PhoneMock'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

type MetiersProps = {
  onSelect: (metier: string) => void
}

export function Metiers({ onSelect }: MetiersProps) {
  const [activeId, setActiveId] = useState(metiersConfig[0].id)
  const active = useMemo(
    () => metiersConfig.find((m) => m.id === activeId) ?? metiersConfig[0],
    [activeId],
  )

  return (
    <section id="metiers" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Une carte pour chaque métier</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-[2.6rem]">
            Votre métier. Votre identité.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/60">
            Sélectionnez votre secteur d’activité et découvrez un exemple de carte
            physique et de profil numérique. Les profils présentés sont des
            démonstrations fictives.
          </p>
        </Reveal>

        {/* Sélecteur de secteur */}
        <Reveal delay={0.06}>
          <div
            role="tablist"
            aria-label="Secteurs d'activité"
            className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
          >
            {metiersConfig.map((metier) => {
              const isActive = metier.id === active.id
              return (
                <button
                  key={metier.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(metier.id)}
                  className={`flex items-center gap-2 rounded-2xl border px-3.5 py-3 text-left text-[13px] font-medium transition-all duration-200 ${
                    isActive
                      ? 'border-ink bg-ink text-cream shadow-soft'
                      : 'border-ink/10 bg-white/60 text-ink/75 hover:border-ink/25 hover:bg-white'
                  }`}
                >
                  <Icon
                    name={metier.icon}
                    className={`h-4 w-4 shrink-0 ${isActive ? 'text-cream' : 'text-cocoa-600'}`}
                  />
                  <span className="truncate">{metier.label}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Aperçu du secteur sélectionné */}
        <Reveal delay={0.12}>
          <div className="mt-8 overflow-hidden rounded-[2rem] border border-ink/10 bg-white/70 shadow-soft backdrop-blur">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="grid items-center gap-10 p-6 sm:p-9 lg:grid-cols-2 lg:gap-14"
              >
                {/* Carte physique */}
                <div className="relative mx-auto w-full max-w-[380px]">
                  <div className="relative">
                    <NfcCard
                      variant={active.cardVariant}
                      accent={active.accent}
                      name={active.profile.name}
                      role={active.profile.role}
                    />
                    <div className="absolute -bottom-2 -right-2 w-[44%] rotate-6 drop-shadow-xl">
                      <NfcCard
                        variant={active.cardVariant}
                        accent={active.accent}
                        back
                        compact
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink/10 bg-cream/70 text-cocoa-600">
                      <Icon name={active.icon} className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display text-sm font-bold text-ink">
                        {active.label}
                      </p>
                      <p className="text-xs text-ink/55">{active.tagline}</p>
                    </div>
                  </div>
                </div>

                {/* Profil numérique */}
                <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:justify-center lg:flex-col xl:flex-row">
                  <PhoneMock
                    profile={{
                      name: active.profile.name,
                      role: active.profile.role,
                      tagline: active.profile.tagline,
                      links: active.profile.links,
                      accent: active.accent,
                    }}
                  />
                  <div className="max-w-xs text-center sm:text-left">
                    <p className="text-sm leading-relaxed text-ink/60">
                      Un profil numérique pensé pour {active.label.toLowerCase()} :
                      informations clés, liens utiles et prise de contact immédiate.
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelect(active.label)}
                      className="btn-primary btn-md mt-5 w-full sm:w-auto"
                    >
                      Je veux une carte comme celle-ci
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
