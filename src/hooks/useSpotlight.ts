import { useCallback } from 'react'
import type { PointerEvent } from 'react'

export function useSpotlight() {
  return useCallback((event: PointerEvent<HTMLElement>) => {
    const element = event.currentTarget
    const rect = element.getBoundingClientRect()
    element.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    element.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }, [])
}
