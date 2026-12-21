import { useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactElement } from 'react'

/* --------------------------------------------------------------------------
 *  CARTES MÉTIER — 10 directions artistiques originales.
 *  Chaque modèle possède sa propre composition (recto + verso), ses finitions
 *  et son identité graphique. Proportions d'une carte bancaire : 85,6 × 54 mm.
 *  Les unités `cqw` (container query) font que tout le dessin s'adapte à la
 *  largeur réelle de la carte, y compris sur les petites vignettes.
 * ------------------------------------------------------------------------ */

type Side = 'front' | 'back'
type DesignProps = { name: string; role?: string; side: Side }
type Design = (props: DesignProps) => ReactElement

/* ----------------------------- Primitives -------------------------------- */

function NfcGlyph({
  className = '',
  style,
  strokeWidth = 1.7,
}: {
  className?: string
  style?: CSSProperties
  strokeWidth?: number
}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
      <path d="M6 4.5a12 12 0 0 1 0 15" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M10 7a7.5 7.5 0 0 1 0 10" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M14 9.5a3.5 3.5 0 0 1 0 5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  )
}

const chipTones = {
  gold: ['#F0DFA8', '#C6A155', '#8E6F33'],
  silver: ['#F2F4F6', '#B9BEC4', '#828990'],
  dark: ['#4A4A50', '#232327', '#101013'],
} as const

function Chip({
  tone = 'gold',
  className = '',
}: {
  tone?: keyof typeof chipTones
  className?: string
}) {
  const [a, b, c] = chipTones[tone]
  return (
    <div
      className={`h-[7cqw] w-[10.2cqw] rounded-[1.5cqw] ${className}`}
      style={{
        background: `linear-gradient(135deg, ${a} 0%, ${b} 46%, ${c} 100%)`,
        boxShadow:
          'inset 0 0 0 .3cqw rgba(255,255,255,.2), inset 0 -.35cqw .8cqw rgba(0,0,0,.42), 0 .2cqw .5cqw rgba(0,0,0,.25)',
      }}
    >
      <svg viewBox="0 0 30 21" className="h-full w-full" fill="none" aria-hidden="true">
        <path d="M4 7h22M4 14h22M11 3v15M20 3v15" stroke="rgba(0,0,0,.3)" strokeWidth=".9" />
        <rect x="1.2" y="1.2" width="27.6" height="18.6" rx="4" stroke="rgba(0,0,0,.22)" strokeWidth="1" />
      </svg>
    </div>
  )
}

/** Filet en pointillés (simule une couture sur cuir). */
function StitchLine({ className = '', color }: { className?: string; color: string }) {
  return (
    <div
      className={`pointer-events-none absolute ${className}`}
      style={{
        height: '0.2cqw',
        backgroundImage: `repeating-linear-gradient(90deg, ${color} 0 1.6cqw, transparent 1.6cqw 3.4cqw)`,
      }}
    />
  )
}

/* ------------------------- 1. IMMOBILIER — Luxe -------------------------- */

