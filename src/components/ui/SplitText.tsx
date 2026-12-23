import { motion } from 'motion/react'

interface SplitTextProps {
  text: string
  className?: string
  charClassName?: string
  delay?: number
  stagger?: number
}

const char = {
  hidden: { opacity: 0, y: '38%', rotateX: -55, filter: 'blur(8px)' },
  show: { opacity: 1, y: '0%', rotateX: 0, filter: 'blur(0px)' },
}

export function SplitText({ text, className = '', charClassName = '', delay = 0, stagger = 0.038 }: SplitTextProps) {
  return (
    <motion.span
      aria-label={text}
      initial="hidden"
      animate="show"
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      className={`inline-block [perspective:700px] ${className}`}
    >
      {Array.from(text).map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          aria-hidden="true"
          variants={char}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-block will-change-transform ${charClassName}`}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </motion.span>
  )
}
