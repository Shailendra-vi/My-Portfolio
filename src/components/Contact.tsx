import { profile } from '../data/profile'
import { useClock } from '../hooks/useClock'
import { asset } from '../lib/asset'
import { SectionHeader } from './SectionHeader'
import { Aurora } from './ui/Aurora'
import { GlassCard } from './ui/GlassCard'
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
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.05] bg-abyss/70 py-28 sm:py-36">
      <Aurora intensity="soft" />
      <Starfield count={90} seed={21} />

      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/2 hidden size-[680px] -translate-y-1/2 md:block">
        {[0, 1, 2].map((ring) => (
          <span
            key={ring}
            className="absolute inset-0 rounded-full border border-ice/30 motion-safe:animate-signal"
            style={{ animationDelay: `${ring * 1.15}s` }}
          />
        ))}
        <span className="absolute inset-[30%] rounded-full border border-line/70" />
        <span className="absolute inset-[42%] rounded-full border border-dashed border-line/70" />
        <span className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-burn shadow-[0_0_30px_10px_color-mix(in_oklab,var(--color-burn)_40%,transparent)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeader pass="05" tag="Downlink" title="Contact" meta="Channel open" />

        <Reveal className="mt-16 max-w-3xl">
          <h3 className="font-display text-h1 font-extrabold font-expanded">
            Have something to build?{' '}
            <span className="bg-linear-to-br from-ndvi via-ice to-ndvi bg-clip-text text-transparent">Open a channel.</span>
          </h3>
          <p className="mt-7 max-w-xl text-lede text-dim">
            Whether it’s a product, a role or a map that needs building, send a message. Email reaches me fastest.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-12 inline-flex flex-wrap items-center gap-3 font-display text-h3 font-bold tracking-tight font-wide"
          >
            <span className="relative break-all transition-colors duration-500 group-hover:text-burn">
              {profile.email}
              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-0 h-0.5 w-full origin-left bg-linear-to-r from-burn via-ndvi to-ice transition-transform duration-700 ease-out-expo group-hover:scale-x-0"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-0 h-0.5 w-full origin-right scale-x-0 bg-burn transition-transform delay-200 duration-700 ease-out-expo group-hover:origin-left group-hover:scale-x-100"
              />
            </span>
            <span
              aria-hidden="true"
              className="text-burn transition-transform duration-500 ease-out-expo group-hover:-translate-y-1.5 group-hover:translate-x-1.5"
            >
              &#8599;
            </span>
          </a>
        </Reveal>

        <ul className="mt-20 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel, i) => (
            <li key={channel.label}>
              <Reveal delay={i * 0.07}>
                <GlassCard className="group hover:-translate-y-1">
                  <a
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className="flex items-center justify-between gap-4 p-5 sm:p-6"
                  >
                    <span>
                      <span className="block font-mono text-meta uppercase text-muted">{channel.label}</span>
                      <span className="mt-2 block font-semibold text-text transition-colors group-hover:text-ndvi">
                        {channel.value}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-ndvi transition-transform duration-500 ease-out-expo group-hover:-translate-y-1 group-hover:translate-x-1"
                    >
                      &#8599;
                    </span>
                  </a>
                </GlassCard>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-16 flex flex-wrap items-center gap-2.5 font-mono text-meta uppercase text-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-ndvi motion-safe:animate-pulse" />
          Ground station · {profile.location} · <time className="tabular-nums">{time}</time> IST (UTC+5:30)
        </p>
      </div>
    </section>
  )
}
