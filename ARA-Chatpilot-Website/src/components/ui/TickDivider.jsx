import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const N = 28

/** Ruler-tick divider whose marker slides across as it scrolls through view. */
export default function TickDivider() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0.15, 0.85], [0, 270])
  return (
    <div ref={ref} data-visual aria-hidden="true" className="relative mx-auto flex h-12 w-[272px] items-start justify-between">
      {Array.from({ length: N }, (_, i) => (
        <span key={i} className="h-2.5 w-0.5 rounded bg-brand-700/25" />
      ))}
      <motion.span style={{ x }} className="absolute left-0 top-0 flex flex-col items-center gap-1">
        <span className="h-6 w-0.5 rounded bg-brand-500" />
        <span className="size-1.5 rounded-full bg-brand-500" />
      </motion.span>
    </div>
  )
}
