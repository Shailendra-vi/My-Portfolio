import { bands } from '../data/profile'
import { SectionHeader } from './SectionHeader'
import { Chip } from './ui/Chip'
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
                className={`px-6 font-display text-4xl font-extrabold tracking-tight font-expanded sm:text-6xl ${
                  i % 2 === 1 ? 'text-transparent [-webkit-text-stroke:1px_var(--color-muted)]' : 'text-text'
                }`}
              >
                {item}
              </span>
            ) : (
              <span className="px-5 font-mono text-sm uppercase tracking-[0.2em] text-ice">{item}</span>
            )}
            <span className={large ? 'text-2xl text-burn' : 'text-xs text-ndvi'}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader pass="03" tag="Spectral bands" title="Skills" meta={`${bands.length} bands · ${all.length} signals`} />
      </div>

      <div aria-hidden="true" className="mt-14 space-y-5 mask-fade-x">
        <Marquee items={rowOne} large />
        <Marquee items={rowTwo} reverse />
      </div>

      <ul className="mx-auto mt-16 grid max-w-6xl gap-4 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {bands.map((band, i) => (
          <li key={band.code}>
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <article className="relative h-full overflow-hidden rounded-2xl border border-line bg-panel/60 p-6">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ background: band.color }} />
                <p className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
                  <span style={{ color: band.color }}>{band.code}</span>
                  <span className="text-muted">{band.wavelength}</span>
                </p>
                <h3 className="mt-4 font-display text-xl font-bold tracking-tight">{band.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {band.items.map((item) => (
                    <li key={item}>
                      <Chip>{item}</Chip>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
