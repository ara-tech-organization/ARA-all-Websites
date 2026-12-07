import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

function Row({ children, index, count, progress }) {
  const at = index / count
  const opacity = useTransform(progress, [Math.max(0, at - 0.15), at + 0.05], [index === 0 ? 1 : 0.4, 1])
  return (
    <motion.li style={{ opacity }} className="relative pl-9">
      <span className="absolute left-0 top-2 size-3 rounded-[4px] bg-gold ring-4 ring-night" aria-hidden="true" />
      {children}
    </motion.li>
  )
}

/** Dark vertical timeline that fills in as you scroll. */
export default function LineTimeline({ items, render, keyOf }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.65'] })
  return (
    <div ref={ref} className="relative">
      <span className="absolute bottom-3 left-[5px] top-3 w-0.5 bg-white/12" aria-hidden="true" />
      <motion.span style={{ scaleY: scrollYProgress }} className="absolute bottom-3 left-[5px] top-3 w-0.5 origin-top bg-gold" aria-hidden="true" />
      <ul className="space-y-10">
        {items.map((item, i) => (
          <Row key={keyOf(item)} index={i} count={items.length} progress={scrollYProgress}>{render(item)}</Row>
        ))}
      </ul>
    </div>
  )
}
