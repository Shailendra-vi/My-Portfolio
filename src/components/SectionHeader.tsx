import { Reveal } from './ui/Reveal'

interface SectionHeaderProps {
  pass: string
  tag: string
  title: string
  meta: string
}

export function SectionHeader({ pass, tag, title, meta }: SectionHeaderProps) {
  return (
    <Reveal>
      <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ice">
            Pass {pass} <span className="text-muted">·</span> {tag}
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight font-expanded sm:text-5xl">{title}</h2>
        </div>
        <p className="hidden shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-muted sm:block">{meta}</p>
      </div>
    </Reveal>
  )
}
