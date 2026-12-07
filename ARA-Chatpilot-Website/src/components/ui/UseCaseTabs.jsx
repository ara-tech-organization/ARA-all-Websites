import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import Visual from './Visual'

const PANEL = ['from-sky to-[#e6edf9]', 'from-[#ffe9ad] to-gold', 'from-blush to-[#ffece0]', 'from-[#fff7e6] to-sand']

/** Pill tabs that switch a large illustrated panel; advances by itself until used. */
export default function UseCaseTabs({ items }) {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!auto || !inView || reduced) return
    const id = setInterval(() => setActive((i) => (i + 1) % items.length), 4000)
    return () => clearInterval(id)
  }, [auto, inView, reduced, items.length])

  const Icon = items[active].icon
  return (
    <div ref={ref}>
      <div className="mx-auto flex w-fit flex-wrap justify-center gap-1.5 rounded-2xl border border-line bg-white/80 p-1.5">
        {items.map((item, i) => (
          <button key={item.label} type="button" aria-pressed={active === i} onClick={() => { setAuto(false); setActive(i) }} className="relative cursor-pointer rounded-xl border border-line px-4 py-2 text-sm font-medium text-ink">
            {active === i && <motion.span layoutId="use-case-pill" className="absolute inset-0 rounded-xl bg-gold" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span className="relative">{item.label}</span>
          </button>
        ))}
      </div>
      <div className="relative mt-10 h-[440px] overflow-hidden rounded-3xl" aria-hidden="true">
        <AnimatePresence>
          <motion.div key={active} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} className={`absolute inset-0 flex items-center justify-around bg-gradient-to-br p-6 ${PANEL[active]}`}>
            <span className="hidden size-60 items-center justify-center rounded-[3rem] border border-white/80 bg-white/40 shadow-lift lg:flex">
              <Icon className="size-28 text-night" strokeWidth={1.1} />
            </span>
            <div className="w-full max-w-md lg:scale-115"><Visual kind={items[active].visual} icon={Icon} /></div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
