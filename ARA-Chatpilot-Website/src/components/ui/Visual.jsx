import { motion } from 'framer-motion'
import { Bot, Check, FileText, Send, User } from 'lucide-react'

const ease = [0.16, 1, 0.3, 1]
const rise = (i = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay: 0.15 + i * 0.12, ease },
})

const Bar = ({ w = '100%', className = 'bg-ink/10' }) => (
  <span className={`block h-2 rounded-full ${className}`} style={{ width: w }} />
)
const Panel = ({ className = '', children, i = 0 }) => (
  <motion.div {...rise(i)} className={`rounded-2xl bg-white p-4 shadow-lift ${className}`}>
    {children}
  </motion.div>
)
const Tile = ({ icon: Icon, className = '' }) => (
  <span className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2b3a5e] to-night text-gold shadow-soft ${className}`}>
    <Icon className="size-5" strokeWidth={1.8} />
  </span>
)

function Chat({ icon = Bot }) {
  return (
    <div className="mx-auto w-full max-w-[330px] space-y-3">
      <motion.div {...rise(0)} className="ml-auto w-3/5 space-y-2 rounded-2xl rounded-tr-sm bg-brand-600 p-4 shadow-soft">
        <Bar className="bg-white/50" />
        <Bar w="60%" className="bg-white/50" />
      </motion.div>
      <div className="flex items-end gap-2.5">
        <Tile icon={icon} />
        <Panel i={1} className="w-4/5 space-y-2 rounded-bl-sm">
          <Bar />
          <Bar w="90%" />
          <Bar w="55%" className="bg-brand-400" />
        </Panel>
      </div>
      <motion.div {...rise(2)} className="ml-14 flex w-16 justify-center gap-1.5 rounded-full bg-night px-3 py-3">
        {[0, 1, 2].map((d) => (
          <motion.span key={d} className="size-1.5 rounded-full bg-gold" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }} />
        ))}
      </motion.div>
    </div>
  )
}

function Broadcast({ icon = Send }) {
  return (
    <div className="relative mx-auto flex w-full max-w-[380px] items-center">
      <Tile icon={icon} className="z-10 !size-16" />
      <svg viewBox="0 0 120 200" className="h-[200px] min-w-0 flex-1" fill="none" preserveAspectRatio="none">
        {[25, 75, 125, 175].map((y) => (
          <g key={y}>
            <path d={`M0 100 C 60 100 50 ${y} 120 ${y}`} stroke="rgba(176,86,0,.25)" strokeWidth="2" />
            <path d={`M0 100 C 60 100 50 ${y} 120 ${y}`} stroke="#fa8f0c" strokeWidth="3" strokeLinecap="round" className="flow-pulse" style={{ strokeDasharray: '24 151', animationDuration: '7s' }} />
          </g>
        ))}
      </svg>
      <div className="w-1/2 space-y-2.5">
        {[0, 1, 2, 3].map((i) => (
          <Panel key={i} i={i} className="flex items-center gap-2.5 !rounded-xl !p-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-sand">
              <User className="size-3.5" />
            </span>
            <Bar w="50%" />
            <Check className="ml-auto size-4 text-brand-600" />
          </Panel>
        ))}
      </div>
    </div>
  )
}

const SEGMENTS = [
  ['Hot', 'bg-blush'],
  ['Engaged', 'bg-gold'],
  ['New', 'bg-sky'],
  ['Lost', 'bg-ink/10'],
]
function Segments() {
  return (
    <div className="mx-auto w-full max-w-[330px] space-y-2.5">
      {SEGMENTS.map(([label, color], i) => (
        <Panel key={label} i={i} className="flex items-center gap-3 !p-3">
          <span className={`flex size-8 items-center justify-center rounded-full ${color}`}>
            <User className="size-4" />
          </span>
          <span className="flex-1 space-y-1.5">
            <Bar w="70%" />
            <Bar w="40%" className="bg-ink/5" />
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${color}`}>{label}</span>
        </Panel>
      ))}
    </div>
  )
}

