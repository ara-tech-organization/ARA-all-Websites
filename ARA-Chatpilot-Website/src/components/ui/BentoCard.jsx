import { motion } from 'framer-motion'
import Visual from './Visual'

const TONES = {
  sky: 'bg-gradient-to-br from-sky to-[#e6edf9]',
  fog: 'bg-fog',
  blush: 'bg-gradient-to-br from-blush to-[#ffece0]',
  gold: 'bg-gradient-to-br from-[#ffe9ad] to-gold',
  sand: 'bg-gradient-to-br from-[#fff7e6] to-sand',
  mint: 'bg-gradient-to-br from-brand-100 to-brand-200',
}

/** Pastel card: copy on top, illustration rising from the bottom. */
export default function BentoCard({ as: Heading = 'h3', tone = 'fog', title, body, detail, visual, icon, icons, className = '', horizontal = false, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 48, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex flex-col overflow-hidden rounded-3xl ${horizontal ? `lg:items-center ${className.includes('row-reverse') ? '' : 'lg:flex-row'}` : ''} ${TONES[tone]} ${className}`}
    >
      <div className={`p-7 sm:p-9 ${horizontal ? 'lg:w-1/2' : ''}`}>
        <Heading className="text-xl font-medium leading-snug tracking-[-0.025em] text-ink sm:text-2xl">{title}</Heading>
        <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-ink/75">{body}</p>
        {detail && <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/70">{detail}</p>}
        {children}
      </div>
      <div className={`mt-auto flex min-h-[270px] items-center px-6 pb-9 pt-2 transition-transform duration-700 ease-out group-hover:-translate-y-1.5 ${horizontal ? 'lg:mt-0 lg:w-1/2 lg:pt-9' : ''}`}>
        <Visual kind={visual} icon={icon} icons={icons} />
      </div>
    </motion.div>
  )
}
