import { Link } from 'react-router-dom'
import { SearchCheck, ArrowRight } from 'lucide-react'

/* Entry point to the "Track your application" page from the careers home. */
export default function CareersTrackCta() {
  return (
    <section className="relative bg-white pb-14 md:pb-20">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="reveal flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7 rounded-[22px] px-6 sm:px-9 py-7"
          style={{ background: '#f4f8ff', border: '1px solid #e0ecff' }}>
          <span className="w-12 h-12 rounded-[15px] flex items-center justify-center flex-shrink-0"
            style={{ background: 'var(--brand-gradient)', boxShadow: '0 8px 24px rgba(37,99,235,0.28)' }}>
            <SearchCheck size={20} className="text-white" />
          </span>
          <div className="flex-1 min-w-0">
            <h3 className="text-[15.5px] font-bold text-slate-900 mb-1.5">Already applied?</h3>
            <p className="text-[13px] text-slate-500 leading-[1.8]">
              Check where your application stands with your application ID and the email you applied with.
            </p>
          </div>
          <Link to="/careers/track"
            className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-[13px] font-bold
              bg-white text-blue-700 border border-blue-200 hover:border-blue-400 hover:-translate-y-0.5
              transition-all duration-300 whitespace-nowrap">
            Track your application <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