function Immobilier({ name, role, side }: DesignProps): ReactElement {
  const gold = '#C8A96A'
  const base = (
    <>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(130% 150% at 14% -14%, #1C1D22 0%, #0B0C10 46%, #040406 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[.22]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(93deg, rgba(255,255,255,.45) 0 .5px, rgba(255,255,255,0) .5px 2.6px)',
          mixBlendMode: 'overlay',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(112deg, rgba(255,255,255,.11) 0%, rgba(255,255,255,0) 32%, rgba(255,255,255,0) 64%, rgba(255,255,255,.07) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-[3cqw] rounded-[1.8cqw]"
        style={{ border: '0.18cqw solid rgba(203,172,110,.45)' }}
      />
    </>
  )

  if (side === 'back') {
    return (
      <>
        {base}
        <div className="relative flex h-full flex-col items-center justify-center gap-[2.6cqw] text-center">
          <div
            className="flex h-[16cqw] w-[16cqw] items-center justify-center rounded-full"
            style={{ border: '0.2cqw solid rgba(203,172,110,.5)', background: 'rgba(203,172,110,.06)' }}
          >
            <NfcGlyph className="h-[7.5cqw] w-[7.5cqw]" style={{ color: gold }} />
          </div>
          <p
            className="text-[2.6cqw] uppercase tracking-[0.85cqw]"
            style={{ color: 'rgba(219,192,137,.9)', fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            Approchez pour découvrir
          </p>
          <p className="text-[1.8cqw] tracking-[0.55cqw]" style={{ color: 'rgba(203,172,110,.5)' }}>
            ID ONE
          </p>
        </div>
      </>
    )
  }

  return (
    <>
      {base}
      {/* Illustration architecturale en traits fins dorés */}
      <svg
        viewBox="0 0 150 104"
        className="pointer-events-none absolute -right-[5cqw] bottom-[2cqw] w-[70cqw] opacity-[.6]"
        fill="none"
        stroke={gold}
        aria-hidden="true"
      >
        <g strokeWidth="0.9">
          <path d="M18 94V44l15-8 15 8v50" />
          <path d="M58 94V20l17-9 17 9v74" />
          <path d="M104 94V60h26v34" />
          <path d="M6 94h136" />
        </g>
        <g strokeWidth="0.5" opacity=".85">
          <path d="M24 50h18M24 59h18M24 68h18M24 77h18M24 86h18" />
          <path d="M64 28h22M64 38h22M64 48h22M64 58h22M64 68h22M64 78h22M64 88h22" />
          <path d="M110 66h14M110 74h14M110 82h14" />
        </g>
        <g strokeWidth="0.5">
          <path d="M75 20V10M69 10h12" />
          <circle cx="126" cy="26" r="10" />
          <path d="M126 16v20M116 26h20" />
        </g>
        <path d="M126 21l3 7-3-1.6-3 1.6z" fill={gold} stroke="none" opacity=".8" />
      </svg>

      <div className="absolute left-[7cqw] right-[7cqw] top-[6.5cqw] flex items-center justify-between">
        <span
          className="text-[2.7cqw] font-bold tracking-[0.95cqw]"
          style={{ color: '#D9C089', fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          ID ONE
        </span>
        <NfcGlyph className="h-[4.4cqw] w-[4.4cqw]" style={{ color: 'rgba(203,172,110,.8)' }} />
      </div>

      <div className="absolute bottom-[7cqw] left-[7cqw] right-[23cqw]">
        <p
          className="text-[6.6cqw] leading-[1.02]"
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            color: '#EBD6A6',
            textShadow: '0 .18cqw .12cqw rgba(0,0,0,.9), 0 -.1cqw 0 rgba(255,255,255,.12)',
          }}
        >
          {name}
        </p>
        {role ? (
          <p className="mt-[1.6cqw] text-[2.1cqw] uppercase tracking-[0.62cqw]" style={{ color: 'rgba(203,172,110,.72)' }}>
            {role}
          </p>
        ) : null}
      </div>

      <Chip tone="gold" className="absolute bottom-[7cqw] right-[7cqw]" />
    </>
  )
}

/* ----------------------- 2. RESTAURATION — Papier ------------------------ */

function Restauration({ name, role, side }: DesignProps): ReactElement {
  const terracotta = '#B4552F'
  const olive = '#6E7A3C'
  const ink = '#2E2A22'
  const paper = (
    <>
      <div className="absolute inset-0" style={{ background: '#F4EAD7' }} />
      <div
        className="absolute inset-0 opacity-[.5]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(120,96,60,.16) 0.5px, transparent 0.6px), radial-gradient(rgba(120,96,60,.1) 0.5px, transparent 0.6px)',
          backgroundSize: '3px 3px, 5px 5px',
          backgroundPosition: '0 0, 1px 2px',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 120% at 50% 0%, rgba(255,255,255,.55) 0%, rgba(255,255,255,0) 55%), radial-gradient(120% 120% at 50% 100%, rgba(120,80,40,.14) 0%, rgba(120,80,40,0) 50%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-[4cqw] rounded-[1cqw]"
        style={{ border: `0.2cqw solid ${terracotta}`, opacity: 0.55 }}
      />
      <div
        className="pointer-events-none absolute inset-[5cqw] rounded-[.6cqw]"
        style={{ border: `0.1cqw solid ${olive}`, opacity: 0.45 }}
      />
    </>
  )

  const Divider = (
    <svg viewBox="0 0 60 8" className="mx-auto w-[22cqw]" fill="none" aria-hidden="true">
      <path d="M2 4h18M40 4h18" stroke={olive} strokeWidth="0.8" strokeLinecap="round" />
      <path d="M30 1.5l2.6 2.5L30 6.5 27.4 4z" fill={terracotta} />
    </svg>
  )

  if (side === 'back') {
    return (
      <>
        {paper}
        <div className="relative flex h-full flex-col items-center justify-center gap-[2.2cqw] px-[10cqw] text-center">
          {Divider}
          <NfcGlyph className="h-[9cqw] w-[9cqw]" style={{ color: terracotta }} strokeWidth={1.4} />
          <p className="text-[3cqw] italic leading-tight" style={{ color: ink, fontFamily: 'Georgia, serif' }}>
            Approchez votre téléphone
          </p>
          <p className="text-[2cqw] uppercase tracking-[0.7cqw]" style={{ color: olive }}>
            ID ONE
          </p>
          {Divider}
        </div>
      </>
    )
  }

  return (
    <>
      {paper}
      {/* Couverts dessinés à la main */}
      <svg viewBox="0 0 34 100" className="pointer-events-none absolute left-[6cqw] top-[24cqw] h-[34cqw] w-[11cqw]" fill="none" stroke={ink} aria-hidden="true">
        <g strokeWidth="1.1" strokeLinecap="round" opacity=".7">
          <path d="M12 6v22M12 6c-3 1-4 4-3 8M12 6c3 1 4 4 3 8M12 28v62" />
        </g>
      </svg>
      <svg viewBox="0 0 34 100" className="pointer-events-none absolute right-[6cqw] top-[24cqw] h-[34cqw] w-[11cqw]" fill="none" stroke={ink} aria-hidden="true">
        <g strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" opacity=".7">
          <path d="M17 6c5 0 8 5 8 12 0 5-2 8-5 9l1 63" />
          <path d="M17 6c-5 0-8 5-8 12 0 5 2 8 5 9" />
        </g>
      </svg>
      {/* Branche d'olivier */}
      <svg viewBox="0 0 60 40" className="pointer-events-none absolute left-1/2 top-[5cqw] w-[26cqw] -translate-x-1/2" fill="none" stroke={olive} strokeWidth="1" strokeLinecap="round" aria-hidden="true">
        <path d="M6 34C20 30 34 20 52 8" />
        <path d="M18 27c-3-4-2-8 1-9 2 3 1 7-1 9z" fill={olive} opacity=".55" />
        <path d="M28 21c-2-5 0-9 3-9 1 4-1 8-3 9z" fill={olive} opacity=".55" />
        <path d="M38 15c-1-5 2-9 5-8 0 4-2 8-5 8z" fill={olive} opacity=".55" />
      </svg>

      <div className="relative flex h-full flex-col items-center justify-between py-[9cqw] text-center">
        <p className="text-[2.1cqw] uppercase tracking-[0.85cqw]" style={{ color: terracotta }}>
          Restaurant
        </p>

        <div>
          <p className="text-[7cqw] leading-[1.02]" style={{ color: ink, fontFamily: 'Georgia, "Times New Roman", serif' }}>
            {name}
          </p>
          <div className="mt-[2cqw]">{Divider}</div>
          {role ? (
            <p className="mt-[1.6cqw] text-[2.3cqw] italic" style={{ color: olive }}>
              {role}
            </p>
          ) : null}
        </div>

        <p className="text-[1.9cqw] uppercase tracking-[0.7cqw]" style={{ color: 'rgba(46,42,34,.55)' }}>
          Menu · Réservation · Avis
        </p>
      </div>
    </>
  )
}

/* ------------------- 3. COIFFURE & BARBER — Streetwear ------------------- */

function Coiffure({ name, role, side }: DesignProps): ReactElement {
  const face = (
    <svg viewBox="0 0 90 110" className="h-full w-full" fill="none" stroke="#0B0B0B" aria-hidden="true">
      {/* profil + dégradé */}
      <path
        d="M18 106c-1-26 3-46 12-58 6-8 15-13 24-12 12 1 20 10 21 22 1 11-5 17-5 27 0 8 4 13 4 21"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M53 36c-9-2-19 1-24 9-4 6-5 14-4 22" strokeWidth="2" strokeLinecap="round" />
      {/* lignes du dégradé */}
      <g strokeWidth="1.4" strokeLinecap="round" opacity=".85">
        <path d="M30 66c6-2 11-2 17 0" />
        <path d="M30 74c6-2 12-2 18 0" />
        <path d="M30 82c7-2 13-2 19 0" />
        <path d="M31 90c7-2 13-2 18 0" />
      </g>
      {/* oreille + nuque */}
      <path d="M60 60c4 0 6 3 5 7" strokeWidth="1.5" />
      <path d="M56 46c3-1 6 0 7 3" strokeWidth="1.5" />
    </svg>
  )

  const base = (
    <>
      <div className="absolute inset-0" style={{ background: '#FFFFFF' }} />
      <div
        className="absolute inset-y-0 right-0 w-[62%]"
        style={{ background: '#0B0B0B', clipPath: 'polygon(28% 0, 100% 0, 100% 100%, 0 100%)' }}
      />
      {/* trame de points (halftone) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: 0.16,
          backgroundImage: 'radial-gradient(#0B0B0B 1px, transparent 1.4px)',
          backgroundSize: '3.4cqw 3.4cqw',
          maskImage: 'linear-gradient(105deg, #000 0%, transparent 42%)',
          WebkitMaskImage: 'linear-gradient(105deg, #000 0%, transparent 42%)',
        }}
      />
      {/* tache de peinture */}
      <svg viewBox="0 0 60 60" className="pointer-events-none absolute -left-[3cqw] bottom-[4cqw] w-[26cqw] opacity-[.9]" aria-hidden="true">
        <path
          d="M30 6c8 0 12 5 16 10 5 1 12 6 11 13-1 6-7 8-9 13-3 6-8 12-16 12s-13-6-16-12c-2-5-8-7-9-13-1-7 6-12 11-13C22 11 22 6 30 6z"
          fill="#0B0B0B"
        />
      </svg>
    </>
  )

  const TiltType = ({ children, light = false }: { children: string; light?: boolean }) => (
    <p
      className="text-[6.4cqw] font-extrabold uppercase leading-[0.92] tracking-[-0.1cqw]"
      style={{
        color: light ? '#FFFFFF' : '#0B0B0B',
        transform: 'skewX(-9deg) rotate(-2deg)',
        fontFamily: 'Manrope, Inter, sans-serif',
      }}
    >
      {children}
    </p>
  )

  if (side === 'back') {
    return (
      <>
        {base}
        <div className="relative flex h-full items-center gap-[3cqw] px-[8cqw]">
          <NfcGlyph className="h-[12cqw] w-[12cqw] shrink-0" style={{ color: '#FFFFFF' }} strokeWidth={2} />
          <div>
            <TiltType light>SCAN</TiltType>
            <p className="mt-[1.4cqw] text-[2.3cqw] font-semibold uppercase tracking-[0.5cqw]" style={{ color: 'rgba(255,255,255,.7)' }}>
              Approche ta carte
            </p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      {base}
      {/* visage streetwear */}
      <div className="pointer-events-none absolute bottom-[-4cqw] right-[6cqw] h-[92%] w-[46%] opacity-[.92] mix-blend-difference">
        {face}
      </div>

      <div className="relative flex h-full flex-col justify-between p-[7cqw]">
        <div className="flex items-start justify-between">
          <span className="text-[2.6cqw] font-extrabold uppercase tracking-[0.7cqw] text-white mix-blend-difference">
            CUTZ·STUDIO
          </span>
        </div>

        <div className="max-w-[62%]">
          <TiltType>{name}</TiltType>
          {role ? (
            <span className="mt-[2cqw] inline-block -rotate-2 bg-white px-[2cqw] py-[.8cqw] text-[2.1cqw] font-bold uppercase tracking-[0.3cqw] text-black">
              {role}
            </span>
          ) : null}
        </div>
      </div>
    </>
  )
}

/* --------------------- 4. ENTREPRENEUR — Aluminium ----------------------- */

function Entrepreneur({ name, role, side }: DesignProps): ReactElement {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('')

  const base = (
    <>
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(150deg, #E4E7EA 0%, #C2C7CC 38%, #9EA4AA 62%, #C9CDD2 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[.5]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(255,255,255,.5) 0 .6px, rgba(120,128,136,.28) .6px 1.6px)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(110deg, rgba(255,255,255,.75) 0%, rgba(255,255,255,0) 26%, rgba(255,255,255,0) 68%, rgba(255,255,255,.45) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-[3.4cqw]"
        style={{ boxShadow: 'inset 0 0 0 0.18cqw rgba(255,255,255,.7), inset 0 -0.5cqw 1.2cqw rgba(60,66,72,.25)' }}
      />
    </>
  )

  const Monogram = ({ className = '' }: { className?: string }) => (
    <div
      className={`flex items-center justify-center rounded-[2cqw] ${className}`}
      style={{
        border: '0.26cqw solid rgba(70,76,82,.6)',
        background: 'linear-gradient(150deg, rgba(255,255,255,.45), rgba(255,255,255,.05))',
        boxShadow: 'inset 0 .3cqw .6cqw rgba(255,255,255,.55), inset 0 -.3cqw .7cqw rgba(60,66,72,.35)',
      }}
    >
      <span
        className="text-[9cqw] font-extrabold tracking-[-0.3cqw]"
        style={{ color: 'rgba(48,54,60,.78)', textShadow: '0 .2cqw 0 rgba(255,255,255,.85)' }}
      >
        {initials || 'ID'}
      </span>
    </div>
  )

  if (side === 'back') {
    return (
      <>
        {base}
        <div className="relative flex h-full flex-col items-center justify-center gap-[2.4cqw]">
          <Monogram className="h-[15cqw] w-[15cqw]" />
          <NfcGlyph className="h-[7cqw] w-[7cqw]" style={{ color: 'rgba(56,62,68,.75)' }} />
          <p className="text-[2cqw] uppercase tracking-[0.85cqw]" style={{ color: 'rgba(48,54,60,.7)' }}>
            Approchez pour découvrir
          </p>
        </div>
      </>
    )
  }

  return (
    <>
      {base}
      <div className="relative flex h-full items-center gap-[6cqw] px-[8cqw]">
        <Monogram className="h-[30cqw] w-[30cqw] shrink-0" />
        <div className="min-w-0">
          <p
            className="truncate text-[4.4cqw] font-bold tracking-[-0.05cqw]"
            style={{ color: 'rgba(44,50,56,.9)', textShadow: '0 .16cqw 0 rgba(255,255,255,.9)' }}
          >
            {name}
          </p>
          {role ? (
            <p className="mt-[1cqw] text-[2.1cqw] uppercase tracking-[0.6cqw]" style={{ color: 'rgba(44,50,56,.62)' }}>
              {role}
            </p>
          ) : null}
          <div className="mt-[2.6cqw] flex items-center gap-[2.4cqw]">
            <Chip tone="silver" />
            <NfcGlyph className="h-[5cqw] w-[5cqw]" style={{ color: 'rgba(56,62,68,.6)' }} />
          </div>
        </div>
      </div>
    </>
  )
}

/* -------------------- 5. ARTISAN — Bois & estampage --------------------- */

function Artisan({ name, role, side }: DesignProps): ReactElement {
  const wood = (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(140deg, #7A5232 0%, #5E3D23 46%, #402914 100%)' }} />
      {/* veinage du bois */}
      <div
        className="absolute inset-0 opacity-[.55]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(88deg, rgba(0,0,0,.28) 0 1px, rgba(0,0,0,0) 1px 5px, rgba(255,255,255,.06) 5px 6px, rgba(0,0,0,0) 6px 13px, rgba(0,0,0,.2) 13px 14px, rgba(0,0,0,0) 14px 22px)',
          mixBlendMode: 'overlay',
        }}
      />
      <div
        className="absolute inset-0 opacity-[.3]"
        style={{
          backgroundImage: 'radial-gradient(rgba(0,0,0,.4) 0.6px, transparent 0.9px), radial-gradient(rgba(255,255,255,.14) 0.6px, transparent 0.9px)',
          backgroundSize: '9px 26px, 13px 34px',
          backgroundPosition: '0 0, 5px 9px',
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(120% 120% at 20% 0%, rgba(255,224,180,.22) 0%, rgba(0,0,0,0) 55%), radial-gradient(120% 120% at 100% 100%, rgba(0,0,0,.4) 0%, rgba(0,0,0,0) 55%)' }}
      />
    </>
  )

  const wax = '#E8D9BC'

  if (side === 'back') {
    return (
      <>
        {wood}
        <StitchLine className="left-[5cqw] right-[5cqw] top-[6cqw]" color="rgba(232,217,188,.35)" />
        <StitchLine className="bottom-[6cqw] left-[5cqw] right-[5cqw]" color="rgba(232,217,188,.35)" />
        <div className="relative flex h-full flex-col items-center justify-center gap-[2.4cqw]">
          <div
            className="flex h-[16cqw] w-[16cqw] items-center justify-center rounded-full"
            style={{ border: '0.25cqw dashed rgba(232,217,188,.55)', boxShadow: 'inset 0 .2cqw .5cqw rgba(0,0,0,.5)' }}
          >
            <NfcGlyph className="h-[8cqw] w-[8cqw]" style={{ color: wax }} />
          </div>
          <p className="text-[2.1cqw] uppercase tracking-[0.7cqw]" style={{ color: 'rgba(232,217,188,.8)' }}>
            Approchez pour découvrir
          </p>
        </div>
      </>
    )
  }

  return (
    <>
      {wood}
      <StitchLine className="left-[5cqw] right-[5cqw] top-[6cqw]" color="rgba(232,217,188,.3)" />
      <StitchLine className="bottom-[6cqw] left-[5cqw] right-[5cqw]" color="rgba(232,217,188,.3)" />

      {/* Compas technique discret */}
      <svg viewBox="0 0 60 60" className="pointer-events-none absolute right-[5cqw] top-[7cqw] h-[12cqw] w-[12cqw]" fill="none" stroke={wax} strokeWidth="1.2" strokeLinecap="round" opacity=".45" aria-hidden="true">
        <path d="M30 6v10M30 16l-10 34M30 16l10 34" />
        <circle cx="30" cy="14" r="4" />
      </svg>

      {/* Sceau estampé */}
      <div
        className="absolute bottom-[8cqw] right-[7cqw] flex h-[19cqw] w-[19cqw] items-center justify-center rounded-full"
        style={{
          border: '0.3cqw solid rgba(232,217,188,.4)',
          background: 'radial-gradient(circle at 40% 35%, rgba(0,0,0,.35), rgba(255,255,255,.06))',
          boxShadow: 'inset 0 .4cqw .8cqw rgba(0,0,0,.55), inset 0 -.3cqw .6cqw rgba(255,255,255,.18)',
        }}
      >
        <span className="text-[3cqw] font-extrabold uppercase tracking-[0.3cqw]" style={{ color: 'rgba(232,217,188,.75)' }}>
          FAB
        </span>
      </div>

      <div className="absolute left-[8cqw] right-[14cqw] top-[24cqw]">
        <p className="text-[2cqw] uppercase tracking-[0.8cqw]" style={{ color: 'rgba(232,217,188,.7)' }}>
          Atelier
        </p>
        <p
          className="mt-[1.4cqw] text-[6.2cqw] font-extrabold uppercase leading-[1] tracking-[-0.1cqw]"
          style={{ color: wax, textShadow: '0 .2cqw .1cqw rgba(0,0,0,.6), 0 -.12cqw 0 rgba(255,255,255,.14)' }}
        >
          {name}
        </p>
        {role ? (
          <p className="mt-[1.6cqw] text-[2.2cqw] uppercase tracking-[0.5cqw]" style={{ color: 'rgba(232,217,188,.72)' }}>
            {role}
          </p>
        ) : null}
      </div>
    </>
  )
}

/* ----------------- 6. CRÉATEUR — Holographique futuriste ---------------- */

function Createur({ name, role, side }: DesignProps): ReactElement {
  const holo = (
    <>
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(120deg, #FF6FD8 0%, #FFD166 18%, #6EE7B7 36%, #4DD7FF 54%, #8B5CF6 74%, #FF6FD8 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'conic-gradient(from 210deg at 60% 40%, rgba(255,255,255,.55), rgba(255,255,255,0) 25%, rgba(120,80,255,.45) 45%, rgba(0,220,255,.4) 62%, rgba(255,255,255,0) 80%)',
          mixBlendMode: 'screen',
        }}
      />
      <div
        className="absolute inset-0 opacity-[.55]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(115deg, rgba(255,255,255,.5) 0 1px, rgba(255,255,255,0) 1px 9px)',
          mixBlendMode: 'overlay',
        }}
      />
    </>
  )

  if (side === 'back') {
    return (
      <>
        {holo}
        <div className="relative flex h-full flex-col items-center justify-center gap-[2.6cqw] text-center">
          <div
            className="flex h-[16cqw] w-[16cqw] items-center justify-center rounded-full"
            style={{ background: 'rgba(255,255,255,.22)', border: '0.2cqw solid rgba(255,255,255,.6)', backdropFilter: 'blur(2px)' }}
          >
            <NfcGlyph className="h-[8cqw] w-[8cqw]" style={{ color: '#FFFFFF' }} strokeWidth={2} />
          </div>
          <p className="text-[2.8cqw] font-bold uppercase tracking-[0.5cqw] text-white" style={{ textShadow: '0 .2cqw .6cqw rgba(60,0,90,.4)' }}>
            Approchez pour découvrir
          </p>
          <p className="text-[1.9cqw] font-semibold tracking-[0.6cqw] text-white/80">ID ONE · LINK</p>
        </div>
      </>
    )
  }

  return (
    <>
      {holo}

      {/* Sphère chromée */}
      <div
        className="pointer-events-none absolute right-[8cqw] top-[9cqw] h-[26cqw] w-[26cqw] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 34% 28%, #FFFFFF 0%, #D7DDFF 12%, #8A7DFF 34%, #4B2FA8 62%, #180B45 100%)',
          boxShadow: '0 2cqw 4cqw rgba(40,0,80,.4), inset -1cqw -1cqw 3cqw rgba(0,0,0,.35)',
        }}
      />
      {/* Anneau 3D */}
      <svg viewBox="0 0 80 80" className="pointer-events-none absolute bottom-[6cqw] right-[6cqw] h-[20cqw] w-[20cqw]" fill="none" aria-hidden="true">
        <ellipse cx="40" cy="40" rx="26" ry="10" stroke="url(#holoRing)" strokeWidth="3" transform="rotate(-24 40 40)" />
        <defs>
          <linearGradient id="holoRing" x1="0" y1="0" x2="80" y2="80">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.5" stopColor="#7CF7FF" />
            <stop offset="1" stopColor="#FF7BE5" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative flex h-full flex-col justify-between p-[7cqw]">
        <span className="text-[2.5cqw] font-extrabold uppercase tracking-[0.85cqw] text-white/90">
          ID ONE · CREATOR
        </span>
        <div className="max-w-[66%]">
          <p
            className="text-[6.6cqw] font-extrabold uppercase leading-[0.95] tracking-[-0.15cqw]"
            style={{
              backgroundImage: 'linear-gradient(92deg, #FFFFFF 0%, #FFF3C4 40%, #FFFFFF 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              filter: 'drop-shadow(0 0.3cqw 0.4cqw rgba(60,0,90,.45))',
            }}
          >
            {name}
          </p>
          {role ? (
            <p className="mt-[1.6cqw] text-[2.2cqw] font-semibold uppercase tracking-[0.45cqw] text-white/85">
              {role}
            </p>
          ) : null}
        </div>
      </div>
    </>
  )
}

/* -------------------- 7. SPORT & COACHING — Performance ------------------ */

const SPORT_PHOTO =
  'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=dramatic%20sports%20poster%20photograph%20of%20a%20determined%20athlete%20sprinting%2C%20dynamic%20motion%2C%20isolated%20on%20a%20plain%20dark%20studio%20background%2C%20strong%20rim%20lighting%2C%20high%20contrast%2C%20no%20text&image_size=landscape_4_3'

function Sport({ name, role, side }: DesignProps): ReactElement {
  const accent = '#FF4D2E'
  const base = (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg, #221016 0%, #0E0A0C 60%, #050405 100%)' }} />
      <img
        src={SPORT_PHOTO}
        alt=""
        loading="lazy"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{
          opacity: 0.9,
          filter: 'grayscale(1) contrast(1.25)',
          maskImage: 'radial-gradient(90% 120% at 68% 45%, #000 30%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(90% 120% at 68% 45%, #000 30%, transparent 82%)',
        }}
      />
      <div className="absolute inset-0" style={{ background: `linear-gradient(150deg, ${accent}CC 0%, rgba(20,6,10,.6) 55%, rgba(5,4,5,.85) 100%)`, mixBlendMode: 'multiply' }} />
      {/* lignes de vitesse */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'repeating-linear-gradient(102deg, rgba(255,255,255,.5) 0 1.4px, rgba(255,255,255,0) 1.4px 7px)',
          maskImage: 'linear-gradient(80deg, transparent 42%, #000 92%)',
          WebkitMaskImage: 'linear-gradient(80deg, transparent 42%, #000 92%)',
          opacity: 0.35,
        }}
      />
      <div className="absolute -left-[10%] top-[18%] h-[26cqw] w-[58%] -rotate-[14deg]" style={{ background: accent, opacity: 0.9 }} />
    </>
  )

  if (side === 'back') {
    return (
      <>
        {base}
        <div className="relative flex h-full items-center justify-end gap-[3cqw] p-[7cqw] text-right">
          <div>
            <p className="text-[5.5cqw] font-extrabold uppercase italic leading-[.9] tracking-[-0.1cqw] text-white">SCAN</p>
            <p className="mt-[1.2cqw] text-[2.2cqw] font-bold uppercase tracking-[0.4cqw] text-white/80">Approchez pour découvrir</p>
          </div>
          <NfcGlyph className="h-[11cqw] w-[11cqw] shrink-0" style={{ color: '#FFFFFF' }} strokeWidth={2.1} />
        </div>
      </>
    )
  }

  return (
    <>
      {base}
      <div className="relative flex h-full flex-col justify-between p-[7cqw]">
        <div className="flex items-start justify-between">
          <span className="text-[2.5cqw] font-extrabold uppercase tracking-[0.8cqw] text-white">PERFORMANCE</span>
          <span className="text-[2.6cqw] font-extrabold uppercase italic tracking-[0.1cqw]" style={{ color: accent }}>
            PRO
          </span>
        </div>
        <div className="max-w-[70%]">
          <p className="text-[7.6cqw] font-extrabold uppercase italic leading-[0.86] tracking-[-0.2cqw] text-white" style={{ textShadow: '0 0.4cqw 1cqw rgba(0,0,0,.6)' }}>
            {name}
          </p>
          {role ? (
            <p className="mt-[1.8cqw] inline-block px-[2cqw] py-[.7cqw] text-[2.1cqw] font-bold uppercase tracking-[0.4cqw] text-white" style={{ background: accent }}>
              {role}
            </p>
          ) : null}
        </div>
      </div>
    </>
  )
}

