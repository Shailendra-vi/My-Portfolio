import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { nav, profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { asset } from '../lib/asset'

const ids = nav.map((item) => item.id)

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
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-void/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <a
        href="#main"
        className="absolute left-4 top-3 -translate-y-24 rounded-md bg-burn px-3 py-2 font-mono text-xs font-medium text-void transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="font-display text-xl font-extrabold tracking-tight font-expanded">
          {profile.initials}
          <span aria-hidden="true" className="text-burn">
            .
          </span>
          <span className="sr-only"> {profile.name}, home</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`flex items-center gap-2 rounded-full px-3 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'text-ndvi' : 'text-muted hover:text-text'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full bg-ndvi transition-opacity ${isActive ? 'opacity-100' : 'opacity-0'}`}
                  />
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={asset(profile.resume)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-line px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-text transition-colors hover:border-burn hover:text-burn sm:inline-flex"
          >
            Resume ↗
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
            className="flex size-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line md:hidden"
          >
            <span className={`h-px w-4 bg-text transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
            <span className={`h-px w-4 bg-text transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            <ul className="mx-auto max-w-6xl space-y-1 px-5 py-4">
              {nav.map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline gap-4 rounded-lg px-2 py-3 font-display text-2xl font-bold font-expanded ${
                      active === item.id ? 'text-ndvi' : 'text-text'
                    }`}
                  >
                    <span className="font-mono text-xs font-normal text-muted">0{i + 1}</span>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={asset(profile.resume)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex rounded-full bg-burn px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-void"
                >
                  Resume ↗
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
