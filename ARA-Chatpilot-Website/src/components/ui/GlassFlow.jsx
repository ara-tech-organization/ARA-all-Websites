import { motion } from 'framer-motion'
import { BarChart3, Megaphone, Users, Zap } from 'lucide-react'

const PATH = 'M-60 90 C 90 90 110 210 230 210 S 340 370 470 370 S 600 470 720 470 S 840 370 970 370 S 1090 210 1210 210 S 1350 90 1500 90'
const NODES = [
  { icon: Users, x: 16, y: 35, d: 0 },
  { icon: Megaphone, x: 32.6, y: 61.7, d: 0.8 },
  { icon: BarChart3, x: 67.4, y: 61.7, d: 0.4 },
  { icon: Zap, x: 84, y: 35, d: 1.2 },
]
const ease = [0.16, 1, 0.3, 1]

/** Hero artwork: a glossy channel carrying pulses past icon tiles seated on it. */
export default function GlassFlow({ children }) {
  return (
    <div className="relative min-h-[600px]">
      <div data-visual aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 aspect-[1440/600] w-[max(1440px,100vw)] -translate-x-1/2">
        <svg viewBox="0 0 1440 600" className="size-full overflow-visible" fill="none" strokeLinecap="round">
          <defs>
            <linearGradient id="tube" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ffb938" />
              <stop offset=".2" stopColor="#ffd05a" />
              <stop offset=".36" stopColor="#fa8f0c" />
              <stop offset=".5" stopColor="#fff0bd" />
              <stop offset=".64" stopColor="#fa8f0c" />
              <stop offset=".8" stopColor="#ffd873" />
              <stop offset="1" stopColor="#ffb938" />
            </linearGradient>
            <filter id="soft" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="22" /></filter>
            <filter id="sheen"><feGaussianBlur stdDeviation="2.5" /></filter>
          </defs>
          <path d={PATH} stroke="#fa8f0c" strokeOpacity=".3" strokeWidth="46" transform="translate(0 34)" filter="url(#soft)" />
          <motion.g initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease, delay: 0.3 }}>
            <path d={PATH} stroke="#c86400" strokeWidth="50" />
            <path d={PATH} stroke="url(#tube)" strokeWidth="46" />
            <path d={PATH} stroke="#c86400" strokeOpacity=".28" strokeWidth="14" transform="translate(0 13)" filter="url(#sheen)" />
            <path d={PATH} stroke="#fff" strokeOpacity=".8" strokeWidth="7" transform="translate(0 -11)" filter="url(#sheen)" />
            <path d={PATH} stroke="#fff" strokeWidth="5" className="flow-pulse" />
          </motion.g>
        </svg>
        {NODES.map(({ icon: Icon, x, y, d }) => (
          <motion.div key={x} className="absolute" style={{ left: `${x}%`, top: `${y}%` }} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.7 + d * 0.4, ease }}>
            <motion.span className="absolute -left-9 -top-9 flex size-[72px] items-center justify-center rounded-[22px] border border-white/90 bg-gradient-to-br from-white via-[#fff6dc] to-gold shadow-[0_16px_28px_-8px_rgba(176,86,0,.55)]" animate={{ y: [0, -5, 0], rotate: [-3, 3, -3] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: d }}>
              <Icon className="size-8 text-night" strokeWidth={1.7} />
            </motion.span>
          </motion.div>
        ))}
      </div>
      <div className="relative pt-2">{children}</div>
    </div>
  )
}
