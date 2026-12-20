import type { CSSProperties } from 'react'

export type CardVariant =
  | 'white'
  | 'black'
  | 'brown'
  | 'signature'
  | 'business'
  | 'custom'

type VariantStyle = {
  background: string
  color: string
  muted: string
  hairline: string
  chip: string
}

const variantStyles: Record<CardVariant, VariantStyle> = {
  white: {
    background:
      'linear-gradient(148deg, #FFFFFF 0%, #F6F1EA 52%, #E8E0D5 100%)',
    color: '#1A1512',
    muted: 'rgba(26,21,18,.55)',
    hairline: 'rgba(26,21,18,.12)',
    chip: '#C9A96E',
  },
  black: {
    background:
      'radial-gradient(120% 140% at 12% 0%, #332C29 0%, #1B1715 45%, #0C0A09 100%)',
    color: '#F7F3EE',
    muted: 'rgba(247,243,238,.6)',
    hairline: 'rgba(247,243,238,.16)',
    chip: '#C9A96E',
  },
  brown: {
    background:
      'radial-gradient(125% 145% at 10% 0%, #6B4838 0%, #402922 40%, #251710 100%)',
    color: '#F8F1E7',
    muted: 'rgba(248,241,231,.62)',
    hairline: 'rgba(248,241,231,.18)',
    chip: '#E0C79A',
  },
  signature: {
    background: 'linear-gradient(148deg, #F4EFE7 0%, #E3D4C1 55%, #CBB69C 100%)',
    color: '#2A1A12',
    muted: 'rgba(42,26,18,.6)',
    hairline: 'rgba(42,26,18,.14)',
    chip: '#8D6E63',
  },
  business: {
    background:
      'linear-gradient(148deg, #3A2C25 0%, #241813 55%, #140D0A 100%)',
    color: '#F7F3EE',
    muted: 'rgba(247,243,238,.6)',
    hairline: 'rgba(247,243,238,.16)',
    chip: '#C9A96E',
  },
  custom: {
    background: 'linear-gradient(148deg, #A67C60 0%, #6C4A36 55%, #3E2723 100%)',
    color: '#FBF6EF',
    muted: 'rgba(251,246,239,.62)',
    hairline: 'rgba(251,246,239,.2)',
    chip: '#EFD9B4',
  },
}

