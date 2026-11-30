import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useCallback, useLayoutEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react'
import { archive, profile, projects, type Project } from '../data/profile'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { Lightbox } from './Lightbox'
import { ProjectCard } from './ProjectCard'
import { SectionHeader } from './SectionHeader'
import { Reveal } from './ui/Reveal'

const header = (
  <SectionHeader
    pass="04"
    tag="Captures"
    title="Projects"
    meta={`${projects.length} captures · ${Math.min(...projects.map((p) => Number(p.year)))}–${Math.max(
      ...projects.map((p) => Number(p.year)),
    )}`}
  />
)

const gutter = 'max(1.25rem, calc((100vw - 72rem) / 2 + 1.25rem))'

function GithubCard() {
  return (
    <a
      data-card
      href={profile.github}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex w-[70vw] max-w-[320px] shrink-0 snap-center flex-col justify-between rounded-2xl border border-dashed border-line p-7 transition-colors hover:border-ndvi lg:w-[320px]"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">End of pass</p>
      <div>
        <p className="font-display text-3xl font-extrabold tracking-tight font-expanded">
          More on GitHub
          <span aria-hidden="true" className="ml-2 inline-block text-ndvi transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">
            ↗
          </span>
        </p>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-ice">@{profile.githubHandle}</p>
      </div>
    </a>
  )
}

function PinnedTrack({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const measure = () => setDistance(Math.max(0, track.scrollWidth - document.documentElement.clientWidth))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })

  const followFocus = (event: FocusEvent<HTMLDivElement>) => {
    const card = (event.target as HTMLElement).closest<HTMLElement>('[data-card]')
    const section = sectionRef.current
    if (!card || !section) return
    if (viewportRef.current) viewportRef.current.scrollLeft = 0
    const ratio = distance > 0 ? Math.min(1, Math.max(0, (card.offsetLeft - 40) / distance)) : 0
    const top = section.getBoundingClientRect().top + window.scrollY + ratio * distance
    window.scrollTo({ top, behavior: 'auto' })
  }

  return (
    <div ref={sectionRef} className="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div ref={viewportRef} className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16">
        <div className="mx-auto w-full max-w-6xl px-5">{header}</div>
        <motion.div
          ref={trackRef}
          style={{ x, paddingLeft: gutter, paddingRight: gutter }}
          onFocus={followFocus}
          className="relative mt-10 flex w-max items-stretch gap-8"
        >
          {children}
        </motion.div>
        <div className="mx-auto mt-8 flex w-full max-w-6xl items-center gap-6 px-5">
          <div className="relative h-px flex-1 bg-line">
            <motion.div style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-ndvi" />
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Scroll to pan →</p>
        </div>
      </div>
    </div>
  )
}

function CarouselTrack({ children }: { children: ReactNode }) {
  return (
    <div className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">{header}</div>
      <div
        role="region"
        aria-label="Projects, scroll sideways"
        tabIndex={0}
        className="mt-12 flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto px-5 pb-6 [scrollbar-color:var(--color-line)_transparent] [scrollbar-width:thin]"
      >
        {children}
      </div>
    </div>
  )
}

function Archive() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-10 sm:pb-28">
      <Reveal>
        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ice">Other signals</h3>
      </Reveal>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {archive.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-1.5 px-2 py-5 transition-colors hover:bg-panel/50 sm:grid-cols-[220px_1fr_auto] sm:items-center sm:gap-8"
            >
              <span className="font-mono text-sm text-text transition-colors group-hover:text-ndvi">{item.name}</span>
              <span className="text-sm text-muted">{item.summary}</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ice">
                {item.stack} <span aria-hidden="true">↗</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Projects() {
  const wide = useMediaQuery('(min-width: 64rem)')
  const reduce = useReducedMotion()
  const [open, setOpen] = useState<{ project: Project; index: number } | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const setIndex = useCallback((index: number) => setOpen((state) => (state ? { ...state, index } : state)), [])

  const cards = (
    <>
      {projects.map((project, i) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={i}
          total={projects.length}
          onOpen={() => setOpen({ project, index: 0 })}
        />
      ))}
      <GithubCard />
    </>
  )

  const Track = wide && !reduce ? PinnedTrack : CarouselTrack

  return (
    <section id="projects" className="relative">
      <Track>{cards}</Track>
      <Archive />
      <Lightbox project={open?.project ?? null} index={open?.index ?? 0} onIndex={setIndex} onClose={close} />
    </section>
  )
}
