import { useEffect, useRef, useState } from 'react'

export default function TableOfContents({ sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id)
  const [indicator, setIndicator] = useState({ top: 0, height: 0 })
  const linkRefs = useRef({})
  const listRef = useRef(null)

  // Scrollspy: watches every section heading and marks the one currently
  // crossing the "reading line" (just under the sticky header) as active.
  useEffect(() => {
    const targets = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean)

    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          const topMost = visible.reduce((a, b) =>
            a.boundingClientRect.top < b.boundingClientRect.top ? a : b
          )
          setActiveId(topMost.target.id)
        }
      },
      {
        rootMargin: '-96px 0px -70% 0px',
        threshold: 0,
      }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sections])

  // Sliding indicator: instead of each link toggling its own border on/off,
  // one bar is measured against the active link's position inside the list
  // and animated (transform + height, both transitioned in CSS) to glide from
  // its old spot to the new one whenever the active topic changes.
  useEffect(() => {
    const measure = () => {
      const activeEl = linkRefs.current[activeId]
      const listEl = listRef.current
      if (!activeEl || !listEl) return
      const listTop = listEl.getBoundingClientRect().top
      const linkRect = activeEl.getBoundingClientRect()
      setIndicator({
        top: linkRect.top - listTop,
        height: linkRect.height,
      })
    }

    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [activeId])

  // Note: no inner scroll container anymore (list shows in full), so there's
  // no need to auto-scroll the sidebar to reveal the active link.

  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-[84px] rounded-2xl border border-mist-200 bg-white p-5 pt-6 shadow-card"
    >
      <p className="px-1 text-xs font-semibold uppercase tracking-wide text-ink-400">
        On this page
      </p>

      <ul ref={listRef} className="relative mt-3 space-y-0.5 border-l border-mist-200">
        {/* The sliding bar — one element, animated to the active link's top/height */}
        <span
          aria-hidden="true"
          className="absolute left-0 w-[2px] rounded-full bg-brand-500 transition-[transform,height] duration-300 ease-out"
          style={{
            height: `${indicator.height}px`,
            transform: `translateY(${indicator.top}px)`,
          }}
        />

        {sections.map((s) => {
          const isActive = s.id === activeId
          return (
            <li key={s.id}>
              <a
                ref={(el) => (linkRefs.current[s.id] = el)}
                href={`#${s.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={[
                  'flex gap-3 rounded-r-md py-1.5 pl-3 text-[13.5px] leading-snug transition-colors duration-300',
                  isActive
                    ? 'bg-brand-50/70 font-medium text-navy-900'
                    : 'text-ink-500 hover:bg-brand-50/40 hover:text-navy-900',
                ].join(' ')}
              >
                <span className={isActive ? 'tabular-nums text-brand-600' : 'tabular-nums text-brand-500'}>
                  {s.number}
                </span>
                <span>{s.title}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
