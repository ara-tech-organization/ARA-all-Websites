function Callout({ children, tone = 'info' }) {
  const tones = {
    info: 'border-brand-200 bg-brand-50 text-navy-900',
    warning: 'border-amber-200 bg-amber-50 text-amber-900',
  }
  return (
    <div className={`mt-4 rounded-xl border px-4 py-3 text-[14.5px] leading-relaxed ${tones[tone]}`}>
      {children}
    </div>
  )
}

function BulletList({ items }) {
  return (
    <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-ink-700">
          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-brand-300" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function Subsection({ heading, body, list, callout, warning }) {
  return (
    <div className="mt-6 first:mt-0">
      <h3 className="text-[15px] font-semibold text-navy-900">{heading}</h3>
      {body && <p className="mt-2 text-[14.5px] leading-relaxed text-ink-700">{body}</p>}
      {list && <BulletList items={list} />}
      {callout && <Callout>{callout}</Callout>}
      {warning && <Callout tone="warning">{warning}</Callout>}
    </div>
  )
}

export default function PolicySection({ section }) {
  const { id, number, title, intro, body, list, subsections, callout } = section

  return (
    <section id={id} className="scroll-mt-[88px] border-b border-mist-200 py-10 first:pt-0 last:border-b-0">
      <div className="flex items-baseline gap-3">
        <span className="text-sm font-semibold tabular-nums text-brand-400">{number}</span>
        <h2 className="text-xl font-semibold tracking-tight text-navy-900 md:text-2xl">
          {title}
        </h2>
      </div>

      <div className="mt-4 max-w-[68ch]">
        {intro && <p className="text-[14.5px] leading-relaxed text-ink-700">{intro}</p>}
        {Array.isArray(body) &&
          body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="mt-3 text-[14.5px] leading-relaxed text-ink-700 first:mt-0">
              {paragraph}
            </p>
          ))}
        {list && <BulletList items={list} />}
        {callout && <Callout>{callout}</Callout>}

        {subsections &&
          subsections.map((sub) => <Subsection key={sub.heading} {...sub} />)}
      </div>
    </section>
  )
}
