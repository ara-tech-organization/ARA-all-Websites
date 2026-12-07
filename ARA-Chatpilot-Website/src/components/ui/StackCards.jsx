import { useRef, useState, useSyncExternalStore } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import IconTile from './IconTile'
import Visual from './Visual'

const PEEK = 42 // px of each waiting card's label strip left showing
const MAX_PEEK = 3

/** Scroll progress → deck position. Each card rests a moment before lifting off. */
function deckPosition(progress, count) {
  const v = progress * (count - 1)
  const k = Math.floor(v)
  const t = Math.max(0, (v - k - 0.3) / 0.7)
  return Math.min(count - 1, k + t * t * (3 - 2 * t))
}

function useMediaQuery(query) {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
  )
}

function Card({ item, index, count, position, pinned, reached, heading: Heading, showStep }) {
  const Icon = item.icon
  const depth = useTransform(position, (p) => index - p) // <0 lifted away, 0 front, >0 waiting
  const y = useTransform(depth, (d) => (d < 0 ? `${d * 100}vh` : `${Math.min(d, MAX_PEEK) * PEEK}px`))
  const scale = useTransform(depth, (d) => (d < 0 ? 1 : 1 - Math.min(d, MAX_PEEK) * 0.035))
  const opacity = useTransform(depth, [MAX_PEEK, MAX_PEEK + 0.6], [1, 0])

  return (
    <motion.div
      style={pinned ? { y, scale, opacity, zIndex: count - index } : undefined}
      className={`flex origin-bottom flex-col overflow-hidden rounded-3xl border border-brand-200 bg-gradient-to-br from-[#fff5dd] via-white to-brand-50 shadow-soft ${pinned ? 'absolute inset-0' : 'mb-6'}`}
    >
      <div className="grid flex-1 items-center gap-8 px-7 py-7 sm:px-10 lg:grid-cols-2">
        <div>
          <IconTile icon={Icon} />
          {showStep && <p className="mt-5 text-sm font-medium text-brand-700">Step {index + 1}</p>}
          <Heading className={`${showStep ? 'mt-1.5' : 'mt-6'} text-2xl font-medium leading-tight tracking-[-0.03em] text-ink sm:text-[1.75rem]`}>{item.title}</Heading>
          <p className="mt-4 text-[0.97rem] leading-relaxed text-ink-soft">{item.body}</p>
          {item.callout && <p className="mt-4 rounded-2xl bg-gold/50 px-4 py-3 text-sm leading-relaxed text-night">{item.callout}</p>}
        </div>
        {/* Re-keyed so the illustration plays when its card is revealed */}
        <Visual key={pinned && !reached ? 'waiting' : 'shown'} kind={item.visual} icon={Icon} />
      </div>
      {pinned && (
        <div data-visual aria-hidden="true" className="flex h-[42px] shrink-0 items-center gap-3 border-t border-brand-100 bg-fog px-10 text-sm text-ink">
          <Icon className="size-4 text-brand-700" /> {item.title}
        </div>
      )}
    </motion.div>
  )
}

/** A deck of cards: all stacked at first, then scrolling lifts them off one by one. */
export default function StackCards({ items, heading = 'h3', showStep = false, labels }) {
  const ref = useRef(null)
  const count = items.length
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const roomy = useMediaQuery(`(min-width: ${showStep ? 1180 : 1024}px) and (min-height: ${showStep ? 850 : 620}px)`)
  const pinned = roomy && !reduced

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const position = useTransform(scrollYProgress, (v) => deckPosition(v, count))
  useMotionValueEvent(position, 'change', (p) => setActive(Math.round(p)))

  const jump = (i) => {
    const r = ref.current.getBoundingClientRect()
    const travel = r.height - window.innerHeight
    window.scrollTo({ top: window.scrollY + r.top + (travel * i) / (count - 1), behavior: 'smooth' })
  }

  return (
    <div ref={ref} className="relative" style={pinned ? { height: `${100 + (count - 1) * 75}vh` } : undefined}>
      <div className={pinned ? 'sticky top-0 h-screen overflow-y-clip pt-24' : ''}>
        <div className={pinned ? `relative ${showStep ? 'h-[550px]' : 'h-[clamp(320px,calc(100vh-330px),460px)]'}` : ''}>
          {/* Keyed on `pinned` so deck transforms never linger after a resize or rotation */}
          {items.map((item, i) => (
            <Card key={`${item.title}-${pinned}`} item={item} index={i} count={count} position={position} pinned={pinned} reached={i <= active} heading={heading} showStep={showStep} />
          ))}
        </div>
        {pinned && (
          <nav data-visual aria-label="Steps" className="absolute inset-x-0 bottom-6 z-30 flex justify-center">
            <div className="flex rounded-2xl border border-line bg-white/85 p-1.5 shadow-lift backdrop-blur">
              {labels.map((label, i) => (
                <button key={label} type="button" onClick={() => jump(i)} aria-current={active === i ? 'step' : undefined} className={`relative cursor-pointer rounded-xl px-5 py-2.5 text-sm font-medium transition-colors ${active === i ? 'text-white' : 'text-ink-soft hover:text-ink'}`}>
                  {active === i && <motion.span layoutId={`stack-pill-${labels[0]}`} className="absolute inset-0 rounded-xl bg-night" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </div>
  )
}