const LINE = 'M0 110 C 40 100 60 60 100 70 S 160 100 200 50 S 270 40 320 12'
function Chart() {
  return (
    <motion.div {...rise()} className="mx-auto w-full max-w-[360px] rounded-2xl bg-night p-5 shadow-lift">
      <div className="flex items-center gap-2">
        <span className="size-2 rounded-full bg-gold" />
        <Bar w="30%" className="bg-white/20" />
      </div>
      <svg viewBox="0 0 320 130" className="mt-4 w-full" fill="none">
        {[30, 65, 100].map((y) => (
          <path key={y} d={`M0 ${y}H320`} stroke="rgba(255,255,255,.08)" />
        ))}
        <motion.path d={`${LINE} V130 H0 Z`} fill="#ffb938" fillOpacity=".22" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1, duration: 0.8 }} />
        <motion.path d={LINE} stroke="#ffd05a" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeInOut', delay: 0.2 }} />
      </svg>
    </motion.div>
  )
}

function Bars() {
  return (
    <Panel className="mx-auto w-full max-w-[360px]">
      <div className="flex gap-3">
        {['bg-gold', 'bg-sky', 'bg-sand'].map((c) => (
          <span key={c} className={`flex-1 space-y-2 rounded-xl p-3 ${c}`}>
            <Bar w="50%" className="bg-ink/15" />
            <Bar w="80%" className="bg-ink/30" />
          </span>
        ))}
      </div>
      <div className="mt-5 flex h-28 items-end gap-2.5">
        {[40, 62, 48, 78, 58, 90, 100].map((h, i) => (
          <motion.span key={i} className="flex-1 origin-bottom rounded-t-lg bg-gradient-to-t from-brand-700 to-brand-400" style={{ height: `${h}%` }} initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.08, duration: 0.7, ease }} />
        ))}
      </div>
    </Panel>
  )
}

function Docs({ icon = Bot }) {
  return (
    <div className="relative mx-auto flex h-56 w-full max-w-[340px] items-start justify-center">
      {[-1, 0, 1].map((n) => (
        <motion.div key={n} initial={{ opacity: 0, rotate: 0, x: 0 }} whileInView={{ opacity: 1, rotate: n * 9, x: n * 86 }} viewport={{ once: true }} transition={{ duration: 0.9, ease, delay: 0.2 }} className="absolute top-3 w-32 space-y-2.5 rounded-2xl bg-white p-4 shadow-lift">
          <FileText className="size-5 text-brand-600" />
          <Bar />
          <Bar w="80%" />
          <Bar w="90%" />
          <Bar w="50%" className="bg-amber/50" />
        </motion.div>
      ))}
      <motion.div {...rise(4)} className="absolute bottom-0">
        <Tile icon={icon} className="!size-14" />
      </motion.div>
    </div>
  )
}

function Inbox() {
  return (
    <Panel className="mx-auto flex w-full max-w-[400px] overflow-hidden !p-0">
      <div className="w-2/5 space-y-3 bg-fog p-4">
        {[1, 0, 0, 0].map((on, i) => (
          <div key={i} className={`flex items-center gap-2 rounded-lg p-2 ${on ? 'bg-gold' : ''}`}>
            <span className="size-6 shrink-0 rounded-full bg-brand-700/25" />
            <Bar w="70%" />
          </div>
        ))}
      </div>
      <div className="flex-1 space-y-3 p-4">
        <div className="w-3/4 space-y-2 rounded-xl bg-fog p-3">
          <Bar />
          <Bar w="60%" />
        </div>
        <div className="ml-auto w-3/5 rounded-xl bg-brand-600 p-3">
          <Bar className="bg-white/50" />
        </div>
        <div className="w-2/3 rounded-xl bg-fog p-3">
          <Bar w="80%" />
        </div>
      </div>
    </Panel>
  )
}

