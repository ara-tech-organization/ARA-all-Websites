export default function Eyebrow({ children, tone = 'brand' }) {
  const tones = {
    brand: 'bg-brand-50 text-brand-700 ring-brand-200',
    accent: 'bg-accent-50 text-accent-700 ring-accent-200',
  }
  return (
    <span
      className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ring-1 ring-inset ${tones[tone]}`}
    >
      {children}
    </span>
  )
}
