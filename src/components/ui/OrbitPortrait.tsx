interface OrbitPortraitProps {
  src: string
  alt: string
  caption: string
}

const ticks = Array.from({ length: 72 }, (_, i) => i * 5)

export function OrbitPortrait({ src, alt, caption }: OrbitPortraitProps) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]">
      <div
        aria-hidden="true"
        className="absolute inset-[6%] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, color-mix(in oklab, var(--color-ice) 26%, transparent), transparent 70%)',
        }}
      />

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

      <div
        aria-hidden="true"
        className="absolute inset-[15%] rounded-full opacity-[0.22] motion-safe:animate-sweep"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, transparent 300deg, color-mix(in oklab, var(--color-ndvi) 70%, transparent) 358deg, transparent 360deg)',
          maskImage: 'radial-gradient(circle, transparent 52%, #000 54%, #000 100%)',
        }}
      />

      <svg viewBox="0 0 400 400" aria-hidden="true" className="absolute inset-0 h-full w-full">
        <ellipse
          cx="200"
          cy="200"
          rx="196"
          ry="64"
          transform="rotate(-24 200 200)"
          fill="none"
          stroke="var(--color-ice)"
          strokeOpacity="0.4"
          strokeDasharray="3 6"
        />
        <circle cx="200" cy="200" r="168" fill="none" stroke="var(--color-line)" strokeDasharray="2 5" />
        <circle cx="200" cy="200" r="140" fill="none" stroke="var(--color-ndvi)" strokeOpacity="0.3" />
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
        <span className="absolute left-1/2 top-0 block size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-burn shadow-[0_0_24px_8px_color-mix(in_oklab,var(--color-burn)_45%,transparent)]" />
      </div>

      <div className="absolute inset-[18%] overflow-hidden rounded-full border border-white/10 bg-panel shadow-e4">
        <img src={src} alt={alt} width={460} height={460} className="h-full w-full object-cover object-[50%_20%]" />
        <div aria-hidden="true" className="absolute inset-0 rounded-full bg-grain opacity-[0.07] mix-blend-overlay" />
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(130% 100% at 50% 0%, color-mix(in oklab, var(--color-ice) 16%, transparent), transparent 52%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full shadow-[inset_0_1px_0_color-mix(in_oklab,white_18%,transparent),inset_0_-30px_60px_-20px_color-mix(in_oklab,black_80%,transparent)]"
        />
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-[13%]">
        <span className="absolute left-0 top-0 size-5 border-l border-t border-burn/70" />
        <span className="absolute right-0 top-0 size-5 border-r border-t border-burn/70" />
        <span className="absolute bottom-0 left-0 size-5 border-b border-l border-burn/70" />
        <span className="absolute bottom-0 right-0 size-5 border-b border-r border-burn/70" />
      </div>

      <p className="absolute bottom-[4%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-void/70 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ice shadow-e2 backdrop-blur-xl">
        {caption}
      </p>
    </div>
  )
}
