import { useCallback } from 'react'
import type { PointerEvent } from 'react'
import { useMotionValue, useSpring } from 'motion/react'

export function useMagnetic(strength = 0.35) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { stiffness: 220, damping: 18, mass: 0.35 }
  const springX = useSpring(x, spring)
  const springY = useSpring(y, spring)

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType !== 'mouse') return
      const rect = event.currentTarget.getBoundingClientRect()
      x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
      y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
    },
    [strength, x, y],
  )

  const onPointerLeave = useCallback(() => {
    x.set(0)
    y.set(0)
  }, [x, y])

  return { x: springX, y: springY, onPointerMove, onPointerLeave }
}
