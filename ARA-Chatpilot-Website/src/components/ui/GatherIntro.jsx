import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import Eyebrow from './Eyebrow'
import Reveal from './Reveal'
import SplitHeading from './SplitHeading'

const SPOTS = [
  { x: -400, y: -190, r: -8, tone: 'from-[#2b3a5e] to-night text-gold' },
  { x: 400, y: -150, r: 7, tone: 'from-[#ffe9ad] to-gold text-night' },
  { x: -350, y: 220, r: 6, tone: 'from-sky to-[#93abd8] text-night' },
  { x: 370, y: 240, r: -6, tone: 'from-[#ffd873] to-amber text-night' },
]

function Tile({ spot, icon: Icon, index, progress }) {
  const x = useTransform(progress, [0.7, 0.92], [spot.x, (index - 1.5) * 16])
  const y = useTransform(progress, [0, 0.5, 0.72], [spot.y + 90, spot.y, 200])
  const rotate = useTransform(progress, [0.5, 0.92], [spot.r, (index - 1.5) * 9])
  const scale = useTransform(progress, [0.5, 0.92], [1, 0.62])
  return (
    <motion.div style={{ x, y, rotate, scale }} className={`absolute left-1/2 top-1/2 -ml-24 -mt-24 flex size-48 items-center justify-center rounded-3xl bg-gradient-to-br shadow-lift ${spot.tone}`}>
      <Icon className="size-20" strokeWidth={1.3} />
    </motion.div>
  )
}

/** Pinned heading; scattered tiles gather into a deck below it on scroll. */
export default function GatherIntro({ eyebrow, title, icons }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  return (
    <div ref={ref} className={reduced ? '' : 'lg:mb-[min(0px,calc(330px-50vh))] lg:h-[200vh]'}>
      <div className={`relative flex items-center justify-center overflow-clip py-24 ${reduced ? '' : 'lg:sticky lg:top-0 lg:h-screen lg:min-h-[660px] lg:py-0'}`}>
        {!reduced && (
          <div data-visual aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
            {SPOTS.map((spot, i) => (
              <Tile key={i} spot={spot} icon={icons[i]} index={i} progress={scrollYProgress} />
            ))}
          </div>
        )}
        <div className="relative px-6 text-center">
          <Reveal><Eyebrow>{eyebrow}</Eyebrow></Reveal>
          <SplitHeading className="mx-auto mt-5 max-w-xl text-ink">{title}</SplitHeading>
        </div>
      </div>
    </div>
  )
}
