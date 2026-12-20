import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Check, Plus, Trash2, TriangleAlert } from 'lucide-react'
import {
  cardColorsConfig,
  cardsConfig,
  metiersConfig,
  type CardColor,
} from '../config/site'
import { formatPrice, isWhatsAppConfigured } from '../lib/format'
import { buildOrderMessage, openWhatsApp, type OrderLink } from '../lib/whatsapp'
import { Icon, WhatsAppIcon } from './Icon'
import { Reveal } from './Reveal'

export type OrderPreset = {
  model?: string
  metier?: string
  /** Change à chaque nouvelle sélection pour re-déclencher l'effet. */
  token: number
}

type SocialKey =
  | 'site'
  | 'instagram'
  | 'linkedin'
  | 'tiktok'
  | 'snapchat'
  | 'facebook'
  | 'whatsapp'
  | 'youtube'
  | 'email'
  | 'proPhone'

const socialFields: {
  key: SocialKey
  label: string
  placeholder: string
  icon: string
  type?: string
}[] = [
  { key: 'site', label: 'Site internet', placeholder: 'https://…', icon: 'Globe' },
  { key: 'instagram', label: 'Instagram', placeholder: '@moncompte', icon: 'Instagram' },
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'linkedin.com/in/…', icon: 'Linkedin' },
  { key: 'tiktok', label: 'TikTok', placeholder: '@moncompte', icon: 'Music2' },
  { key: 'snapchat', label: 'Snapchat', placeholder: '@moncompte', icon: 'Ghost' },
  { key: 'facebook', label: 'Facebook', placeholder: 'facebook.com/…', icon: 'Globe' },
  { key: 'whatsapp', label: 'WhatsApp', placeholder: '+33 …', icon: 'MessageCircle' },
  { key: 'youtube', label: 'YouTube', placeholder: 'youtube.com/@…', icon: 'Youtube' },
  { key: 'email', label: 'Adresse e-mail', placeholder: 'nom@exemple.fr', icon: 'Mail', type: 'email' },
  {
    key: 'proPhone',
    label: 'Téléphone professionnel',
    placeholder: '+33 …',
    icon: 'Phone',
    type: 'tel',
  },
]

const emptySocials: Record<SocialKey, string> = {
  site: '',
  instagram: '',
  linkedin: '',
  tiktok: '',
  snapchat: '',
  facebook: '',
  whatsapp: '',
  youtube: '',
  email: '',
  proPhone: '',
}

const customizationOptions = [
  { key: 'customName', label: 'Personnalisation avec mon nom' },
  { key: 'customLogo', label: 'Personnalisation avec mon logo' },
] as const

type CustomizationKey = (typeof customizationOptions)[number]['key']

