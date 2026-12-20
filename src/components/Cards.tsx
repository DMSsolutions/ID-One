import { Check } from 'lucide-react'
import { cardsConfig, pricingConfig, type CardModel } from '../config/site'
import { formatPrice } from '../lib/format'
import { NfcCard } from './CardVisual'
import { Reveal } from './Reveal'

type CardsProps = {
  onSelect: (model: string) => void
}

function CardItem({ card, onSelect }: { card: CardModel; onSelect: CardsProps['onSelect'] }) {
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-ink/10 bg-white/70 p-5 shadow-soft backdrop-blur transition-transform duration-300 hover:-translate-y-1">
      {/* Visuels recto / verso */}
      <div className="relative pb-6">
        <div className="transition-transform duration-500 group-hover:-translate-y-0.5">
          <NfcCard
            variant={card.variant}
            accent={card.accent}
            name={card.name.replace('ID ONE ', '')}
            role={card.tagline}
          />
        </div>
        <div className="absolute -bottom-1 right-1 w-[46%] rotate-6 drop-shadow-xl transition-transform duration-500 group-hover:rotate-[9deg]">
          <NfcCard variant={card.variant} accent={card.accent} back compact />
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold tracking-tight text-ink">
            {card.name}
          </h3>
          <span className="shrink-0 rounded-full border border-ink/10 bg-cream/70 px-3 py-1 text-[11px] font-semibold text-cocoa-600">
            {formatPrice(card.price)}
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-ink/60">
          {card.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {card.options.map((option) => (
            <li
              key={option}
              className="inline-flex items-center gap-1.5 rounded-full bg-beige/60 px-2.5 py-1 text-[11px] font-medium text-cocoa-700"
            >
              <Check className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
              {option}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onSelect(card.name)}
          className="btn-secondary btn-md mt-6 w-full"
          aria-label={`Choisir cette carte : ${card.name}`}
        >
          Choisir cette carte
        </button>
      </div>
    </article>
  )
}

export function Cards({ onSelect }: CardsProps) {
  return (
    <section
      id="cartes"
      className="scroll-mt-24 border-y border-ink/10 bg-white/40 py-20 sm:py-28"
    >
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Nos cartes</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-[2.6rem]">
            Six modèles, une même signature.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/60">
            Chaque carte est personnalisable : couleur, nom, logo et finition.
            Sélectionnez un modèle pour le reprendre directement dans votre
            demande.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cardsConfig.map((card, index) => (
            <Reveal key={card.id} delay={(index % 3) * 0.08} className="h-full">
              <CardItem card={card} onSelect={onSelect} />
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-ink/45">{pricingConfig.note}</p>
      </div>
    </section>
  )
}
