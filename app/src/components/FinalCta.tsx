import { brandConfig } from '../config/site'
import { Reveal } from './Reveal'
import { WhatsAppIcon } from './Icon'

export function FinalCta() {
  return (
    <section className="px-5 pb-20 pt-4 sm:px-8 sm:pb-28">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-ink px-6 py-16 text-center text-cream sm:px-12 sm:py-24">
          {/* Halos discrets */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(166,124,96,.30) 0%, rgba(166,124,96,0) 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -right-24 h-[420px] w-[420px] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(62,39,35,.55) 0%, rgba(62,39,35,0) 70%)',
            }}
          />

          <div className="relative">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-cream/50">
              {brandConfig.slogan}
            </p>
            <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-[3rem] sm:leading-[1.08]">
              Faites de chaque rencontre une connexion.
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-cream/65">
              Votre prochaine opportunité commence par un geste.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#commander" className="btn-primary btn-lg w-full bg-cream text-ink hover:bg-beige sm:w-auto">
                <WhatsAppIcon className="h-5 w-5" />
                Créer ma carte ID ONE
              </a>
              <a href="#cartes" className="btn-ghost-light btn-lg w-full sm:w-auto">
                Revoir les modèles
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
