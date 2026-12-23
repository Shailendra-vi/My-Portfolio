import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { nav, profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { asset } from '../lib/asset'
import { Button } from './ui/Button'

const ids = nav.map((item) => item.id)
const ease = [0.16, 1, 0.3, 1] as const

export function Navbar() {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ease-out-expo ${
        scrolled || open
          ? 'border-b border-white/[0.06] bg-void/70 shadow-[0_1px_0_color-mix(in_oklab,white_5%,transparent),0_12px_40px_-24px_black] backdrop-blur-2xl backdrop-saturate-150'
          : 'border-b border-transparent'
      }`}
    >
      <a
        href="#main"
        className="absolute left-4 top-3 -translate-y-24 rounded-full bg-burn px-4 py-2 font-mono text-xs font-medium text-void transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="group font-display text-xl font-extrabold tracking-tight font-expanded">
          {profile.initials}
          <span aria-hidden="true" className="text-burn transition-opacity group-hover:opacity-60">
            .
          </span>
          <span className="sr-only"> {profile.name}, home</span>
        </a>

        <ul className="hidden items-center gap-0.5 rounded-full border border-white/[0.06] bg-panel/30 p-1 backdrop-blur-xl md:flex">
          {nav.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative block rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                    isActive ? 'text-ndvi' : 'text-muted hover:text-text'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full border border-ndvi/25 bg-ndvi/10"
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex">
            <Button href={asset(profile.resume)} variant="outline" size="sm" external arrow="up">
              Resume
            </Button>
          </span>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
            className="flex size-10 flex-col items-center justify-center gap-1.5 rounded-full border border-white/[0.08] bg-panel/40 backdrop-blur-xl transition-colors hover:border-burn/50 md:hidden"
          >
            <span
              className={`h-px w-4 bg-text transition-transform duration-400 ease-out-expo ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
            />
            <span
              className={`h-px w-4 bg-text transition-transform duration-400 ease-out-expo ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease }}
            className="h-[calc(100svh-4rem)] overflow-hidden border-t border-white/[0.06] bg-void/90 backdrop-blur-2xl md:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-8">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease, delay: 0.06 * i }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline gap-5 border-b border-line/50 py-4 font-display text-h2 font-extrabold font-expanded transition-colors ${
                      active === item.id ? 'text-ndvi' : 'text-text'
                    }`}
                  >
                    <span className="font-mono text-xs font-normal tracking-[0.2em] text-muted">0{i + 1}</span>
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease, delay: 0.38 }}
                className="mt-6"
              >
                <Button href={asset(profile.resume)} variant="primary" size="md" external arrow="up">
                  Resume
                </Button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
