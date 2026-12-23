import { useMemo } from 'react'

function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export function Starfield({ count = 140, seed = 7, className = '' }: { count?: number; seed?: number; className?: string }) {
  const stars = useMemo(() => {
    const rand = seeded(seed)
    return Array.from({ length: count }, (_, i) => ({
      x: rand() * 100,
      y: rand() * 100,
      r: rand() < 0.9 ? 0.6 + rand() * 0.6 : 1.4 + rand() * 0.8,
      o: 0.25 + rand() * 0.6,
      twinkle: i % 9 === 0,
      delay: rand() * 3,
    }))
  }, [count, seed])

  return (
    <svg aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}>
      {stars.map((star, i) => (
        <circle
          key={i}
          cx={`${star.x}%`}
          cy={`${star.y}%`}
          r={star.r}
          fill="var(--color-text)"
          opacity={star.o}
          className={star.twinkle ? 'motion-safe:animate-twinkle' : undefined}
          style={star.twinkle ? { animationDelay: `${star.delay}s` } : undefined}
        />
      ))}
    </svg>
  )
}
