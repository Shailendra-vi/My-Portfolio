interface AuroraProps {
  className?: string
  intensity?: 'full' | 'soft'
}

const blob = (color: string, strength: number) =>
  `radial-gradient(circle, color-mix(in oklab, var(--color-${color}) ${strength}%, transparent), transparent 68%)`

export function Aurora({ className = '', intensity = 'full' }: AuroraProps) {
  const scale = intensity === 'full' ? 1 : 0.55

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute -left-[22%] -top-[28%] h-[70vw] w-[70vw] rounded-full blur-[130px] motion-safe:animate-drift"
        style={{ backgroundImage: blob('ice', 42), opacity: 0.5 * scale }}
      />
      <div
        className="absolute -right-[18%] top-[6%] h-[58vw] w-[58vw] rounded-full blur-[140px] motion-safe:animate-drift-slow"
        style={{ backgroundImage: blob('ndvi', 30), opacity: 0.34 * scale }}
      />
      <div
        className="absolute bottom-[-26%] left-[18%] h-[52vw] w-[52vw] rounded-full blur-[150px] motion-safe:animate-drift"
        style={{ backgroundImage: blob('burn', 26), opacity: 0.3 * scale, animationDelay: '-9s' }}
      />
    </div>
  )
}