function Template() {
  return (
    <div className="relative mx-auto w-full max-w-[270px]">
      <Panel className="space-y-3">
        <div className="flex h-20 items-center justify-center rounded-xl bg-gradient-to-br from-brand-300 to-gold">
          <FileText className="size-7 text-night" />
        </div>
        <Bar />
        <Bar w="85%" />
        <Bar w="50%" />
        <div className="rounded-xl bg-night p-3">
          <Bar w="40%" className="mx-auto bg-gold" />
        </div>
      </Panel>
      <motion.span {...rise(3)} className="absolute -right-4 -top-4 flex size-12 items-center justify-center rounded-full bg-brand-500 text-white shadow-lift">
        <Check className="size-6" />
      </motion.span>
    </div>
  )
}

function Connect({ icon = Bot }) {
  return (
    <div className="mx-auto flex w-full max-w-[360px] items-center">
      <Panel className="!p-6">
        <Send className="size-8 text-brand-600" />
      </Panel>
      <svg viewBox="0 0 160 20" className="min-w-0 flex-1" fill="none">
        <path d="M0 10H160" stroke="rgba(176,86,0,.25)" strokeWidth="2" strokeDasharray="4 6" />
        <path d="M0 10H160" stroke="#fa8f0c" strokeWidth="4" strokeLinecap="round" className="flow-pulse" style={{ strokeDasharray: '30 145', animationDuration: '6s' }} />
      </svg>
      <motion.div {...rise(2)}>
        <Tile icon={icon} className="!size-20 [&_svg]:size-8" />
      </motion.div>
    </div>
  )
}

function Toggles() {
  return (
    <div className="mx-auto w-full max-w-[320px] space-y-3">
      {[1, 0, 1].map((on, i) => (
        <Panel key={i} i={i} className="flex items-center justify-between">
          <span className="w-1/2 space-y-2">
            <Bar />
            <Bar w="60%" className="bg-ink/5" />
          </span>
          <span className={`flex h-7 w-12 rounded-full p-1 ${on ? 'bg-brand-500' : 'bg-ink/15'}`}>
            <motion.span className="size-5 rounded-full bg-white shadow" initial={{ x: 0 }} whileInView={{ x: on ? 20 : 0 }} viewport={{ once: true }} transition={{ delay: 0.6 + i * 0.2, type: 'spring', stiffness: 300, damping: 22 }} />
          </span>
        </Panel>
      ))}
    </div>
  )
}

function Orbit({ icon: Icon = Bot, icons = [Send, User, FileText, Check] }) {
  return (
    <div className="relative mx-auto flex size-60 items-center justify-center">
      <span className="absolute inset-12 rounded-full border border-brand-800/15" />
      <span className="absolute inset-4 rounded-full border border-dashed border-brand-800/25" />
      <Tile icon={Icon} className="!size-20 !rounded-3xl [&_svg]:size-9" />
      <div className="orbit absolute inset-0">
        {icons.map((I, i) => {
          const a = (360 / icons.length) * i
          return (
            <span key={i} className="absolute left-1/2 top-1/2 -ml-6 -mt-6" style={{ transform: `rotate(${a}deg) translateY(-104px) rotate(${-a}deg)` }}>
              <span className="orbit-item flex size-12 items-center justify-center rounded-2xl bg-white shadow-lift">
                <I className="size-5 text-brand-700" />
              </span>
            </span>
          )
        })}
      </div>
    </div>
  )
}

const KINDS = { chat: Chat, broadcast: Broadcast, segments: Segments, chart: Chart, bars: Bars, docs: Docs, inbox: Inbox, template: Template, connect: Connect, toggles: Toggles, orbit: Orbit }

/** Decorative product illustration, hidden from assistive tech. */
export default function Visual({ kind, icon, icons, className = '' }) {
  const Kind = KINDS[kind]
  return (
    <div data-visual aria-hidden="true" className={`pointer-events-none w-full ${className}`}>
      <Kind icon={icon} icons={icons} />
    </div>
  )
}
