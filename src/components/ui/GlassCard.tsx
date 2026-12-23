import type { ElementType, ReactNode } from 'react'
import { useSpotlight } from '../../hooks/useSpotlight'

interface GlassCardProps {
  children: ReactNode
  as?: ElementType
  className?: string
  ticks?: boolean
  glow?: string
  id?: string
  'aria-labelledby'?: string
  'aria-label'?: string
}

export function GlassCard({ children, as, className = '', ticks = false, glow, ...rest }: GlassCardProps) {
  const Tag = as ?? 'div'
  const onPointerMove = useSpotlight()

  return (
    <Tag
      {...rest}
      onPointerMove={onPointerMove}
      className={`surface-glass spotlight relative overflow-hidden rounded-3xl ${className}`}
    >
      {glow && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-40 w-[70%] -translate-x-1/2 rounded-full opacity-0 blur-3xl transition-opacity duration-700 ease-out-expo group-hover:opacity-60"
          style={{ background: glow }}
        />
      )}
      {ticks && (
        <>
          <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 size-3 border-l border-t border-burn/70" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 size-3 border-b border-r border-burn/40" />
        </>
      )}
      {children}
    </Tag>
  )
}
