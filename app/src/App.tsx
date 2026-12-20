import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Cards } from './components/Cards'
import { ComingSoon } from './components/ComingSoon'
import { Metiers } from './components/Metiers'
import { OrderForm, type OrderPreset } from './components/OrderForm'
import { Advantages } from './components/Advantages'
import { Faq } from './components/Faq'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'

export default function App() {
  const [preset, setPreset] = useState<OrderPreset>({ token: 0 })

  /** Reprend le modèle / métier choisi et amène le visiteur au formulaire. */
  function applyPreset(data: { model?: string; metier?: string }) {
    setPreset({ ...data, token: Date.now() })
    requestAnimationFrame(() => {
      document
        .getElementById('commander')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
      >
        Aller au contenu principal
      </a>

      <Navbar />

      <main id="contenu">
        <Hero />
        <HowItWorks />
        <Cards onSelect={(model) => applyPreset({ model })} />
        <ComingSoon />
        <Metiers onSelect={(metier) => applyPreset({ metier })} />
        <OrderForm preset={preset} />
        <Advantages />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}
