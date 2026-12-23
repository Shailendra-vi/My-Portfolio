import { about, profile } from '../data/profile'
import { SectionHeader } from './SectionHeader'
import { Counter } from './ui/Counter'
import { GlassCard } from './ui/GlassCard'
import { Reveal } from './ui/Reveal'

function StatValue({ value }: { value: string }) {
  const parts = /^(\D*)(\d+)(.*)$/.exec(value)
  if (!parts) return <>{value}</>
  const [, prefix, digits, suffix] = parts

  return (
    <>
      {prefix && <span className="text-muted">{prefix}</span>}
      <Counter value={Number(digits)} />
      {suffix && <span className="text-burn">{suffix}</span>}
    </>
  )
}

export function About() {
  const facts = [
    { label: 'Based in', value: profile.location },
    { label: 'Education', value: `${about.education.degree}`, note: `${about.education.school} · ${about.education.years}` },
    {
      label: 'Certified',
      value: about.certifications.map((cert) => cert.code).join(' · '),
      note: about.certifications.map((cert) => cert.name).join(', '),
    },
    { label: 'Focus', value: 'Web · Mobile · Geospatial' },
  ]

  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px rule-fade"
      />
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader pass="01" tag="Mission brief" title="About" meta={profile.coords} />

        <div className="mt-16 grid gap-14 md:grid-cols-[1.45fr_1fr] md:gap-12">
          <div className="space-y-7">
            {about.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={i === 0 ? 'text-lede text-text' : 'text-[1.0625rem] leading-[1.75] text-dim'}>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12} direction="left">
            <GlassCard as="aside" aria-label="Quick facts" ticks className="group p-7">
              <p className="font-mono text-meta uppercase text-ice">Station log</p>
              <dl className="mt-6 divide-y divide-line/70">
                {facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-[88px_1fr] gap-4 py-4 first:pt-0 last:pb-0">
                    <dt className="pt-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{fact.label}</dt>
                    <dd>
                      <span className="font-semibold text-text">{fact.value}</span>
                      {fact.note && <span className="mt-1 block text-sm leading-relaxed text-muted">{fact.note}</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </GlassCard>
          </Reveal>
        </div>

        <ul className="mt-20 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {about.stats.map((stat, i) => (
            <li key={stat.label} className="h-full">
              <Reveal delay={i * 0.08} className="h-full">
                <GlassCard className="group flex h-full flex-col justify-between p-6 hover:-translate-y-1 sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-ice/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <p className="font-display text-[clamp(2.5rem,5vw,3.75rem)] font-extrabold leading-none tracking-tight font-expanded">
                    <StatValue value={stat.value} />
                  </p>
                  <p className="mt-5 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-muted">{stat.label}</p>
                </GlassCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
