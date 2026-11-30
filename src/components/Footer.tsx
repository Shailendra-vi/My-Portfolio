import { profile } from '../data/profile'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.name}
        </p>
        <p>Built with React, Tailwind & Motion</p>
        <a href="#home" className="transition-colors hover:text-ndvi">
          Back to orbit ↑
        </a>
      </div>
    </footer>
  )
}
