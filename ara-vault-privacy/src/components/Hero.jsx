export default function Hero({ lastUpdated }) {
  return (
    <section id="top" className="relative overflow-hidden bg-navy-900">
      {/* Quiet radial glow, kept to one accent so it doesn't compete with the content */}
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #2A50D8 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-content px-6 py-20 md:py-28">
        <p className="text-sm font-medium text-brand-200">ARA Vault · Legal</p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
          Privacy policy
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-400 md:text-lg">
          How we collect, use, store, protect, and handle information across the
          ARA Vault web app, mobile app, and website.
        </p>
        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-brand-100">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
          Last updated {lastUpdated}
        </div>
      </div>
    </section>
  )
}
