import { useCallback, useState } from 'react'
import { archive, profile, projects, type Project } from '../data/profile'
import { Lightbox } from './Lightbox'
import { ProjectCase } from './ProjectCase'
import { SectionHeader } from './SectionHeader'
import { Reveal } from './ui/Reveal'

const years = projects.map((project) => Number(project.year))

function GithubCard() {
  return (
    <div className="mx-auto mt-28 max-w-6xl px-5 sm:mt-36">
      <Reveal>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group surface-glass spotlight relative flex flex-col items-start justify-between gap-7 overflow-hidden rounded-[1.75rem] p-8 transition-[transform,border-color] duration-500 ease-out-expo hover:-translate-y-1 sm:flex-row sm:items-end sm:p-12"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-60"
            style={{ background: 'radial-gradient(circle, color-mix(in oklab, var(--color-ndvi) 35%, transparent), transparent 70%)' }}
          />
          <div className="relative">
            <p className="font-mono text-meta uppercase text-muted">End of pass</p>
            <p className="mt-5 font-display text-h2 font-extrabold font-expanded">
              More on GitHub
              <span
                aria-hidden="true"
                className="ml-3 inline-block text-ndvi transition-transform duration-500 ease-out-expo group-hover:-translate-y-1.5 group-hover:translate-x-1.5"
              >
                &#8599;
              </span>
            </p>
          </div>
          <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-ice">@{profile.githubHandle}</p>
        </a>
      </Reveal>
    </div>
  )
}

function Archive() {
  return (
    <div className="mx-auto mt-24 max-w-6xl px-5 sm:mt-28">
      <Reveal>
        <h3 className="font-mono text-meta uppercase text-ice">Other signals</h3>
      </Reveal>
      <ul className="mt-7 border-t border-line/70">
        {archive.map((item, i) => (
          <li key={item.name} className="border-b border-line/70">
            <Reveal delay={Math.min(i, 4) * 0.05}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative grid gap-1.5 px-3 py-6 transition-colors duration-500 sm:grid-cols-[230px_1fr_auto] sm:items-center sm:gap-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 origin-left scale-x-0 rounded-xl bg-linear-to-r from-panel/80 to-transparent transition-transform duration-600 ease-out-expo group-hover:scale-x-100"
                />
                <span className="relative font-mono text-sm text-text transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-ndvi">
                  {item.name}
                </span>
                <span className="relative text-sm leading-relaxed text-muted transition-colors group-hover:text-dim">
                  {item.summary}
                </span>
                <span className="relative font-mono text-[11px] uppercase tracking-[0.16em] text-ice/80">
                  {item.stack}{' '}
                  <span aria-hidden="true" className="inline-block transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    &#8599;
                  </span>
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Projects() {
  const [open, setOpen] = useState<{ project: Project; index: number } | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const setIndex = useCallback((index: number) => setOpen((state) => (state ? { ...state, index } : state)), [])

  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          pass="04"
          tag="Captures"
          title="Projects"
          meta={`${projects.length} captures · ${Math.min(...years)}–${Math.max(...years)}`}
        />
      </div>

      <div className="mt-24 space-y-32 sm:mt-28 sm:space-y-44">
        {projects.map((project, i) => (
          <ProjectCase
            key={project.id}
            project={project}
            index={i}
            total={projects.length}
            onOpen={() => setOpen({ project, index: 0 })}
          />
        ))}
      </div>

      <GithubCard />
      <Archive />
      <Lightbox project={open?.project ?? null} index={open?.index ?? 0} onIndex={setIndex} onClose={close} />
    </section>
  )
}
