import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { useMagnetic } from '../../hooks/useMagnetic'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: Variant
  size?: Size
  external?: boolean
  arrow?: 'right' | 'up'
  magnetic?: boolean
  className?: string
  srSuffix?: string
  ariaLabel?: string
}

const base =
  'group/btn relative inline-flex select-none items-center justify-center gap-2 overflow-hidden rounded-full font-mono font-medium uppercase will-change-transform transition-[color,background-color,border-color,box-shadow] duration-500 ease-out-expo'

const variants: Record<Variant, string> = {
  primary: 'bg-burn text-void shadow-e2 hover:shadow-e3',
  outline:
    'border border-line/90 bg-panel/30 text-text backdrop-blur-md hover:border-ndvi/60 hover:bg-panel/60 hover:text-ndvi',
  ghost: 'text-dim hover:text-text',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-[11px] tracking-[0.16em]',
  md: 'px-6 py-3 text-xs tracking-[0.16em]',
  lg: 'px-8 py-4 text-sm tracking-[0.14em]',
}

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  external = false,
  arrow,
  magnetic = false,
  className = '',
  srSuffix,
  ariaLabel,
}: ButtonProps) {
  const { x, y, onPointerMove, onPointerLeave } = useMagnetic(0.28)
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  const inner = (
    <>
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/35 to-transparent transition-transform duration-[900ms] ease-out-expo group-hover/btn:translate-x-full"
        />
      )}
      <span className="relative">{children}</span>
      {srSuffix && <span className="sr-only">{srSuffix}</span>}
      {arrow === 'right' && (
        <span aria-hidden="true" className="relative transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-1">
          &#8594;
        </span>
      )}
      {arrow === 'up' && (
        <span
          aria-hidden="true"
          className="relative transition-transform duration-500 ease-out-expo group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
        >
          &#8599;
        </span>
      )}
    </>
  )

  const motionProps = magnetic
    ? { style: { x, y }, onPointerMove, onPointerLeave }
    : { whileHover: { y: -2 }, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const } }

  if (href) {
    return (
      <motion.a
        href={href}
        aria-label={ariaLabel}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...motionProps}
      >
        {inner}
      </motion.a>
    )
  }

  return (
    <motion.button type="button" onClick={onClick} aria-label={ariaLabel} className={classes} {...motionProps}>
      {inner}
    </motion.button>
  )
}
