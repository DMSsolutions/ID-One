import type { ProfileLink } from '../config/site'
import { Icon } from './Icon'

export type PhoneProfile = {
  name: string
  role: string
  tagline: string
  links: ProfileLink[]
  accent: string
}

/**
 * Maquette de smartphone affichant un profil numérique de démonstration.
 * Visuel décoratif : le contenu est dupliqué en texte lisible via `sr-only`
 * lorsque le composant est utilisé de façon informative.
 */
export function PhoneMock({
  profile,
  className = '',
}: {
  profile: PhoneProfile
  className?: string
}) {
  const initials = profile.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('')

  return (
    <div
      className={`relative w-[210px] shrink-0 rounded-[2.4rem] bg-ink p-[7px] shadow-float sm:w-[236px] ${className}`}
      aria-hidden="true"
    >
      {/* Reflet sur la tranche */}
      <div className="pointer-events-none absolute inset-0 rounded-[2.4rem] ring-1 ring-inset ring-white/15" />

      <div className="relative overflow-hidden rounded-[2rem] bg-white">
        {/* Encoche */}
        <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[74px] -translate-x-1/2 rounded-full bg-ink" />

        <div className="px-4 pb-5 pt-10">
          {/* En-tête profil */}
          <div className="flex flex-col items-center text-center">
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full font-display text-lg font-bold text-white shadow-soft"
              style={{
                background: `linear-gradient(140deg, ${profile.accent} 0%, ${profile.accent}CC 100%)`,
              }}
            >
              <span className="mix-blend-luminosity opacity-95">{initials}</span>
            </div>
            <p className="mt-3 font-display text-[15px] font-bold leading-tight text-ink">
              {profile.name}
            </p>
            <p className="text-[11px] text-ink/55">{profile.role}</p>
            <p className="mt-2 text-[11px] leading-snug text-ink/60">
              {profile.tagline}
            </p>
          </div>

          {/* Liens */}
          <div className="mt-4 space-y-1.5">
            {profile.links.map((link) => (
              <div
                key={link.label}
                className="flex items-center gap-2.5 rounded-xl border border-ink/10 bg-cream/70 px-3 py-2"
              >
                <Icon name={link.icon} className="h-3.5 w-3.5 text-cocoa-600" />
                <span className="flex-1 truncate text-[11px] font-medium text-ink/80">
                  {link.label}
                </span>
                <span className="text-ink/30">›</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-1.5 opacity-60">
            <span className="font-display text-[9px] font-extrabold tracking-widest text-ink">
              ID ONE
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
