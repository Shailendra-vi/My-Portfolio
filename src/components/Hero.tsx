import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { profile, telemetry } from '../data/profile'
import { useClock } from '../hooks/useClock'
import { asset } from '../lib/asset'
import { Aurora } from './ui/Aurora'
import { Button } from './ui/Button'
import { OrbitPortrait } from './ui/OrbitPortrait'
import { SplitText } from './ui/SplitText'
import { Starfield } from './ui/Starfield'

const rise = {
  hidden: { opacity: 0, y: 26, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const ease = [0.16, 1, 0.3, 1] as const

export function Hero() {
  const time = useClock(profile.timeZone, true)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const auroraY = useTransform(scrollYProgress, [0, 1], ['0%', '26%'])
  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '38%'])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  return (
    <section ref={ref} id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16">
      <motion.div style={{ y: auroraY }} className="absolute inset-0">
        <Aurora />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-grid mask-radial opacity-60" />
      <Starfield />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-void via-void/70 to-transparent"
      />

      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.1, delayChildren: 0.05 }}
        style={{ y: copyY, opacity: fade }}
        className="relative mx-auto grid w-full max-w-6xl flex-1 content-center items-center gap-x-14 gap-y-10 px-5 pb-20 pt-10 md:pt-14 lg:grid-cols-[1.12fr_0.88fr]"
      >
        <div className="lg:col-span-2">
          <motion.div
            variants={rise}
            transition={{ duration: 0.8, ease }}
            className="inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-full border border-line/70 bg-panel/35 px-4 py-2 font-mono text-meta uppercase text-ice backdrop-blur-md"
          >
            <span className="inline-flex items-center gap-2 text-ndvi">
              <span aria-hidden="true" className="relative flex size-1.5">
                <span className="absolute inline-flex size-full rounded-full bg-ndvi opacity-70 motion-safe:animate-ping" />
                <span className="relative inline-flex size-1.5 rounded-full bg-ndvi" />
              </span>
              Orbit 01
            </span>
            <span className="hidden sm:inline">{profile.coords}</span>
            <span>{profile.location}</span>
            <span>
              <time className="tabular-nums">{time}</time> IST
            </span>
          </motion.div>

          <h1 className="mt-8 font-display text-display font-extrabold font-expanded">
            <motion.span variants={rise} transition={{ duration: 0.9, ease }} className="block">
              <SplitText text={profile.firstName} delay={0.25} />
            </motion.span>
            <motion.span
              variants={rise}
              transition={{ duration: 0.9, ease }}
              className="block text-stroked [text-shadow:0_0_80px_color-mix(in_oklab,var(--color-ndvi)_26%,transparent)]"
            >
              {profile.lastName}
              <span className="text-burn [-webkit-text-stroke:0] [text-shadow:0_0_40px_var(--color-burn)]">.</span>
            </motion.span>
          </h1>

        </div>

        <div>
          <motion.p
            variants={rise}
            transition={{ duration: 0.8, ease }}
            className="font-display text-h3 font-bold font-wide"
          >
            {profile.role} <span className="text-muted">&mdash; web, mobile &amp; maps</span>
          </motion.p>

          <motion.p
            variants={rise}
            transition={{ duration: 0.8, ease }}
            className="mt-5 max-w-xl text-lede text-dim"
          >
            {profile.intro}
          </motion.p>

          <motion.div variants={rise} transition={{ duration: 0.8, ease }} className="mt-10 flex flex-wrap gap-3">
            <Button href="#projects" variant="primary" size="lg" arrow="right" magnetic>
              See the work
            </Button>
            <Button href={asset(profile.resume)} variant="outline" size="lg" external arrow="up">
              Resume
            </Button>
          </motion.div>
        </div>

        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, scale: 0.92, filter: 'blur(14px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.3, ease, delay: 0.3 }}
          className="mx-auto w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[340px] lg:justify-self-end"
        >
          <OrbitPortrait src={asset(profile.avatar)} alt={`Portrait of ${profile.name}`} caption="Ground station &middot; Noida" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease, delay: 0.9 }}
        className="relative border-t border-line/70 bg-abyss/50 backdrop-blur-xl"
      >
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-3 px-5 py-5 font-mono text-meta uppercase text-muted">
          {telemetry.map((item, i) => (
            <li key={item} className="flex items-center gap-2.5">
              <span className="text-ice/70">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-dim">{item}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
