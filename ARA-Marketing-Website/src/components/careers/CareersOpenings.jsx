import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, MapPin, Clock3, Users, CalendarDays, ArrowRight, Inbox, LayoutGrid, RefreshCw, AlertCircle, ChevronDown } from 'lucide-react'
import SectionDecor from '../common/SectionDecor'
import { jobPath } from '../../utils/careersApi'

/* The list is fetched after mount, so nothing in here uses the `reveal` class —
   its observer only runs once, and late-mounted content would stay at opacity 0.
   `animate-fade-in` plays on mount instead. */

/* 12 roles per "page" — View more reveals the next 12. */
const PAGE_SIZE = 12

function OpeningCard({ job }) {
  const chips = [
    [MapPin,    job.location],
    [Clock3,    job.experienceRange],
    [Briefcase, job.employmentType],
    [Users,     job.openings ? `${job.openings} ${job.openings === 1 ? 'opening' : 'openings'}` : ''],
  ].filter(([, value]) => value)

  return (
    <Link to={jobPath(job.publicKey)}
      className={`group relative flex flex-col rounded-[22px] bg-white overflow-hidden p-6 sm:p-7 ${CELL}
        transition-all duration-300 hover:-translate-y-1.5`}
      style={{ border: '1px solid #dbeafe', boxShadow: '0 3px 18px rgba(37,99,235,0.06)' }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = '#93c5fd'; e.currentTarget.style.boxShadow = '0 18px 50px rgba(37,99,235,0.14)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = '#dbeafe'; e.currentTarget.style.boxShadow = '0 3px 18px rgba(37,99,235,0.06)' }}>

      {/* Top accent line */}
      <span className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: 'var(--brand-gradient-soft)' }} />

      <div className="flex items-center justify-between gap-3 mb-5">
        <span className="w-12 h-12 rounded-[15px] flex items-center justify-center flex-shrink-0
          transition-transform duration-300 group-hover:scale-105"
          style={{ background: 'rgba(37,99,235,0.09)', border: '1.5px solid rgba(37,99,235,0.18)' }}>
          <Briefcase size={19} style={{ color: '#2563eb' }} />
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-bold whitespace-nowrap"
          style={{ background: 'rgba(22,163,74,0.09)', color: '#15803d', border: '1px solid rgba(22,163,74,0.26)' }}>
          <span className="w-[7px] h-[7px] rounded-full animate-pulse-dot" style={{ background: '#16a34a' }} />
          Hiring
        </span>
      </div>

      <h3 className="text-[16.5px] font-bold leading-snug text-slate-900 mb-1.5 capitalize">{job.title}</h3>
      {job.department && <p className="text-[12px] font-semibold text-blue-600 mb-3">{job.department}</p>}

      {job.description && (
        <p className="text-[13px] leading-[1.85] mb-5 text-slate-500 line-clamp-3">{job.description}</p>
      )}

      <div className="flex flex-wrap gap-2 mb-6">
        {chips.map(([Icon, value]) => (
          <span key={value}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11.5px] font-medium text-slate-500"
            style={{ background: '#f8fafc', border: '1px solid #eef2f7' }}>
            <Icon size={11} className="text-blue-500" /> {value}
          </span>
        ))}
      </div>

      {/* mt-auto pins the footer to the card bottom so a row of cards lines up */}
      <div className="mt-auto pt-5 flex items-center justify-between gap-3" style={{ borderTop: '1px solid #eef2f7' }}>
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-slate-400">
          {job.postedOn && <><CalendarDays size={11} /> {job.postedOn}</>}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-blue-600">
          View &amp; Apply
          <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

/* Cards stay left-aligned (an incomplete last row starts from the left); only the
   section heading is centred. Widths subtract the gaps (gap-5 = 20px, lg gap-6 = 24px)
   so 2 / 3 cards fit per row. */
const GRID = 'flex flex-wrap justify-start gap-5 lg:gap-6'
const CELL = 'w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-16px)]'

function CardSkeleton() {
  return (
    <div className={`rounded-[22px] bg-white p-7 space-y-4 ${CELL}`} style={{ border: '1px solid #eef2f7' }} aria-hidden="true">
      <span className="block w-12 h-12 rounded-[15px] bg-slate-100 animate-pulse" />
      <span className="block h-4 w-2/3 rounded bg-slate-100 animate-pulse" />
      <span className="block h-3 w-full rounded bg-slate-100 animate-pulse" />
      <span className="block h-3 w-4/5 rounded bg-slate-100 animate-pulse" />
    </div>
  )
}