/* ----------------- 8. AUTOMOBILE — Carbone & technologie ----------------- */

function Automobile({ name, role, side }: DesignProps): ReactElement {
  const carbon = (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg, #1A1B1E 0%, #0B0C0E 60%, #050506 100%)' }} />
      <div
        className="absolute inset-0 opacity-[.85]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, rgba(255,255,255,.055) 0 1.4cqw, rgba(0,0,0,.28) 1.4cqw 2.8cqw), repeating-linear-gradient(-45deg, rgba(255,255,255,.05) 0 1.4cqw, rgba(0,0,0,.25) 1.4cqw 2.8cqw)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(115deg, rgba(255,255,255,.16) 0%, rgba(255,255,255,0) 32%, rgba(255,255,255,0) 62%, rgba(255,255,255,.1) 100%)' }}
      />
      <div className="pointer-events-none absolute inset-x-[3cqw] top-[3cqw] h-[.28cqw]" style={{ background: 'linear-gradient(90deg, #E2312B 0%, #E2312B 32%, rgba(226,49,43,0) 100%)' }} />
    </>
  )

  if (side === 'back') {
    return (
      <>
        {carbon}
        <div className="relative flex h-full flex-col items-center justify-center gap-[2.4cqw]">
          <div
            className="flex h-[16cqw] w-[16cqw] items-center justify-center rounded-full"
            style={{ border: '0.2cqw solid rgba(226,49,43,.6)', background: 'rgba(226,49,43,.08)' }}
          >
            <NfcGlyph className="h-[8cqw] w-[8cqw]" style={{ color: '#E2312B' }} />
          </div>
          <p className="text-[2.2cqw] uppercase tracking-[0.6cqw]" style={{ color: 'rgba(230,233,236,.8)' }}>
            Approchez pour découvrir
          </p>
          <p className="text-[1.8cqw] uppercase tracking-[0.7cqw]" style={{ color: 'rgba(226,49,43,.85)' }}>
            ID ONE · TECH
          </p>
        </div>
      </>
    )
  }

  return (
    <>
      {carbon}

      {/* Compte-tours / tableau de bord */}
      <svg viewBox="0 0 90 60" className="pointer-events-none absolute right-[6cqw] top-[7cqw] h-[26cqw] w-[39cqw]" fill="none" aria-hidden="true">
        <path d="M8 46a37 37 0 0 1 74 0" stroke="rgba(230,233,236,.25)" strokeWidth="1.4" />
        <path d="M8 46a37 37 0 0 1 52-35.5" stroke="#E2312B" strokeWidth="2.4" strokeLinecap="round" />
        {Array.from({ length: 11 }).map((_, i) => {
          const a = Math.PI * (1 - i / 10)
          const x1 = 45 + Math.cos(a) * 34
          const y1 = 46 - Math.sin(a) * 34
          const x2 = 45 + Math.cos(a) * 30
          const y2 = 46 - Math.sin(a) * 30
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i > 7 ? '#E2312B' : 'rgba(230,233,236,.5)'} strokeWidth="1.2" />
        })}
        <line x1="45" y1="46" x2="24" y2="24" stroke="#E2312B" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="45" cy="46" r="3" fill="#E2312B" />
      </svg>

      {/* Silhouette sportive en traits fins */}
      <svg viewBox="0 0 120 44" className="pointer-events-none absolute bottom-[9cqw] left-[7cqw] w-[54cqw]" fill="none" stroke="rgba(230,233,236,.55)" strokeWidth="1" aria-hidden="true">
        <path d="M6 34c6-1 12-3 18-3 4 0 7 1 10 3M34 34c8 0 16-1 24-4 6-2 12-3 18-2 6 1 10 3 14 6" />
        <path d="M46 27c-2-4-1-8 2-11 3-3 8-3 10 0 2 3 1 7-2 10-2 2-6 3-8 2z" />
        <path d="M58 16l6-4 8 2-4 4z" />
        <circle cx="24" cy="33" r="5.5" />
        <circle cx="92" cy="33" r="5.5" />
      </svg>

      <div className="absolute left-[7cqw] top-[7cqw]">
        <p className="text-[2.1cqw] uppercase tracking-[0.7cqw]" style={{ color: 'rgba(230,233,236,.6)' }}>
          ID ONE · MOTORS
        </p>
      </div>

      <div className="absolute bottom-[7cqw] left-[7cqw] right-[7cqw]">
        <p className="text-[5.6cqw] font-extrabold uppercase leading-[1] tracking-[0.15cqw]" style={{ color: '#F1F3F5' }}>
          {name}
        </p>
        {role ? (
          <p className="mt-[1.4cqw] text-[2.1cqw] font-semibold uppercase tracking-[0.55cqw]" style={{ color: '#E2312B' }}>
            {role}
          </p>
        ) : null}
      </div>
    </>
  )
}

