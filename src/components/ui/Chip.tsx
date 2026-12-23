import type { ReactNode } from 'react'

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line/80 bg-void/50 px-2.5 py-1 font-mono text-[11px] text-ice/90 transition-[color,border-color,transform] duration-300 ease-out-expo hover:-translate-y-px hover:border-ice/50 hover:text-ice">
      {children}
    </span>
  )
}
