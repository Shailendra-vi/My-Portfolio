import type { Project } from '../data/profile'
import { DeviceFrame } from './DeviceFrame'
import { Chip } from './ui/Chip'

interface ProjectCardProps {
  project: Project
  index: number
  total: number
  onOpen: () => void
}

export function ProjectCard({ project, index, total, onOpen }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <article
      data-card
      aria-labelledby={`project-${project.id}`}
      className="relative grid w-[86vw] max-w-[920px] shrink-0 snap-center gap-7 rounded-2xl border border-line bg-panel/70 p-5 sm:p-7 lg:w-[880px] lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-10"
    >
      <span aria-hidden="true" className="absolute -left-px -top-px size-4 rounded-tl-2xl border-l-2 border-t-2 border-burn/80" />

      <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-xl border border-line/60 bg-void/70 px-4 py-6 sm:px-8 lg:h-[340px]">
        <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-40" />
        <div className="relative w-full">
          <DeviceFrame frame={project.frame} name={project.name} screenshots={project.screenshots} onOpen={onOpen} />
        </div>
      </div>

      <div className="flex flex-col">
        <p className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <span>
            <span className="text-burn">Capture {number}</span> / {String(total).padStart(2, '0')}
          </span>
          <span>
            {project.year} · {project.frame === 'phone' ? 'Mobile' : 'Web'}
          </span>
        </p>
        <h3 id={`project-${project.id}`} className="mt-4 font-display text-3xl font-extrabold tracking-tight font-expanded sm:text-4xl">
          {project.name}
        </h3>
        <p className="mt-1.5 font-semibold text-ndvi">{project.kind}</p>
        <p className="mt-4 leading-relaxed text-text/80">{project.summary}</p>
        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Chip>{tech}</Chip>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-burn px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-void transition-transform hover:-translate-y-0.5"
            >
              Live site
              <span className="sr-only">of {project.name}</span>
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.code.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-text transition-colors hover:border-ndvi hover:text-ndvi"
            >
              {link.label}
              <span className="sr-only">source of {project.name} on GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  )
}