/* ------------------------ 9. ÉTUDIANT — Pop art -------------------------- */

function Etudiant({ name, role, side }: DesignProps): ReactElement {
  const base = (
    <>
      <div className="absolute inset-0" style={{ background: '#FFFDF7' }} />
      <div
        className="absolute inset-0 opacity-[.45]"
        style={{
          backgroundImage: 'radial-gradient(#111 1.1px, transparent 1.5px)',
          backgroundSize: '3.6cqw 3.6cqw',
          maskImage: 'linear-gradient(160deg, #000 0%, transparent 45%)',
          WebkitMaskImage: 'linear-gradient(160deg, #000 0%, transparent 45%)',
        }}
      />
    </>
  )

  if (side === 'back') {
    return (
      <>
        {base}
        <div className="absolute -left-[6cqw] top-[10cqw] h-[26cqw] w-[26cqw] rounded-full" style={{ background: '#3B82F6', opacity: 0.85 }} />
        <div className="absolute -right-[4cqw] -bottom-[6cqw] h-[30cqw] w-[30cqw]" style={{ background: '#FFD400', clipPath: 'polygon(50% 0, 100% 100%, 0 100%)', opacity: 0.9 }} />
        <div className="relative flex h-full items-center justify-center gap-[3cqw] px-[9cqw]">
          <div className="rounded-[2cqw] bg-white p-[2.6cqw] shadow-[0_1cqw_2cqw_rgba(0,0,0,.25)]" style={{ transform: 'rotate(-6deg)', border: '0.4cqw solid #111' }}>
            <NfcGlyph className="h-[9cqw] w-[9cqw]" style={{ color: '#111' }} strokeWidth={2} />
          </div>
          <p className="text-[3.4cqw] font-extrabold uppercase leading-[.95] tracking-[-0.05cqw]" style={{ color: '#111', transform: 'rotate(-3deg)' }}>
            Approche
            <br />ta carte
          </p>
        </div>
      </>
    )
  }

  return (
    <>
      {base}
      {/* Formes géométriques */}
      <div className="absolute -right-[7cqw] -top-[7cqw] h-[30cqw] w-[30cqw] rounded-full" style={{ background: '#FFD400' }} />
      <div className="absolute left-[6cqw] top-[8cqw] h-[12cqw] w-[12cqw] rounded-[2cqw]" style={{ background: '#FF4D8D', transform: 'rotate(14deg)' }} />
      <div className="absolute bottom-[8cqw] left-[10cqw] h-[16cqw] w-[22cqw] rounded-[2cqw]" style={{ background: '#3B82F6', transform: 'rotate(-7deg)', border: '0.5cqw solid #fff', boxShadow: '0 1cqw 2cqw rgba(0,0,0,.18)' }} />
      <div className="absolute bottom-[10cqw] left-[15cqw] h-[12cqw] w-[8cqw]" style={{ background: '#22C55E', clipPath: 'polygon(50% 0, 100% 100%, 0 100%)', transform: 'rotate(10deg)' }} />

      {/* Portrait stylisé (sticker) */}
      <div className="absolute right-[6cqw] top-[13cqw] h-[24cqw] w-[24cqw] rounded-full" style={{ background: '#fff', border: '0.5cqw solid #111', boxShadow: '0 .8cqw 1.6cqw rgba(0,0,0,.22)', overflow: 'hidden', transform: 'rotate(6deg)' }}>
        <svg viewBox="0 0 60 60" className="h-full w-full" aria-hidden="true">
          <rect width="60" height="60" fill="#FFD400" />
          <circle cx="30" cy="34" r="16" fill="#F2C9A0" />
          <path d="M14 26c2-8 10-12 16-12s14 4 16 12z" fill="#111" />
          <rect x="15" y="28" width="30" height="9" rx="4.5" fill="#111" />
          <circle cx="23" cy="32.5" r="2.6" fill="#3B82F6" />
          <circle cx="37" cy="32.5" r="2.6" fill="#FF4D8D" />
          <path d="M24 46c4 3 8 3 12 0" stroke="#111" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      <div className="relative flex h-full flex-col justify-end p-[7cqw]">
        <p className="text-[2.2cqw] font-bold uppercase tracking-[0.5cqw]" style={{ color: '#3B82F6' }}>
          Créatif · Curieux
        </p>
        <p
          className="mt-[1cqw] text-[6.4cqw] font-extrabold uppercase leading-[0.92] tracking-[-0.1cqw]"
          style={{ color: '#111', textShadow: '0.55cqw 0.55cqw 0 #FF4D8D' }}
        >
          {name}
        </p>
        {role ? (
          <p className="mt-[1.4cqw] text-[2.2cqw] font-bold uppercase tracking-[0.4cqw]" style={{ color: '#111', opacity: 0.7 }}>
            {role}
          </p>
        ) : null}
      </div>
    </>
  )
}