export function OrderForm({ preset }: { preset: OrderPreset }) {
  const [fullName, setFullName] = useState('')
  const [company, setCompany] = useState('')
  const [metier, setMetier] = useState('')
  const [phone, setPhone] = useState('')

  const [model, setModel] = useState(cardsConfig[0].name)
  const [colorId, setColorId] = useState(cardColorsConfig[1].id)
  const [quantity, setQuantity] = useState('1')

  const [customization, setCustomization] = useState<Record<CustomizationKey, boolean>>({
    customName: true,
    customLogo: false,
  })
  const [notes, setNotes] = useState('')

  const [socials, setSocials] = useState<Record<SocialKey, string>>(emptySocials)
  const [extraLinks, setExtraLinks] = useState<{ id: number; label: string; value: string }[]>([])

  // Reprise automatique du modèle / métier depuis « Nos cartes » ou « Métiers ».
  useEffect(() => {
    if (!preset.token) return
    if (preset.model) setModel(preset.model)
    if (preset.metier) setMetier(preset.metier)
  }, [preset])

  const selectedCard = useMemo(
    () => cardsConfig.find((c) => c.name === model),
    [model],
  )
  const selectedColor: CardColor | undefined = cardColorsConfig.find(
    (c) => c.id === colorId,
  )

  const selectedOptions = customizationOptions
    .filter((o) => customization[o.key])
    .map((o) => o.label)

  const filledLinks: OrderLink[] = [
    ...socialFields
      .filter((f) => socials[f.key].trim() !== '')
      .map((f) => ({ label: f.label, value: socials[f.key] })),
    ...extraLinks
      .filter((l) => l.value.trim() !== '')
      .map((l) => ({ label: l.label.trim() || 'Lien personnalisé', value: l.value })),
  ]

  const waConfigured = isWhatsAppConfigured()

  function toggleCustomization(key: CustomizationKey) {
    setCustomization((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  function addExtraLink() {
    setExtraLinks((prev) => [...prev, { id: Date.now(), label: '', value: '' }])
  }

  function removeExtraLink(id: number) {
    setExtraLinks((prev) => prev.filter((l) => l.id !== id))
  }

  function updateExtraLink(id: number, field: 'label' | 'value', value: string) {
    setExtraLinks((prev) =>
      prev.map((l) => (l.id === id ? { ...l, [field]: value } : l)),
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = buildOrderMessage({
      fullName,
      company,
      metier,
      phone,
      model,
      color: selectedColor?.label ?? '',
      quantity,
      options: selectedOptions,
      notes,
      links: filledLinks,
      priceLabel: formatPrice(selectedCard?.price ?? null),
    })
    openWhatsApp(message)
  }

  return (
    <section
      id="commander"
      className="scroll-mt-24 border-y border-ink/10 bg-white/40 py-20 sm:py-28"
    >
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Personnalisation et commande</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-[2.6rem]">
            Créons votre carte.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/60">
            Remplissez uniquement ce que vous souhaitez partager. Votre demande
            part ensuite directement sur WhatsApp pour être confirmée avec nous.
          </p>
        </Reveal>

        {!waConfigured ? (
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-50 px-4 py-3 text-[13px] text-amber-900">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>
              Le numéro WhatsApp professionnel n’est pas encore configuré. Renseignez-le
              dans <code className="rounded bg-amber-100 px-1">src/config/site.ts</code>{' '}
              (champ <code className="rounded bg-amber-100 px-1">whatsappConfig.number</code>)
              pour activer l’envoi des commandes.
            </p>
          </div>
        ) : null}

        <form
          onSubmit={handleSubmit}
          className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-start"
        >
          <div className="space-y-6">
            {/* 1. Informations du client */}
            <fieldset className="rounded-[1.75rem] border border-ink/10 bg-white/70 p-6 shadow-soft backdrop-blur sm:p-7">
              <legend className="px-1 font-display text-base font-bold text-ink">
                1. Vos informations
              </legend>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="fullName">
                    Nom et prénom *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    required
                    autoComplete="name"
                    className="field"
                    placeholder="Ex. Amina Diallo"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="label" htmlFor="company">
                    Nom de l’entreprise <span className="opacity-60">(facultatif)</span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    autoComplete="organization"
                    className="field"
                    placeholder="Ex. Studio Horizon"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
                <div>
                  <label className="label" htmlFor="metier">
                    Métier ou secteur d’activité *
                  </label>
                  <select
                    id="metier"
                    name="metier"
                    required
                    className="field"
                    value={metier}
                    onChange={(e) => setMetier(e.target.value)}
                  >
                    <option value="">Sélectionnez votre secteur…</option>
                    {metiersConfig.map((m) => (
                      <option key={m.id} value={m.label}>
                        {m.label}
                      </option>
                    ))}
                    <option value="Autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="phone">
                    Téléphone <span className="opacity-60">(facultatif)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    className="field"
                    placeholder="+33 …"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>
            </fieldset>

            {/* 2. Choix de la carte */}
            <fieldset className="rounded-[1.75rem] border border-ink/10 bg-white/70 p-6 shadow-soft backdrop-blur sm:p-7">
              <legend className="px-1 font-display text-base font-bold text-ink">
                2. Votre carte
              </legend>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="model">
                    Modèle souhaité
                  </label>
                  <select
                    id="model"
                    name="model"
                    className="field"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                  >
                    {cardsConfig.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="quantity">
                    Quantité
                  </label>
                  <input
                    id="quantity"
                    name="quantity"
                    type="number"
                    min={1}
                    max={999}
                    inputMode="numeric"
                    className="field"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>
              </div>

              <div className="mt-5">
                <span className="label">Couleur souhaitée</span>
                <div className="flex flex-wrap gap-2.5">
                  {cardColorsConfig.map((color) => {
                    const isActive = color.id === colorId
                    return (
                      <label
                        key={color.id}
                        className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium transition-colors ${
                          isActive
                            ? 'border-ink bg-ink text-cream'
                            : 'border-ink/10 bg-white/60 text-ink/70 hover:border-ink/25'
                        }`}
                      >
                        <input
                          type="radio"
                          name="color"
                          value={color.id}
                          checked={isActive}
                          onChange={() => setColorId(color.id)}
                          className="sr-only"
                        />
                        <span
                          className="h-3.5 w-3.5 rounded-full ring-1 ring-inset ring-black/15"
                          style={{ backgroundColor: color.hex }}
                          aria-hidden="true"
                        />
                        {color.label}
                      </label>
                    )
                  })}
                </div>
              </div>

              <div className="mt-6">
                <span className="label">Personnalisation</span>
                <div className="grid gap-2">
                  {customizationOptions.map((option) => (
                    <label
                      key={option.key}
                      className="flex cursor-pointer items-center gap-3 rounded-2xl border border-ink/10 bg-white/60 px-4 py-3 text-sm text-ink/75 transition-colors hover:border-ink/25"
                    >
                      <input
                        type="checkbox"
                        checked={customization[option.key]}
                        onChange={() => toggleCustomization(option.key)}
                        className="peer sr-only"
                      />
                      <span className="flex h-5 w-5 items-center justify-center rounded-md border border-ink/25 bg-white text-transparent transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-cream">
                        <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {option.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <label className="label" htmlFor="notes">
                  Autres demandes particulières
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  className="field resize-y"
                  placeholder="Matière, finition, délai souhaité, texte spécifique…"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </fieldset>

            {/* 3. Informations à intégrer */}
            <fieldset className="rounded-[1.75rem] border border-ink/10 bg-white/70 p-6 shadow-soft backdrop-blur sm:p-7">
              <legend className="px-1 font-display text-base font-bold text-ink">
                3. Informations à intégrer
              </legend>
              <p className="mt-3 text-[13px] leading-relaxed text-ink/55">
                Renseignez uniquement les informations que vous souhaitez partager.
                Tous les champs sont facultatifs.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {socialFields.map((field) => (
                  <div key={field.key}>
                    <label className="label" htmlFor={`social-${field.key}`}>
                      {field.label}
                    </label>
                    <div className="relative">
                      <Icon
                        name={field.icon}
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-500"
                      />
                      <input
                        id={`social-${field.key}`}
                        name={field.key}
                        type={field.type ?? 'text'}
                        className="field pl-10"
                        placeholder={field.placeholder}
                        value={socials[field.key]}
                        onChange={(e) =>
                          setSocials((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Liens personnalisés dynamiques */}
              <div className="mt-6">
                <span className="label">Autres liens personnalisés</span>
                <div className="space-y-3">
                  {extraLinks.map((link) => (
                    <div key={link.id} className="flex flex-col gap-2 sm:flex-row">
                      <input
                        className="field sm:max-w-[38%]"
                        placeholder="Nom du lien (ex. Portfolio)"
                        aria-label="Nom du lien personnalisé"
                        value={link.label}
                        onChange={(e) => updateExtraLink(link.id, 'label', e.target.value)}
                      />
                      <input
                        className="field"
                        placeholder="URL ou identifiant"
                        aria-label="Valeur du lien personnalisé"
                        value={link.value}
                        onChange={(e) => updateExtraLink(link.id, 'value', e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => removeExtraLink(link.id)}
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-2xl border border-ink/10 text-ink/50 transition-colors hover:border-ink/30 hover:text-ink sm:self-auto"
                        aria-label="Supprimer ce lien"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addExtraLink}
                  className="btn-secondary btn-md mt-3"
                >
                  <Plus className="h-4 w-4" />
                  Ajouter un lien
                </button>
              </div>

              <p className="mt-6 rounded-2xl bg-beige/50 px-4 py-3 text-[13px] leading-relaxed text-cocoa-700">
                Pour votre logo et vos visuels, transmettez-les directement dans la
                conversation WhatsApp après l’envoi de votre demande.
              </p>
            </fieldset>
          </div>

          {/* Aperçu de la commande */}
          <aside className="lg:sticky lg:top-24">
            <div className="rounded-[1.75rem] border border-ink/10 bg-ink p-6 text-cream shadow-card sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-cream/50">
                Aperçu de la commande
              </p>

              <dl className="mt-5 space-y-3 text-sm">
                <Row label="Modèle" value={model} />
                <Row label="Couleur" value={selectedColor?.label ?? '—'} />
                <Row label="Quantité" value={quantity || '1'} />
                <Row
                  label="Personnalisation"
                  value={
                    customizationOptions.filter((o) => customization[o.key]).length
                      ? customizationOptions
                          .filter((o) => customization[o.key])
                          .map((o) => o.label.replace('Personnalisation avec ', ''))
                          .join(', ')
                      : 'Aucune'
                  }
                />
                <Row
                  label="Informations"
                  value={
                    filledLinks.length
                      ? `${filledLinks.length} élément${filledLinks.length > 1 ? 's' : ''}`
                      : 'Aucune'
                  }
                />
              </dl>

              {filledLinks.length ? (
                <ul className="mt-4 space-y-1.5 border-t border-cream/15 pt-4 text-[13px] text-cream/70">
                  {filledLinks.map((link, i) => (
                    <li key={`${link.label}-${i}`} className="flex justify-between gap-3">
                      <span className="shrink-0 text-cream/50">{link.label}</span>
                      <span className="truncate">{link.value}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-5 flex items-center justify-between border-t border-cream/15 pt-5">
                <span className="text-[13px] text-cream/60">Prix estimatif</span>
                <span className="font-display text-lg font-bold">
                  {formatPrice(selectedCard?.price ?? null)}
                </span>
              </div>

              <button type="submit" className="btn-whatsapp btn-lg mt-6 w-full">
                <WhatsAppIcon className="h-5 w-5" />
                Envoyer ma commande sur WhatsApp
              </button>

              <p className="mt-4 text-[12px] leading-relaxed text-cream/50">
                Aucune donnée n’est enregistrée sur ce site. Votre demande s’ouvre
                dans WhatsApp : vous pouvez la relire avant de l’envoyer.
              </p>
            </div>
          </aside>
        </form>
      </div>
    </section>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="shrink-0 text-cream/50">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  )
}
