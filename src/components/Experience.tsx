import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef } from 'react'
import { experience } from '../data/profile'
import { SectionHeader } from './SectionHeader'
import { Chip } from './ui/Chip'
import { GlassCard } from './ui/GlassCard'
import { Reveal } from './ui/Reveal'

export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const headY = useTransform(scaleY, (value) => `${value * 100}%`)

  return (
    <section id="experience" className="relative overflow-hidden border-y border-white/[0.05] bg-abyss/70 py-28 sm:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-fine opacity-[0.35] mask-fade-b"
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeader pass="02" tag="Ground track" title="Experience" meta="2023 → 2026" />

        <div ref={trackRef} className="relative mt-16 pl-9 sm:pl-14">
          <div aria-hidden="true" className="absolute bottom-0 left-2 top-2 w-px bg-line/70 sm:left-3" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute bottom-0 left-2 top-2 w-px origin-top bg-linear-to-b from-burn via-ndvi to-ice shadow-[0_0_12px_color-mix(in_oklab,var(--color-ndvi)_55%,transparent)] sm:left-3"
          />
          <motion.span
            aria-hidden="true"
            style={{ top: headY }}
            className="absolute left-2 size-1.5 -translate-x-[2.5px] rounded-full bg-ice shadow-[0_0_16px_6px_color-mix(in_oklab,var(--color-ice)_45%,transparent)] sm:left-3"
          />

          <ol className="space-y-24">
            {experience.map((role) => (
              <li key={role.company} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-9 top-1.5 flex size-[17px] items-center justify-center rounded-full border border-burn/70 bg-void shadow-[0_0_0_4px_var(--color-void),0_0_22px_color-mix(in_oklab,var(--color-burn)_40%,transparent)] sm:-left-14 sm:size-[25px]"
                >
                  <span className="size-1.5 rounded-full bg-burn sm:size-2" />
                </span>

                <Reveal>
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                    <div>
                      <h3 className="font-display text-h3 font-bold font-wide">{role.title}</h3>
                      <p className="mt-2.5 text-lg">
                        <span className="font-semibold text-ndvi">{role.company}</span>
                        <span className="text-muted"> · {role.place}</span>
                      </p>
                    </div>
                    <p className="rounded-full border border-white/[0.07] bg-panel/40 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ice backdrop-blur-md">
                      {role.period}
                    </p>
                  </div>
                </Reveal>

                <div className={`mt-9 gap-5 ${role.groups.length > 1 ? 'md:columns-2' : ''}`}>
                  {role.groups.map((group, gi) => (
                    <Reveal key={group.title} delay={(gi % 2) * 0.08} className="mb-5 break-inside-avoid">
                      <GlassCard as="article" className="group p-6 hover:-translate-y-1 sm:p-7">
                        <h4 className="font-mono text-meta uppercase text-muted">
                          <span className="text-burn">{String(gi + 1).padStart(2, '0')}</span> / {group.title}
                        </h4>
                        <ul className="mt-5 space-y-3.5">
                          {group.points.map((point) => (
                            <li key={point} className="flex gap-3.5 text-[15px] leading-[1.68] text-dim">
                              <span aria-hidden="true" className="mt-[0.7em] h-px w-3.5 shrink-0 bg-ice/70" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                          {group.stack.map((tech) => (
                            <li key={tech}>
                              <Chip>{tech}</Chip>
                            </li>
                          ))}
                        </ul>
                      </GlassCard>
                    </Reveal>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
