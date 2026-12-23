import { bands } from '../data/profile'
import { SectionHeader } from './SectionHeader'
import { Chip } from './ui/Chip'
import { GlassCard } from './ui/GlassCard'
import { Reveal } from './ui/Reveal'

const all = bands.flatMap((band) => band.items)
const rowOne = bands.slice(0, 3).flatMap((band) => band.items)
const rowTwo = bands.slice(3).flatMap((band) => band.items)

function Marquee({ items, reverse = false, large = false }: { items: string[]; reverse?: boolean; large?: boolean }) {
  const doubled = [...items, ...items]

  return (
    <div className="flex overflow-hidden">
      <div
        className={`flex w-max shrink-0 items-center ${reverse ? 'motion-safe:animate-marquee-rev' : 'motion-safe:animate-marquee'}`}
      >
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center">
            {large ? (
              <span
                className={`px-7 font-display text-[clamp(2.25rem,5.5vw,4.5rem)] font-extrabold leading-none tracking-[-0.03em] font-expanded ${
                  i % 2 === 1 ? 'text-transparent [-webkit-text-stroke:1px_color-mix(in_oklab,var(--color-muted)_75%,transparent)]' : 'text-text'
                }`}
              >
                {item}
              </span>
            ) : (
              <span className="px-5 font-mono text-sm uppercase tracking-[0.2em] text-ice/85">{item}</span>
            )}
            <span className={large ? 'text-xl text-burn/70' : 'text-[10px] text-ndvi/70'}>&#10022;</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader pass="03" tag="Spectral bands" title="Skills" meta={`${bands.length} bands · ${all.length} signals`} />
      </div>

      <div aria-hidden="true" className="mt-16 space-y-6 mask-fade-x">
        <Marquee items={rowOne} large />
        <Marquee items={rowTwo} reverse />
      </div>

      <ul className="mx-auto mt-20 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {bands.map((band, i) => (
          <li key={band.code} className="h-full">
            <Reveal delay={(i % 3) * 0.07} className="h-full">
              <GlassCard
                className="group h-full p-6 hover:-translate-y-1 sm:p-7"
                glow={`radial-gradient(circle, ${band.color}, transparent 68%)`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: `linear-gradient(to right, transparent, ${band.color}, transparent)` }}
                />
                <p className="flex items-center justify-between font-mono text-meta uppercase">
                  <span className="inline-flex items-center gap-2" style={{ color: band.color }}>
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full transition-[box-shadow] duration-500 group-hover:shadow-[0_0_12px_3px_currentColor]"
                      style={{ background: band.color }}
                    />
                    {band.code}
                  </span>
                  <span className="text-muted">{band.wavelength}</span>
                </p>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight font-wide">{band.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {band.items.map((item) => (
                    <li key={item}>
                      <Chip>{item}</Chip>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
