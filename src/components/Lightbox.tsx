import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import type { Project } from '../data/profile'
import { asset } from '../lib/asset'

interface LightboxProps {
  project: Project | null
  index: number
  onIndex: (index: number) => void
  onClose: () => void
}

export function Lightbox({ project, index, onIndex, onClose }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const count = project?.screenshots.length ?? 0

  useEffect(() => {
    if (!project) return
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [project])

  useEffect(() => {
    if (!project) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (count > 1 && event.key === 'ArrowRight') onIndex((index + 1) % count)
      if (count > 1 && event.key === 'ArrowLeft') onIndex((index - 1 + count) % count)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [project, index, count, onClose, onIndex])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} screenshots`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-void/85 p-4 backdrop-blur-xl"
        >
          <motion.figure
            initial={{ scale: 0.94, y: 18, filter: 'blur(10px)' }}
            animate={{ scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ scale: 0.94, y: 18, filter: 'blur(10px)' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center"
          >
            <img
              src={asset(project.screenshots[index])}
              alt={`${project.name} screenshot ${index + 1} of ${count}`}
              className="max-h-[80vh] w-auto rounded-2xl border border-white/10 object-contain shadow-e4"
            />
            <figcaption className="mt-6 flex w-full flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              <span>
                {project.name} · {index + 1} / {count}
              </span>
              <span className="flex gap-2">
                {count > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => onIndex((index - 1 + count) % count)}
                      aria-label="Previous screenshot"
                      className="surface-glass rounded-full px-3.5 py-2 text-text transition-colors duration-400 hover:text-ndvi"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => onIndex((index + 1) % count)}
                      aria-label="Next screenshot"
                      className="surface-glass rounded-full px-3.5 py-2 text-text transition-colors duration-400 hover:text-ndvi"
                    >
                      →
                    </button>
                  </>
                )}
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  className="surface-glass rounded-full px-3.5 py-2 text-text transition-colors duration-400 hover:text-burn"
                >
                  Close
                </button>
              </span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
