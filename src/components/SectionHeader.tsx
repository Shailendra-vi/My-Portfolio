import { motion } from 'motion/react'

interface SectionHeaderProps {
  pass: string
  tag: string
  title: string
  meta: string
}

export function SectionHeader({ pass, tag, title, meta }: SectionHeaderProps) {
  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-90px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 pb-6"
      >
        <div>
          <p className="flex items-center gap-3 font-mono text-meta uppercase text-ice">
            <span className="inline-flex items-center rounded-full border border-ice/25 bg-ice/5 px-2.5 py-1 text-ice">
              Pass {pass}
            </span>
            <span className="text-muted">{tag}</span>
          </p>
          <h2 className="mt-5 font-display text-h1 font-extrabold font-expanded">{title}</h2>
        </div>
        <p className="shrink-0 pb-2 font-mono text-meta uppercase text-muted">{meta}</p>
      </motion.div>
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-90px' }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
        className="block h-px origin-left rule-fade"
      />
    </div>
  )
}