/** Ondes NFC stylisées. */
function NfcWaves({ className, color }: { className?: string; color: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6 4.5a12 12 0 0 1 0 15"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M10 7a7.5 7.5 0 0 1 0 10"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M14 9.5a3.5 3.5 0 0 1 0 5"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

type NfcCardProps = {
  variant: CardVariant
  /** Couleur d'accent optionnelle (utilisée par les variantes sur mesure). */
  accent?: string
  name?: string
  role?: string
  back?: boolean
  className?: string
  style?: CSSProperties
  /** Échelle du texte interne (utile pour les petites cartes). */
  compact?: boolean
}

/**
 * Visuel de carte NFC réaliste (recto / verso) avec effets de profondeur.
 * Décoratif : le recto et le verso sont tous deux exposés en `aria-hidden`.
 */
export function NfcCard({
  variant,
  accent,
  name = 'Nom Prénom',
  role,
  back = false,
  className = '',
  style,
  compact = false,
}: NfcCardProps) {
  const base = variantStyles[variant]
  const s: VariantStyle =
    accent && (variant === 'custom' || variant === 'signature')
      ? {
          ...base,
          background: `linear-gradient(148deg, ${accent} 0%, ${shade(accent, -22)} 58%, ${shade(
            accent,
            -45,
          )} 100%)`,
        }
      : base

  return (
    <div
      className={`relative aspect-[1.586] w-full overflow-hidden rounded-2xl ${className}`}
      style={{
        background: s.background,
        color: s.color,
        boxShadow:
          '0 24px 55px -22px rgba(23,14,9,.55), inset 0 1px 0 rgba(255,255,255,.14)',
        ...style,
      }}
      aria-hidden="true"
    >
      {/* Reflet lumineux */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(115deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,0) 38%)',
        }}
      />

      {!back ? (
        <div
          className={`relative flex h-full flex-col justify-between ${
            compact ? 'p-3' : 'p-4 sm:p-5'
          }`}
        >
          <div className="flex items-start justify-between">
            <span
              className={`font-display font-extrabold tracking-tight ${
                compact ? 'text-[11px]' : 'text-xs sm:text-sm'
              }`}
            >
              ID ONE
            </span>
            <NfcWaves
              className={compact ? 'h-4 w-4' : 'h-5 w-5'}
              color={s.muted}
            />
          </div>

          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p
                className={`truncate font-display font-semibold leading-tight ${
                  compact ? 'text-[13px]' : 'text-sm sm:text-base'
                }`}
              >
                {name}
              </p>
              {role ? (
                <p
                  className={`truncate ${compact ? 'text-[9px]' : 'text-[10px] sm:text-[11px]'}`}
                  style={{ color: s.muted }}
                >
                  {role}
                </p>
              ) : null}
            </div>

            {/* Puce NFC */}
            <div
              className={`shrink-0 rounded-[3px] ${
                compact ? 'h-5 w-7' : 'h-6 w-9'
              }`}
              style={{
                background: `linear-gradient(135deg, ${s.chip} 0%, ${shade(s.chip, -22)} 100%)`,
              }}
            >
              <div className="flex h-full w-full flex-col justify-center gap-[2px] px-1">
                <span
                  className="h-[1px] w-full rounded"
                  style={{ backgroundColor: 'rgba(0,0,0,.25)' }}
                />
                <span
                  className="h-[1px] w-full rounded"
                  style={{ backgroundColor: 'rgba(0,0,0,.25)' }}
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`relative flex h-full items-center gap-3 ${
            compact ? 'p-3' : 'p-4 sm:p-5'
          }`}
        >
          {/* Pastille NFC */}
          <div
            className={`flex shrink-0 items-center justify-center rounded-full ${
              compact ? 'h-11 w-11' : 'h-14 w-14 sm:h-16 sm:w-16'
            }`}
            style={{
              border: `1px solid ${s.hairline}`,
              backgroundColor: 'rgba(255,255,255,.07)',
            }}
          >
            <NfcWaves
              className={compact ? 'h-5 w-5' : 'h-6 w-6 sm:h-7 sm:w-7'}
              color={s.color}
            />
          </div>

          <div className="min-w-0 flex-1">
            <p
              className={`font-display font-semibold leading-tight ${
                compact ? 'text-[11px]' : 'text-xs sm:text-sm'
              }`}
            >
              Approchez pour découvrir
            </p>
            <p
              className={`mt-1 leading-snug ${
                compact ? 'text-[9px]' : 'text-[10px] sm:text-[11px]'
              }`}
              style={{ color: s.muted }}
            >
              Posez la carte sur un smartphone compatible : votre profil s’ouvre
              instantanément.
            </p>
            <div
              className="mt-2 h-[1px] w-10"
              style={{ backgroundColor: s.hairline }}
            />
            <p
              className={`mt-2 font-display font-extrabold tracking-tight ${
                compact ? 'text-[9px]' : 'text-[10px]'
              }`}
              style={{ color: s.muted }}
            >
              ID ONE
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

/** Éclaircit / assombrit une couleur hexadécimale (mélange avec noir ou blanc). */
function shade(hex: string, amount: number): string {
  const clean = hex.replace('#', '')
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean

  const num = parseInt(full, 16)
  const r = (num >> 16) & 255
  const g = (num >> 8) & 255
  const b = num & 255

  const mix = (channel: number) => {
    const target = amount < 0 ? 0 : 255
    const p = Math.abs(amount) / 100
    return Math.round((target - channel) * p + channel)
  }

  const toHex = (v: number) => v.toString(16).padStart(2, '0')
  return `#${toHex(mix(r))}${toHex(mix(g))}${toHex(mix(b))}`
}
