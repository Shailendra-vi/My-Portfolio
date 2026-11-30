import { motion } from 'motion/react'
import { profile, telemetry } from '../data/profile'
import { useClock } from '../hooks/useClock'
import { asset } from '../lib/asset'
import { OrbitPortrait } from './ui/OrbitPortrait'
import { Starfield } from './ui/Starfield'

const rise = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
}

export function Hero() {
  const time = useClock(profile.timeZone, true)

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
      <div aria-hidden="true" className="absolute inset-0 bg-grid mask-radial opacity-70" />
      <Starfield />
      <div aria-hidden="true" className="absolute -right-48 top-24 size-[560px] rounded-full bg-ice/10 blur-3xl" />
      <div aria-hidden="true" className="absolute -left-40 bottom-0 size-[420px] rounded-full bg-ndvi/5 blur-3xl" />

      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.12, delayChildren: 0.1 }}
        className="relative mx-auto grid w-full max-w-6xl flex-1 items-center gap-14 px-5 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.25fr_1fr] lg:pb-20"
      >
        <div>
          <motion.p
            variants={rise}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ice"
          >
            <span className="inline-flex items-center gap-2 text-ndvi">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-ndvi motion-safe:animate-pulse" />
              Orbit 01
            </span>
            <span>{profile.coords}</span>
            <span>{profile.location}</span>
            <span>
              <time className="tabular-nums">{time}</time> IST
            </span>
          </motion.p>

          <motion.h1
            variants={rise}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="mt-7 font-display text-[clamp(2.6rem,8.6vw,5.4rem)] font-extrabold leading-[0.95] tracking-tight font-expanded"
          >
            <span className="block">{profile.firstName}</span>
            <span className="block text-transparent [-webkit-text-stroke:1.5px_var(--color-text)]">
              {profile.lastName}
              <span className="text-burn [-webkit-text-stroke:0]">.</span>
            </span>
          </motion.h1>

          <motion.p
            variants={rise}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mt-7 font-display text-xl font-bold tracking-tight sm:text-2xl"
          >
            {profile.role} <span className="text-muted">— web, mobile & maps</span>
          </motion.p>

          <motion.p
            variants={rise}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mt-4 max-w-xl text-lg leading-relaxed text-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.div variants={rise} transition={{ duration: 0.6, ease: 'easeOut' }} className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-burn px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-void transition-transform hover:-translate-y-0.5"
            >
              See the work
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href={asset(profile.resume)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-text transition-colors hover:border-ndvi hover:text-ndvi"
            >
              Resume ↗
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 60, damping: 16, delay: 0.3 }}
          className="mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:max-w-none"
        >
          <OrbitPortrait src={asset(profile.avatar)} alt={`Portrait of ${profile.name}`} caption="Ground station · Noida" />
        </motion.div>
      </motion.div>

      <div className="relative border-y border-line bg-deep/70">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-8 gap-y-2 px-5 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          {telemetry.map((item, i) => (
            <li key={item} className="flex items-center gap-2">
              <span className="text-ice">{String(i + 1).padStart(2, '0')}</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
