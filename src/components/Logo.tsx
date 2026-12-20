type LogoProps = {
  className?: string
  /** Taille du texte du logotype. */
  size?: 'sm' | 'md' | 'lg'
}

const sizes: Record<NonNullable<LogoProps['size']>, string> = {
  sm: 'text-[15px]',
  md: 'text-lg',
  lg: 'text-2xl',
}

/**
 * Logotype typographique minimaliste ID ONE.
 * S'adapte automatiquement à la couleur du texte parent.
 */
export function Logo({ className = '', size = 'md' }: LogoProps) {
  return (
    <span
      className={`inline-flex select-none items-baseline font-display leading-none ${sizes[size]} ${className}`}
      aria-label="ID ONE"
    >
      <span className="font-extrabold tracking-tight">ID</span>
      <span className="ml-[3px] font-light tracking-[0.22em] opacity-90">ONE</span>
      <span className="ml-[2px] text-cocoa-500" aria-hidden="true">
        .
      </span>
    </span>
  )
}
