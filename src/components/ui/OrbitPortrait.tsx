interface OrbitPortraitProps {
  src: string
  alt: string
  caption: string
}

const ticks = Array.from({ length: 72 }, (_, i) => i * 5)

export function OrbitPortrait({ src, alt, caption }: OrbitPortraitProps) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]">
      <svg viewBox="0 0 400 400" aria-hidden="true" className="absolute inset-0 h-full w-full motion-safe:animate-orbit-rev">
        <circle cx="200" cy="200" r="196" fill="none" stroke="var(--color-line)" strokeWidth="1" />
        {ticks.map((deg) => (
          <line
            key={deg}
            x1="200"
            y1="4"
            x2="200"
            y2={deg % 30 === 0 ? 18 : 10}
            stroke={deg % 90 === 0 ? 'var(--color-ice)' : 'var(--color-line)'}
            strokeWidth={deg % 30 === 0 ? 1.5 : 1}
            transform={`rotate(${deg} 200 200)`}
          />
        ))}
      </svg>

      <svg viewBox="0 0 400 400" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <ellipse
          cx="200"
          cy="200"
          rx="196"
          ry="64"
          transform="rotate(-24 200 200)"
          fill="none"
          stroke="var(--color-ice)"
          strokeOpacity="0.45"
          strokeDasharray="3 6"
        />
        <circle cx="200" cy="200" r="168" fill="none" stroke="var(--color-line)" strokeDasharray="2 5" />
        <circle cx="200" cy="200" r="140" fill="none" stroke="var(--color-ndvi)" strokeOpacity="0.35" />
        <circle cx="371" cy="125" r="4" fill="var(--color-ndvi)" />
        <text x="200" y="40" textAnchor="middle" fill="var(--color-ice)" fontFamily="IBM Plex Mono, monospace" fontSize="11" letterSpacing="2">
          N
        </text>
        <text x="30" y="204" fill="var(--color-muted)" fontFamily="IBM Plex Mono, monospace" fontSize="9">
          W
        </text>
        <text x="364" y="204" fill="var(--color-muted)" fontFamily="IBM Plex Mono, monospace" fontSize="9">
          E
        </text>
      </svg>

      <div aria-hidden="true" className="absolute inset-[8%] motion-safe:animate-orbit-fast">
        <span className="absolute left-1/2 top-0 block size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-burn shadow-[0_0_18px_5px_rgba(255,138,61,0.55)]" />
      </div>

      <div className="absolute inset-[18%] overflow-hidden rounded-full border border-line bg-panel">
        <img src={src} alt={alt} width={460} height={460} className="h-full w-full object-cover object-[50%_20%]" />
        <div aria-hidden="true" className="absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(11,18,32,0.75)]" />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-[13%]">
        <span className="absolute left-0 top-0 size-5 border-l-2 border-t-2 border-burn/80" />
        <span className="absolute right-0 top-0 size-5 border-r-2 border-t-2 border-burn/80" />
        <span className="absolute bottom-0 left-0 size-5 border-b-2 border-l-2 border-burn/80" />
        <span className="absolute bottom-0 right-0 size-5 border-b-2 border-r-2 border-burn/80" />
      </div>

      <p className="absolute bottom-[6%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-void/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ice backdrop-blur">
        {caption}
      </p>
    </div>
  )
}
