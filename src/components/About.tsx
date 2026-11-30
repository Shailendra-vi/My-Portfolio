import { about, profile } from '../data/profile'
import { SectionHeader } from './SectionHeader'
import { Reveal } from './ui/Reveal'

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
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader pass="01" tag="Mission brief" title="About" meta={profile.coords} />

        <div className="mt-14 grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <Reveal className="space-y-6">
            {about.paragraphs.map((paragraph, i) => (
              <p key={i} className={i === 0 ? 'text-xl leading-relaxed text-text' : 'text-lg leading-relaxed text-text/75'}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <aside aria-label="Quick facts" className="relative rounded-2xl border border-line bg-panel/60 p-6">
              <span aria-hidden="true" className="absolute -left-px -top-px size-4 rounded-tl-2xl border-l-2 border-t-2 border-burn" />
              <span aria-hidden="true" className="absolute -bottom-px -right-px size-4 rounded-br-2xl border-b-2 border-r-2 border-burn" />
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ice">Station log</p>
              <dl className="mt-5 divide-y divide-line">
                {facts.map((fact) => (
                  <div key={fact.label} className="grid grid-cols-[96px_1fr] gap-4 py-4 first:pt-0 last:pb-0">
                    <dt className="pt-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{fact.label}</dt>
                    <dd>
                      <span className="font-semibold text-text">{fact.value}</span>
                      {fact.note && <span className="mt-1 block text-sm text-muted">{fact.note}</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ul className="mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-line lg:grid-cols-4">
            {about.stats.map((stat, i) => (
              <li
                key={stat.label}
                className={`bg-panel/40 p-6 sm:p-8 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i > 1 ? 'border-t border-line lg:border-t-0' : ''} ${
                  i === 2 ? 'lg:border-l' : ''
                }`}
              >
                <p className="font-display text-4xl font-extrabold tracking-tight font-expanded sm:text-5xl">
                  {stat.value.replace('+', '')}
                  {stat.value.includes('+') && <span className="text-burn">+</span>}
                </p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{stat.label}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
