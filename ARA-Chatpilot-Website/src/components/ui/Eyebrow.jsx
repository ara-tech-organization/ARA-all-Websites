export default function Eyebrow({ children, tone = 'brand' }) {
  const dark = tone === 'dark'
  return (
    <span className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.07em] ${dark ? 'text-gold' : 'text-brand-700'}`}>
      <span className={`size-1.5 rounded-full ${dark ? 'bg-gold' : 'bg-brand-500'}`} aria-hidden="true" />
      {children}
    </span>
  )
}
