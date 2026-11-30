import type { Frame } from '../data/profile'
import { asset } from '../lib/asset'

interface DeviceFrameProps {
  frame: Frame
  name: string
  screenshots: string[]
  onOpen: () => void
}

function Screen({ name, screenshots, onOpen }: Omit<DeviceFrameProps, 'frame'>) {
  if (screenshots.length > 0) {
    return (
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${name} screenshots`}
        className="group/screen block h-full w-full cursor-zoom-in overflow-hidden"
      >
        <img
          src={asset(screenshots[0])}
          alt={`${name} preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/screen:scale-[1.03]"
        />
      </button>
    )
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-hatch text-center">
      <svg aria-hidden="true" viewBox="0 0 40 40" className="size-8 text-ice/70" fill="none" stroke="currentColor">
        <circle cx="20" cy="20" r="9" />
        <path d="M20 4v8M20 28v8M4 20h8M28 20h8" />
        <circle cx="20" cy="20" r="1.5" fill="currentColor" />
      </svg>
      <span className="px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Imagery pending</span>
    </div>
  )
}

export function DeviceFrame({ frame, ...screen }: DeviceFrameProps) {
  if (frame === 'phone') {
    return (
      <div className="mx-auto w-[min(48%,168px)]">
        <div className="relative aspect-[9/19] overflow-hidden rounded-[1.9rem] border-[6px] border-[#1f2a42] bg-void shadow-2xl shadow-black/50">
          <span aria-hidden="true" className="absolute left-1/2 top-2 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-[#1f2a42]" />
          <Screen {...screen} />
        </div>
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="relative mx-auto aspect-[16/10] w-[88%] overflow-hidden rounded-t-xl border-[6px] border-[#1f2a42] bg-void shadow-2xl shadow-black/50">
        <Screen {...screen} />
      </div>
      <div className="relative mx-auto h-3 w-full rounded-b-xl bg-linear-to-b from-[#2b3956] to-[#18213a]">
        <span aria-hidden="true" className="absolute left-1/2 top-0 h-1 w-1/6 -translate-x-1/2 rounded-b-md bg-[#0f1727]" />
      </div>
    </div>
  )
}