/* ------------------ 10. ENTREPRISE — Verre dépoli ----------------------- */

function Entreprise({ name, role, side }: DesignProps): ReactElement {
  const glass = (
    <>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg, #EAF1F6 0%, #DCE6EE 100%)' }} />
      {/* Formes vues à travers le verre */}
      <div className="absolute -left-[8cqw] -top-[8cqw] h-[34cqw] w-[34cqw] rounded-full" style={{ background: 'radial-gradient(circle at 40% 40%, #4DD7FF, #2B6BFF)', opacity: 0.5 }} />
      <div className="absolute -right-[6cqw] top-[18%] h-[30cqw] w-[30cqw] rounded-full" style={{ background: 'radial-gradient(circle at 40% 40%, #FF9F6E, #FF5FA2)', opacity: 0.45 }} />
      <div className="absolute bottom-[-10cqw] left-[22%] h-[32cqw] w-[32cqw] rounded-full" style={{ background: 'radial-gradient(circle at 40% 40%, #7CF7C4, #2BB673)', opacity: 0.4 }} />
      {/* Couche verre dépoli */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(150deg, rgba(255,255,255,.62) 0%, rgba(255,255,255,.34) 55%, rgba(255,255,255,.5) 100%)',
          backdropFilter: 'blur(3cqw) saturate(120%)',
          WebkitBackdropFilter: 'blur(3cqw) saturate(120%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-[3.4cqw]"
        style={{ boxShadow: 'inset 0 0 0 0.16cqw rgba(255,255,255,.85), inset 0 .5cqw 1.2cqw rgba(255,255,255,.6), inset 0 -0.6cqw 1.4cqw rgba(70,90,110,.28)' }}
      />
      {/* Reflet spéculaire */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(118deg, rgba(255,255,255,.7) 0%, rgba(255,255,255,0) 26%, rgba(255,255,255,0) 74%, rgba(255,255,255,.35) 100%)' }}
      />
      {/* Trame géométrique discrète */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[.5]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(40,60,80,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(40,60,80,.06) 1px, transparent 1px)',
          backgroundSize: '7cqw 7cqw',
        }}
      />
    </>
  )

  const slate = '#22303C'

  if (side === 'back') {
    return (
      <>
        {glass}
        <div className="relative flex h-full flex-col items-center justify-center gap-[2.4cqw] text-center">
          <div
            className="flex h-[15cqw] w-[15cqw] items-center justify-center rounded-[3cqw]"
            style={{ border: '0.2cqw solid rgba(34,48,60,.35)', background: 'rgba(255,255,255,.35)' }}
          >
            <NfcGlyph className="h-[7.5cqw] w-[7.5cqw]" style={{ color: slate }} />
          </div>
          <p className="text-[2.3cqw] uppercase tracking-[0.75cqw]" style={{ color: 'rgba(34,48,60,.85)' }}>
            Approchez pour découvrir
          </p>
          <p className="text-[1.8cqw] uppercase tracking-[0.75cqw]" style={{ color: 'rgba(34,48,60,.55)' }}>
            ID ONE · CORPORATE
          </p>
        </div>
      </>
    )
  }

  return (
    <>
      {glass}
      {/* Emblème minimaliste */}
      <svg viewBox="0 0 60 60" className="absolute right-[7cqw] top-[8cqw] h-[14cqw] w-[14cqw]" fill="none" stroke={slate} strokeWidth="1.6" aria-hidden="true">
        <path d="M30 6l21 12v24L30 54 9 42V18z" />
        <path d="M30 20l11 6v12l-11 6-11-6V26z" />
      </svg>

      <div className="relative flex h-full flex-col justify-between p-[7cqw]">
        <span className="text-[2.4cqw] font-semibold uppercase tracking-[0.85cqw]" style={{ color: 'rgba(34,48,60,.75)' }}>
          ID ONE
        </span>
        <div className="max-w-[74%]">
          <p className="text-[6cqw] font-bold uppercase leading-[1] tracking-[-0.05cqw]" style={{ color: slate }}>
            {name}
          </p>
          {role ? (
            <p className="mt-[1.4cqw] text-[2.1cqw] uppercase tracking-[0.5cqw]" style={{ color: 'rgba(34,48,60,.65)' }}>
              {role}
            </p>
          ) : null}
        </div>
      </div>
    </>
  )
}

/* ------------------------------ Registre -------------------------------- */

const designs: Record<string, Design> = {
  immobilier: Immobilier,
  restauration: Restauration,
  coiffure: Coiffure,
  entrepreneur: Entrepreneur,
  artisan: Artisan,
  createur: Createur,
  sport: Sport,
  automobile: Automobile,
  etudiant: Etudiant,
  entreprise: Entreprise,
}

/** Cartes dont la finition réagit au passage du curseur (métal / holographie). */
const REACTIVE = new Set(['immobilier', 'entrepreneur', 'automobile', 'createur'])

/* --------------------------- Carte unitaire ----------------------------- */

type MetierCardProps = {
  id: string
  name?: string
  role?: string
  side?: Side
  /** Active le reflet dynamique au survol (finitions métal / holo). */
  interactive?: boolean
  className?: string
  style?: CSSProperties
}

export function MetierCard({
  id,
  name = 'Nom Prénom',
  role,
  side = 'front',
  interactive = true,
  className = '',
  style,
}: MetierCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [pt, setPt] = useState<{ x: number; y: number } | null>(null)
  const reactive = interactive && REACTIVE.has(id)
  const Design = designs[id] ?? Entreprise

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!reactive) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setPt({
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
    })
  }

  const handleLeave = () => {
    if (reactive) setPt(null)
  }

  const rotateX = pt ? (0.5 - pt.y) * 15 : 0
  const rotateY = pt ? (pt.x - 0.5) * 15 : 0

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative w-full [container-type:inline-size] ${className}`}
      style={style}
      aria-hidden="true"
    >
      <div
        className="relative aspect-[85.6/54] w-full overflow-hidden rounded-[3.4cqw]"
        style={{
          boxShadow:
            '0 3cqw 7cqw -3cqw rgba(23,14,9,.6), 0 1cqw 2cqw -1cqw rgba(23,14,9,.35), inset 0 0.12cqw 0 rgba(255,255,255,.18)',
          transform: reactive
            ? `perspective(95cqw) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
            : undefined,
          transition: reactive ? 'transform .35s cubic-bezier(.16,1,.3,1)' : undefined,
        }}
      >
        <Design name={name} role={role} side={side} />

        {/* Reflet dynamique (métal / holographie) */}
        {reactive ? (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: pt
                ? `radial-gradient(40cqw 40cqw at ${pt.x * 100}% ${pt.y * 100}%, rgba(255,255,255,.36), rgba(255,255,255,0) 62%)`
                : 'radial-gradient(42cqw 42cqw at 72% -12%, rgba(255,255,255,.2), rgba(255,255,255,0) 60%)',
              mixBlendMode: 'screen',
              transition: 'background .12s linear',
            }}
          />
        ) : null}
      </div>
    </div>
  )
}

