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
          className="fixed inset-0 z-[70] flex items-center justify-center bg-void/92 p-4 backdrop-blur-sm"
        >
          <motion.figure
            initial={{ scale: 0.96, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, y: 12 }}
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col items-center"
          >
            <img
              src={asset(project.screenshots[index])}
              alt={`${project.name} screenshot ${index + 1} of ${count}`}
              className="max-h-[80vh] w-auto rounded-xl border border-line object-contain"
            />
            <figcaption className="mt-4 flex w-full items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">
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
                      className="rounded-full border border-line px-3 py-1.5 text-text hover:border-ndvi"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => onIndex((index + 1) % count)}
                      aria-label="Next screenshot"
                      className="rounded-full border border-line px-3 py-1.5 text-text hover:border-ndvi"
                    >
                      →
                    </button>
                  </>
                )}
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-line px-3 py-1.5 text-text hover:border-burn hover:text-burn"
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
