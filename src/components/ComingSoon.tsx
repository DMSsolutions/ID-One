import { upcomingConfig, type UpcomingProduct } from '../config/site'
import { formatPrice } from '../lib/format'
import { whatsappUrl } from '../lib/whatsapp'
import { Reveal } from './Reveal'
import { WhatsAppIcon } from './Icon'

/** Ondes NFC (dupliquées ici pour rester autonomes dans les visuels produits). */
function Waves({ className, color }: { className?: string; color: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 4.5a12 12 0 0 1 0 15" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
      <path d="M10 7a7.5 7.5 0 0 1 0 10" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
      <path d="M14 9.5a3.5 3.5 0 0 1 0 5" stroke={color} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

/** Visuel de démonstration d'un badge ou d'un porte-clés NFC. */
function UpcomingVisual({ product }: { product: UpcomingProduct }) {
  const { accent, shape } = product
  const background = `linear-gradient(150deg, ${accent} 0%, #160E09 100%)`

  return (
    <div className="relative flex h-[250px] items-center justify-center overflow-hidden rounded-[1.5rem] border border-ink/10 bg-beige/40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(41,26,18,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(41,26,18,.06) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Étiquette « Bientôt » */}
      <span className="absolute left-4 top-4 z-20 rounded-full border border-cocoa-600/25 bg-cream/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cocoa-700 backdrop-blur">
        Bientôt
      </span>

      {shape === 'badge' ? (
        <div className="relative flex flex-col items-center pt-8" aria-hidden="true">
          {/* Attache métallique */}
          <div
            className="h-7 w-16 rounded-t-2xl border border-white/45 border-b-transparent"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,255,255,.55) 0%, rgba(255,255,255,.10) 100%)',
            }}
          />
          {/* Corps du badge */}
          <div
            className="relative -mt-[2px] flex w-[138px] flex-col justify-between rounded-[1.4rem] p-3.5 text-cream"
            style={{
              aspectRatio: '54 / 85',
              background,
              boxShadow: '0 22px 45px -20px rgba(23,14,9,.6)',
              color: '#F8F1E7',
            }}
          >
            <span className="font-display text-[11px] font-extrabold tracking-tight">
              ID ONE
            </span>
            <div className="flex items-center gap-2">
              <Waves className="h-5 w-5" color="rgba(248,241,231,.65)" />
              <span className="h-[1px] flex-1 bg-white/20" />
            </div>
            <div>
              <p className="font-display text-[13px] font-semibold leading-tight">
                Nom Prénom
              </p>
              <p className="text-[10px] text-cream/60">Votre métier</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative flex flex-col items-center pt-6" aria-hidden="true">
          {/* Anneau métallique */}
          <div
            className="z-10 h-11 w-11 rounded-full border-[3px]"
            style={{
              borderColor: 'rgba(201,169,110,.85)',
              background:
                'radial-gradient(circle at 30% 25%, rgba(255,255,255,.5) 0%, rgba(255,255,255,0) 60%)',
              boxShadow: '0 6px 14px -6px rgba(23,14,9,.6)',
            }}
          />
          {/* Corps du porte-clés */}
          <div
            className="relative -mt-5 flex w-[116px] flex-col justify-between rounded-[1.2rem] p-3"
            style={{
              aspectRatio: '2 / 3',
              background,
              boxShadow: '0 22px 45px -20px rgba(23,14,9,.6)',
              color: '#F8F1E7',
            }}
          >
            {/* Trou de fixation */}
            <div className="mx-auto mt-0.5 h-3 w-3 rounded-full border border-white/30 bg-white/10" />
            <Waves className="mx-auto h-7 w-7" color="rgba(248,241,231,.7)" />
            <p className="text-center font-display text-[10px] font-extrabold tracking-tight">
              ID ONE
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

function UpcomingCard({ product }: { product: UpcomingProduct }) {
  const message = `Bonjour ID ONE ! Je souhaite être informé(e) de la disponibilité : ${product.name}.`

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white/70 shadow-soft backdrop-blur">
      <UpcomingVisual product={product} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold tracking-tight text-ink">
              {product.name}
            </h3>
            <p className="text-[11px] uppercase tracking-[0.2em] text-cocoa-500">
              {product.tagline}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-ink/10 bg-cream/70 px-3 py-1 text-[11px] font-semibold text-cocoa-600">
            {formatPrice(product.price)}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink/60">
          {product.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {product.features.map((feature) => (
            <li
              key={feature}
              className="rounded-full bg-beige/60 px-2.5 py-1 text-[11px] font-medium text-cocoa-700"
            >
              {feature}
            </li>
          ))}
        </ul>

        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary btn-md mt-6 w-full"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Être prévenu sur WhatsApp
        </a>
      </div>
    </article>
  )
}

export function ComingSoon() {
  return (
    <section id="bientot" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Bientôt disponible</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-[2.6rem]">
            D’autres formats arrivent.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/60">
            La même technologie NFC, dans de nouveaux objets du quotidien. Ces
            produits sont en préparation : leur disponibilité vous sera confirmée
            sur WhatsApp.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {upcomingConfig.map((product, index) => (
            <Reveal key={product.id} delay={index * 0.08} className="h-full">
              <UpcomingCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