/* -------------------- Présentation « studio » --------------------------- */

/**
 * Mise en scène produit : la carte (recto) est présentée face au spectateur,
 * accompagnée du verso légèrement incliné, avec une ombre de sol réaliste.
 */
export function MetierCardShowcase({
  metierId,
  name,
  role,
  className = '',
}: {
  metierId: string
  name: string
  role?: string
  className?: string
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Halo lumineux du studio */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[130%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(120,90,60,.16), rgba(120,90,60,0) 70%)' }}
      />

      {/* Le recto reste centré avec une marge qui laisse respirer le verso */}
      <div className="relative mx-auto w-[84%]">
        {/* Ombre de sol réaliste */}
        <div
          className="pointer-events-none absolute -bottom-[9%] left-[4%] h-[16%] w-[86%] rounded-[50%] blur-[2px]"
          style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(23,14,9,.34), rgba(23,14,9,0) 72%)' }}
        />

        <MetierCard id={metierId} name={name} role={role} className="relative z-10" />

        <div className="absolute -bottom-[11%] -right-[9%] z-20 w-[54%] origin-bottom-right rotate-[13deg] drop-shadow-[0_1.5rem_2.2rem_rgba(23,14,9,.45)]">
          <MetierCard id={metierId} name={name} role={role} side="back" interactive={false} />
        </div>
      </div>
    </div>
  )
}
