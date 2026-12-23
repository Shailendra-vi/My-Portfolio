import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import type { Project } from '../data/profile'
import { DeviceFrame } from './DeviceFrame'
import { Button } from './ui/Button'
import { Chip } from './ui/Chip'
import { Reveal } from './ui/Reveal'

interface ProjectCaseProps {
  project: Project
  index: number
  total: number
  onOpen: () => void
}

export function ProjectCase({ project, index, total, onOpen }: ProjectCaseProps) {
  const ref = useRef<HTMLElement>(null)
  const number = String(index + 1).padStart(2, '0')
  const flipped = index % 2 === 1

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['7%', '-7%'])
  const scale = useTransform(scrollYProgress, [0, 0.42], [0.93, 1])

  return (
    <article
      ref={ref}
      aria-labelledby={`project-${project.id}`}
      className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-10 select-none font-display text-[clamp(7rem,17vw,15rem)] font-extrabold leading-none tracking-tighter text-transparent font-expanded [-webkit-text-stroke:1px_color-mix(in_oklab,var(--color-line-strong)_60%,transparent)] lg:-top-16 ${
          flipped ? 'right-4' : 'left-4'
        }`}
      >
        {number}
      </span>

      <motion.div style={{ y, scale }} className={`relative ${flipped ? 'lg:order-2' : ''}`}>
        <div className="surface-sunken relative overflow-hidden rounded-[1.75rem] px-5 py-10 sm:px-10 sm:py-14 lg:py-16">
          <div aria-hidden="true" className="absolute inset-0 bg-grid-fine opacity-40" />
          <div
            aria-hidden="true"
            className="absolute -top-1/3 left-1/2 h-[70%] w-[80%] -translate-x-1/2 rounded-full blur-[90px]"
            style={{
              background: 'radial-gradient(circle, color-mix(in oklab, var(--color-ice) 22%, transparent), transparent 70%)',
            }}
          />
          <div className="relative">
            <DeviceFrame frame={project.frame} name={project.name} screenshots={project.screenshots} onOpen={onOpen} />
          </div>
        </div>
      </motion.div>

      <div className={`relative ${flipped ? 'lg:order-1' : ''}`}>
        <div className="lg:sticky lg:top-28">
          <Reveal direction={flipped ? 'right' : 'left'}>
            <p className="flex items-center gap-3 font-mono text-meta uppercase text-muted">
              <span className="text-burn">Capture {number}</span>
              <span className="h-px w-8 bg-line" aria-hidden="true" />
              <span>
                {project.year} · {project.frame === 'phone' ? 'Mobile' : 'Web'}
              </span>
            </p>

            <h3 id={`project-${project.id}`} className="mt-6 font-display text-h2 font-extrabold font-expanded">
              {project.name}
            </h3>
            <p className="mt-2.5 font-display text-lg font-semibold tracking-tight text-ndvi">{project.kind}</p>
            <p className="mt-6 max-w-lg text-[1.0625rem] leading-[1.72] text-dim">{project.summary}</p>

            <ul aria-label="Technologies" className="mt-7 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Chip>{tech}</Chip>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              {project.live && (
                <Button href={project.live} variant="primary" size="md" external arrow="up" srSuffix={`of ${project.name}`}>
                  Live site
                </Button>
              )}
              {project.code.map((link) => (
                <Button
                  key={link.href}
                  href={link.href}
                  variant="outline"
                  size="md"
                  external
                  arrow="up"
                  srSuffix={`source of ${project.name} on GitHub`}
                >
                  {link.label}
                </Button>
              ))}
            </div>

            <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-muted/70">
              {number} / {String(total).padStart(2, '0')}
            </p>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
