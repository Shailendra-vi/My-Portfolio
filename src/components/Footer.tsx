import { profile } from '../data/profile'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.05]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px rule-fade" />
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.name}
        </p>
        <p className="text-muted/70">Built with React, Tailwind &amp; Motion</p>
        <a href="#home" className="group inline-flex items-center gap-2 transition-colors hover:text-ndvi">
          Back to orbit
          <span aria-hidden="true" className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
            &#8593;
          </span>
        </a>
      </div>
    </footer>
  )
}
