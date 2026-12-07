const TONES = {
  brand: 'bg-brand-50 text-brand-600',
  accent: 'bg-accent-50 text-accent-600',
  ink: 'bg-ink text-white',
}

export default function IconTile({ icon: Icon, tone = 'brand', size = 'md' }) {
  const dims = size === 'lg' ? 'size-14' : 'size-11'
  const iconDims = size === 'lg' ? 'size-6.5' : 'size-5'
  return (
    <span className={`inline-flex ${dims} items-center justify-center rounded-2xl ${TONES[tone]}`}>
      <Icon className={iconDims} strokeWidth={1.8} aria-hidden="true" />
    </span>
  )
}
