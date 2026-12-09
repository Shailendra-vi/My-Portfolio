import { profile } from '../data/profile'
import { useClock } from '../hooks/useClock'
import { asset } from '../lib/asset'
import { SectionHeader } from './SectionHeader'
import { Reveal } from './ui/Reveal'
import { Starfield } from './ui/Starfield'

const channels = [
  { label: 'LinkedIn', value: `in/${profile.linkedinHandle}`, href: profile.linkedin, external: true },
  { label: 'GitHub', value: `@${profile.githubHandle}`, href: profile.github, external: true },
  { label: 'LeetCode', value: `u/${profile.leetcodeHandle}`, href: profile.leetcode, external: true },
  { label: 'Resume', value: 'Download PDF', href: asset(profile.resume), external: true },
]

export function Contact() {
  const time = useClock(profile.timeZone)

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line bg-deep/60 py-24 sm:py-32">
      <Starfield count={90} seed={21} />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/2 hidden size-[680px] -translate-y-1/2 md:block">
        {[0, 1, 2].map((ring) => (
          <span
            key={ring}
            className="absolute inset-0 rounded-full border border-ice/40 motion-safe:animate-signal"
            style={{ animationDelay: `${ring}s` }}
          />
        ))}
        <span className="absolute inset-[30%] rounded-full border border-line" />
        <span className="absolute inset-[42%] rounded-full border border-dashed border-line" />
        <span className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-burn shadow-[0_0_24px_6px_rgba(255,138,61,0.5)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeader pass="05" tag="Downlink" title="Contact" meta="Channel open" />

        <Reveal className="mt-14 max-w-3xl">
          <h3 className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight font-expanded sm:text-6xl">
            Have something to build? <span className="text-ndvi">Open a channel.</span>
          </h3>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Whether it’s a product, a role or a map that needs building, send a message. Email reaches me fastest.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-10 inline-flex items-center gap-3 break-all font-display text-xl font-bold tracking-tight sm:text-3xl lg:text-4xl"
          >
            <span className="underline decoration-burn decoration-2 underline-offset-[10px] transition-colors group-hover:text-burn">
              {profile.email}
            </span>
            <span aria-hidden="true" className="text-burn transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </Reveal>

        <ul className="mt-14 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel, i) => (
            <li key={channel.label}>
              <Reveal delay={i * 0.06}>
                <a
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between rounded-2xl border border-line bg-panel/70 p-5 backdrop-blur transition hover:-translate-y-0.5 hover:border-ndvi"
                >
                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{channel.label}</span>
                    <span className="mt-1.5 block font-semibold text-text">{channel.value}</span>
                  </span>
                  <span aria-hidden="true" className="text-ndvi transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-12 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Ground station · {profile.location} · <time className="tabular-nums">{time}</time> IST (UTC+5:30)
        </p>
      </div>
    </section>
  )
}
