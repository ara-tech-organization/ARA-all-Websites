import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Reveal from './Reveal'

export default function Faq({ items }) {
  const [openIndex, setOpenIndex] = useState(0)
  const half = Math.ceil(items.length / 2)

  const renderItem = (item, index) => {
    const isOpen = openIndex === index
    return (
      <Reveal key={item.question} delay={(index % half) * 0.07}>
        <div className={`rounded-2xl border transition-colors duration-300 ${isOpen ? 'border-brand-200 bg-gradient-to-br from-white to-[#fff6df]' : 'border-line bg-white/80 hover:border-brand-200'}`}>
          <button
            type="button"
            onClick={() => setOpenIndex(isOpen ? -1 : index)}
            aria-expanded={isOpen}
            className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left"
          >
            <span className="font-medium tracking-[-0.01em] text-ink">{item.question}</span>
            <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors ${isOpen ? 'bg-gold' : 'bg-ink/8'}`}>
              <Plus className={`size-4 transition-transform duration-300 ease-out ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true" />
            </span>
          </button>
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 text-[0.95rem] leading-relaxed text-ink-soft">{item.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    )
  }

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <div className="space-y-4">{items.slice(0, half).map((item, i) => renderItem(item, i))}</div>
      <div className="space-y-4">{items.slice(half).map((item, i) => renderItem(item, i + half))}</div>
    </div>
  )
}
