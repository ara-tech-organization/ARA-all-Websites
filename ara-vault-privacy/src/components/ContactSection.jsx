const rows = (contact) => [
  { label: 'Company', value: contact.company },
  { label: 'Address', value: contact.address },
  { label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s+/g, '')}` },
  { label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { label: 'Website', value: contact.website, href: `https://${contact.website}` },
]

export default function ContactSection({ section }) {
  return (
    <section id={section.id} className="scroll-mt-[88px] py-10">
      <div className="flex items-baseline gap-3">
        <span className="text-sm font-semibold tabular-nums text-brand-400">{section.number}</span>
        <h2 className="text-xl font-semibold tracking-tight text-navy-900 md:text-2xl">
          {section.title}
        </h2>
      </div>

      <div className="mt-5 max-w-[68ch] rounded-2xl border border-mist-200 bg-white p-6 shadow-card">
        <dl className="grid gap-4 sm:grid-cols-2">
          {rows(section).map((row) => (
            <div key={row.label}>
              <dt className="text-xs font-semibold uppercase tracking-wide text-ink-400">
                {row.label}
              </dt>
              <dd className="mt-1 text-[14.5px] leading-relaxed text-ink-900">
                {row.href ? (
                  <a href={row.href} className="text-brand-600 hover:text-brand-700 hover:underline">
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
