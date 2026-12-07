/** Soft green light on both edges with thin arcs. Parent needs `relative isolate`. */
export default function Backdrop({ flip = false }) {
  return (
    <div data-visual className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(transparent,#000_18%,#000_78%,transparent)]" aria-hidden="true">
      <div className={`blob absolute -left-48 size-[420px] rounded-full bg-brand-300/35 ${flip ? 'bottom-0' : 'top-10'}`} />
      <div className={`blob absolute -right-48 size-[460px] rounded-full bg-gold/60 [animation-delay:-6s] ${flip ? 'top-0' : 'bottom-0'}`} />
      <svg className="absolute left-1/2 top-0 h-[560px] w-[1440px] -translate-x-1/2 text-brand-700/12" viewBox="0 0 1440 560" fill="none" stroke="currentColor">
        <path d="M-40 160 C 300 20 1140 20 1480 160" />
        <path d="M-40 230 C 300 70 1140 70 1480 230" strokeDasharray="2 8" />
        <path d="M-40 520 C 200 420 260 180 720 40" />
        <path d="M1480 520 C 1240 420 1180 180 720 40" />
      </svg>
    </div>
  )
}