function Notice({ icon: Icon, tone = 'blue', title, children, actions }) {
  const red = tone === 'red'
  return (
    <div className="animate-fade-in max-w-[620px] mx-auto text-center rounded-[24px] bg-white px-7 py-12"
      style={{ border: `1px solid ${red ? '#fecaca' : '#dbeafe'}`, boxShadow: '0 6px 28px rgba(37,99,235,0.07)' }}>
      <div className="w-14 h-14 rounded-[17px] flex items-center justify-center mx-auto mb-5"
        style={red
          ? { background: 'rgba(220,38,38,0.08)', border: '1.5px solid rgba(220,38,38,0.2)' }
          : { background: 'rgba(37,99,235,0.09)', border: '1.5px solid rgba(37,99,235,0.18)' }}>
        <Icon size={22} style={{ color: red ? '#dc2626' : '#2563eb' }} />
      </div>
      <h3 className="text-[15px] font-bold text-slate-900 mb-2.5">{title}</h3>
      <p className="text-[13.5px] text-slate-500 leading-[1.9] mb-7 max-w-[440px] mx-auto">{children}</p>
      <div className="flex flex-wrap items-center justify-center gap-3">{actions}</div>
    </div>
  )
}

export default function CareersOpenings({ status, vacancies, error, onRetry }) {
  const count = vacancies.length
  const [shown, setShown] = useState(PAGE_SIZE)
  const visible   = vacancies.slice(0, shown)
  const remaining = count - visible.length

  return (
    <section id="current-openings" className="relative py-14 md:py-20 lg:py-24 bg-white overflow-hidden">
      <SectionDecor variant="c" />

      <div className="relative z-10 max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8">

        <div className="max-w-[640px] mx-auto text-center mb-9 md:mb-12 reveal">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 text-blue-600
            border border-blue-100 rounded-full text-[11px] font-bold uppercase tracking-[0.16em] mb-6">
            <LayoutGrid size={11} /> Open Positions
          </span>
          <h2 className="text-[clamp(26px,3vw,42px)] font-bold text-slate-900 leading-[1.15] tracking-[-1px] mb-5">
            Current <span className="text-gradient-blue">Openings</span>
          </h2>
          <p className="text-[15px] text-slate-500 leading-[1.95]">
            {status === 'ready' && count > 0
              ? `We are currently hiring for ${count} ${count === 1 ? 'role' : 'roles'}. Pick a role to read the full details and apply online.`
              : status === 'ready'
                ? 'We are not hiring for a specific role at the moment. Please check back soon.'
                : 'Roles we are hiring for right now.'}
          </p>
        </div>

        {status === 'loading' && (
          <div className={GRID} role="status" aria-label="Loading open roles">
            <CardSkeleton /><CardSkeleton /><CardSkeleton />
          </div>
        )}

        {status === 'error' && (
          <Notice icon={AlertCircle} tone="red" title="We could not load the open roles"
            actions={
              <>
                <button type="button" onClick={onRetry}
                  className="btn-glow inline-flex items-center gap-2 px-7 py-3 rounded-full text-[13px] font-bold text-white
                    transition-all duration-300 hover:-translate-y-0.5">
                  <RefreshCw size={14} /> Try again
                </button>
              </>
            }>
            {error || 'Something went wrong while loading the list.'}
          </Notice>
        )}

        {status === 'ready' && count === 0 && (
          <Notice icon={Inbox} title="There are no open roles right now"
            >
            Please check back soon — new roles appear here as soon as they are published.
          </Notice>
        )}

        {status === 'ready' && count > 0 && (
          <>
            <div className={`${GRID} animate-fade-in`}>
              {visible.map(job => <OpeningCard key={job.publicKey} job={job} />)}
            </div>

            {remaining > 0 && (
              <div className="mt-10 md:mt-12 flex flex-col items-center gap-3">
                <button type="button" onClick={() => setShown(n => n + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-[13.5px] font-bold bg-white
                    text-blue-700 border border-blue-200 hover:border-blue-400 hover:-translate-y-0.5
                    transition-all duration-300"
                  style={{ boxShadow: '0 6px 22px rgba(37,99,235,0.10)' }}>
                  View more roles <ChevronDown size={15} />
                </button>
                <span className="text-[12px] text-slate-400">
                  Showing {visible.length} of {count} roles
                </span>
              </div>
            )}
          </>
        )}

      </div>
    </section>
  )
}
