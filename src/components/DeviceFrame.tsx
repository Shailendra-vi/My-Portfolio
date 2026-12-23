import type { Frame } from '../data/profile'
import { asset } from '../lib/asset'

interface DeviceFrameProps {
  frame: Frame
  name: string
  screenshots: string[]
  onOpen: () => void
}

function Sheen() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20"
      style={{
        background:
          'linear-gradient(118deg, color-mix(in oklab, white 11%, transparent) 0%, transparent 36%, transparent 64%, color-mix(in oklab, white 4%, transparent) 100%)',
      }}
    />
  )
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
          className="h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-out-expo group-hover/screen:scale-[1.045]"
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
      <div className="relative mx-auto w-[min(58%,236px)]">
        <div
          className="relative rounded-[2.5rem] p-[9px] shadow-e4"
          style={{
            background: 'linear-gradient(160deg, #44536e 0%, #263149 38%, #121a2a 100%)',
            boxShadow:
              'inset 0 1px 0 color-mix(in oklab, white 26%, transparent), inset 0 -1px 0 color-mix(in oklab, black 60%, transparent), var(--shadow-e4)',
          }}
        >
          <div className="relative aspect-[9/19] overflow-hidden rounded-[1.95rem] bg-void ring-1 ring-inset ring-black/70">
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-2 z-30 h-4 w-16 -translate-x-1/2 rounded-full bg-[#0a0e18] ring-1 ring-white/5"
            />
            <Screen {...screen} />
            <Sheen />
          </div>
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 left-1/2 h-8 w-[78%] -translate-x-1/2 rounded-[50%] bg-black/55 blur-2xl"
        />
      </div>
    )
  }

  return (
    <div className="relative w-full">
      <div
        className="relative mx-auto w-[91%] rounded-t-[16px] p-[8px]"
        style={{
          background: 'linear-gradient(165deg, #44536e 0%, #263149 42%, #141c2d 100%)',
          boxShadow:
            'inset 0 1px 0 color-mix(in oklab, white 24%, transparent), inset 0 -1px 0 color-mix(in oklab, black 55%, transparent)',
        }}
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[3px] size-1 -translate-x-1/2 rounded-full bg-[#0a0e18] ring-1 ring-white/10"
        />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[9px] bg-void ring-1 ring-inset ring-black/70">
          <Screen {...screen} />
          <Sheen />
        </div>
      </div>
      <div
        className="relative mx-auto h-3.5 w-full rounded-b-[11px]"
        style={{
          background: 'linear-gradient(to bottom, #35415a 0%, #242e45 48%, #101726 100%)',
          boxShadow: 'inset 0 1px 0 color-mix(in oklab, white 18%, transparent), var(--shadow-e3)',
        }}
      >
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-0 h-1.5 w-[17%] -translate-x-1/2 rounded-b-lg bg-[#0d1322] shadow-[inset_0_-1px_0_color-mix(in_oklab,white_8%,transparent)]"
        />
      </div>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-7 left-1/2 h-9 w-[86%] -translate-x-1/2 rounded-[50%] bg-black/55 blur-2xl"
      />
    </div>
  )
}
