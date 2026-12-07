export default function IconTile({ icon: Icon, size = 'md' }) {
  const dims = size === 'lg' ? 'size-14' : 'size-12'
  return (
    <span className={`inline-flex ${dims} items-center justify-center rounded-xl bg-gradient-to-br from-[#2b3a5e] to-night text-gold shadow-soft`}>
      <Icon className="size-5.5" strokeWidth={1.8} aria-hidden="true" />
    </span>
  )
}
