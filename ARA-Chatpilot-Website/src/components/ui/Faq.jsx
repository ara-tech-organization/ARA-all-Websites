import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Reveal from './Reveal'

export default function Faq({ items }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white p-2 sm:p-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        return (
          <Reveal key={item.question} delay={index * 0.05}>
            <div>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left sm:px-5"
              >
                <span className="text-[0.95rem] font-medium text-ink">{item.question}</span>
                <Plus
                  className={`size-5 shrink-0 text-ink-soft transition-transform duration-300 ease-out ${isOpen ? 'rotate-45' : ''}`}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-4 pb-5 text-[0.95rem] leading-relaxed text-ink-soft sm:px-5">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        )
      })}
    </div>
  )
}
