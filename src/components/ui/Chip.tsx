import type { ReactNode } from 'react'

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-void/60 px-2.5 py-1 font-mono text-[11px] tracking-wide text-ice">
      {children}
    </span>
  )
}
