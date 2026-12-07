import { motion } from 'framer-motion'
import { Bot, PhoneCall, Send } from 'lucide-react'
import BookButton from './BookButton'
import Reveal from './Reveal'
import SplitHeading from './SplitHeading'

const float = (y, duration) => ({ animate: { y: [0, y, 0] }, transition: { duration, repeat: Infinity, ease: 'easeInOut' } })

function Art() {
  return (
    <div data-visual aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] lg:block">
      <svg viewBox="0 0 560 460" className="absolute left-1/2 top-1/2 w-[620px] -translate-x-1/2 -translate-y-1/2" fill="none">
        {[130, 190, 250].map((r, i) => (
          <g key={r}>
            <ellipse cx="280" cy="230" rx={r} ry={r * 0.72} stroke="rgba(22,30,51,.28)" strokeDasharray="4 8" />
            <ellipse cx="280" cy="230" rx={r} ry={r * 0.72} stroke="#fff" strokeWidth="3" strokeLinecap="round" className="flow-pulse" style={{ animationDuration: `${6 + i * 2}s` }} />
          </g>
        ))}
      </svg>
      <motion.div {...float(-16, 6)} className="absolute left-1/2 top-1/2 -ml-24 -mt-24 flex size-48 items-center justify-center rounded-full bg-[radial-gradient(circle_at_32%_26%,#93abd8,#3b4d7a_30%,#1e2947_62%,#0d1428)] shadow-[0_40px_60px_-20px_rgba(0,0,0,.5)]">
        <Bot className="size-20 text-gold" strokeWidth={1.4} />
      </motion.div>
      <motion.div {...float(14, 5)} className="absolute bottom-[18%] left-[14%]">
        <span className="flex size-20 -rotate-12 items-center justify-center rounded-3xl border border-white/50 bg-gradient-to-br from-white/90 to-gold/80 shadow-lift">
          <Send className="size-8 text-night" />
        </span>
      </motion.div>
      <motion.span {...float(-10, 4)} className="absolute right-[14%] top-[18%] size-14 rounded-full bg-[radial-gradient(circle_at_32%_28%,#fff,#fff0bd_50%,#ffc044)] shadow-lift" />
    </div>
  )
}

export default function CtaBanner({ title, description, primaryLabel = 'Book a Free Demo', secondaryLabel = 'Talk to Us' }) {
  return (
    <section className="bg-night px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#fa8f0c] via-[#ffa726] to-[#ffc94d] px-7 py-14 sm:px-14 lg:py-24"
      >
        <Art />
        <div className="relative lg:w-[54%]">
          <SplitHeading className="text-night">{title}</SplitHeading>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-night/90">{description}</p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-9 flex flex-wrap gap-3">
              <BookButton size="lg">{primaryLabel}</BookButton>
              <BookButton message="Hi, I have a question about ARA ChatPilot." variant="outline" size="lg" className="!border-night/70 !bg-transparent !text-night hover:!bg-white/25">
                <PhoneCall className="size-4" aria-hidden="true" />
                {secondaryLabel}
              </BookButton>
            </div>
          </Reveal>
        </div>
      </motion.div>
    </section>
  )
}
