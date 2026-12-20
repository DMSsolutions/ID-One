import { advantagesConfig } from '../config/site'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

export function Advantages() {
  return (
    <section id="avantages" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Les avantages ID ONE</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-[2.6rem]">
            Pensée pour durer, conçue pour vous.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {advantagesConfig.map((advantage, index) => (
            <Reveal key={advantage.title} delay={(index % 3) * 0.07}>
              <div className="h-full rounded-[1.75rem] border border-ink/10 bg-white/60 p-6 backdrop-blur transition-colors hover:border-ink/25">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-ink/10 bg-cream/70 text-cocoa-600">
                  <Icon name={advantage.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-ink">
                  {advantage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/60">
                  {advantage.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
