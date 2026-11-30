import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { experience } from '../data/profile'
import { SectionHeader } from './SectionHeader'
import { Chip } from './ui/Chip'
import { Reveal } from './ui/Reveal'

export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 75%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <section id="experience" className="relative border-y border-line bg-deep/60 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader pass="02" tag="Ground track" title="Experience" meta="2023 → 2026" />

        <div ref={trackRef} className="relative mt-14 pl-9 sm:pl-14">
          <div aria-hidden="true" className="absolute bottom-0 left-2 top-2 w-px bg-line sm:left-3" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute bottom-0 left-2 top-2 w-px origin-top bg-linear-to-b from-burn via-ndvi to-ice sm:left-3"
          />

          <ol className="space-y-20">
            {experience.map((role) => (
              <li key={role.company} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-9 top-1.5 flex size-[17px] items-center justify-center rounded-full border border-burn bg-void sm:-left-14 sm:size-[25px]"
                >
                  <span className="size-1.5 rounded-full bg-burn sm:size-2" />
                </span>

                <Reveal>
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{role.title}</h3>
                      <p className="mt-2 text-lg">
                        <span className="font-semibold text-ndvi">{role.company}</span>
                        <span className="text-muted"> · {role.place}</span>
                      </p>
                    </div>
                    <p className="rounded-full border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ice">
                      {role.period}
                    </p>
                  </div>
                </Reveal>

                <div className={`mt-8 gap-4 ${role.groups.length > 1 ? 'md:columns-2' : ''}`}>
                  {role.groups.map((group, gi) => (
                      <Reveal key={group.title} delay={(gi % 2) * 0.08} className="mb-4 break-inside-avoid">
                        <article className="rounded-2xl border border-line bg-panel/60 p-6 transition-colors hover:border-ice/40">
                          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                            <span className="text-burn">{String(gi + 1).padStart(2, '0')}</span> / {group.title}
                          </h4>
                          <ul className="mt-4 space-y-3">
                            {group.points.map((point) => (
                              <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-text/85">
                                <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-ice" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                          <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                            {group.stack.map((tech) => (
                              <li key={tech}>
                                <Chip>{tech}</Chip>
                              </li>
                            ))}
                          </ul>
                        </article>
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
