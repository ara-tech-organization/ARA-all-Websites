import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import BookButton from './BookButton'
import { PLANS, PLAN_ROWS } from '../../lib/plans'

const ease = [0.16, 1, 0.3, 1]

export default function PricingPlans({ heading: Heading = 'h3' }) {
  const [cycle, setCycle] = useState('monthly')
  return (
    <div>
      <div role="group" aria-label="Billing cycle" className="mx-auto flex w-fit rounded-2xl border border-line bg-white p-1.5 shadow-soft">
        {['monthly', 'yearly'].map((c) => (
          <button key={c} type="button" aria-pressed={cycle === c} onClick={() => setCycle(c)} className={`relative cursor-pointer rounded-xl px-5 py-2.5 text-sm font-medium transition-colors ${cycle === c ? 'text-white' : 'text-ink-soft hover:text-ink'}`}>
            {cycle === c && <motion.span layoutId="billing-pill" className="absolute inset-0 rounded-xl bg-night" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span className="relative">
              {c === 'monthly' ? 'Monthly' : 'Yearly'}
              {c === 'yearly' && <span className={`ml-2 ${cycle === c ? 'text-gold' : 'text-brand-700'}`}>2 months free</span>}
            </span>
          </button>
        ))}
      </div>

      <div className="mx-auto mt-12 grid max-w-md items-center gap-5 lg:max-w-none lg:grid-cols-3">
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: i * 0.12, ease }}
            className={`rounded-3xl p-8 text-left sm:p-9 ${plan.recommended ? 'bg-night text-white shadow-lift lg:py-14' : 'border border-brand-200 bg-gradient-to-br from-[#fff5dd] via-white to-brand-50 text-ink'}`}
          >
            <div className="flex min-h-7 items-center justify-between gap-3">
              <Heading className="text-2xl font-medium tracking-[-0.03em]">{plan.name}</Heading>
              {plan.recommended && <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-night">Recommended</span>}
            </div>
            <div className="mt-6 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p key={cycle} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }} transition={{ duration: 0.22 }} className="text-[2.75rem] font-medium leading-tight tracking-[-0.045em]">
                  ₹{plan[cycle].toLocaleString('en-IN')}
                  <span className={`ml-1 text-base tracking-normal ${plan.recommended ? 'text-white/70' : 'text-ink-soft'}`}>/{cycle === 'monthly' ? 'month' : 'year'}</span>
                </motion.p>
              </AnimatePresence>
            </div>
            <p className={`mt-1 text-sm ${plan.recommended ? 'text-white/70' : 'text-ink-soft'}`}>excl. GST</p>
            <ul className={`mt-7 space-y-4 border-t pt-7 ${plan.recommended ? 'border-white/15' : 'border-line'}`}>
              {PLAN_ROWS.map((row) => (
                <li key={row.key} className="flex items-center gap-3 text-[0.95rem]">
                  <span className={`flex size-6 shrink-0 items-center justify-center rounded-lg ${plan.recommended ? 'bg-gold text-night' : 'bg-night text-gold'}`} aria-hidden="true">
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  <span className={plan.recommended ? 'text-white/80' : 'text-ink-soft'}>{row.label}</span>
                  <span className="ml-auto font-semibold">{plan[row.key]}</span>
                </li>
              ))}
            </ul>
            <BookButton message={`Hi, I'd like to book a free demo of ARA ChatPilot. I'm interested in the ${plan.name} plan (${cycle}).`} size="lg" variant={plan.recommended ? 'brand' : 'primary'} className="mt-9 w-full !justify-between">
              Book a Free Demo
            </BookButton>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
