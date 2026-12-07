import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, SearchCheck, Users, Briefcase, Loader2, Inbox, AlertCircle, ChevronDown } from 'lucide-react'
import { jobPath } from '../../utils/careersApi'

const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

const GLASS = { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }
const PREVIEW_COUNT = 4

/* `status` / `vacancies` come from the Careers API (see useVacancies). */
export default function CareersHero({ status, vacancies }) {
  const loaded    = status === 'ready'
  const failed    = status === 'error'
  const openRoles = loaded ? vacancies : []
  /* Every status light follows the data — never claim "hiring" or "not hiring"
     while the list is loading or failed. */
  const isHiring  = openRoles.length > 0
  const isClosed  = loaded && !isHiring
  const preview   = openRoles.slice(0, PREVIEW_COUNT)
  const extra     = openRoles.length - preview.length

  const stats = [
    { icon: MapPin, label: 'Thanjavur' },
    { icon: Users,  label: 'On-site team' },
  ]

  return (
    /* The white strip clears the fixed navbar (92% opaque). */
    <section className="relative bg-white pt-[77px] lg:pt-[112px]">
      <div className="relative overflow-hidden"
        style={{ background: 'linear-gradient(120deg,#0a1a38 0%,#0d2244 55%,#12306a 100%)' }}>

        {/* Ambient light + diagonal grid */}
        <div className="absolute pointer-events-none rounded-full"
          style={{ top: '-30%', right: '-10%', width: '720px', height: '720px', background: 'var(--brand-gradient-glow-dark)' }} />
        <div className="absolute pointer-events-none rounded-full animate-orb-rev"
          style={{ bottom: '-35%', left: '-10%', width: '560px', height: '560px', background: 'var(--brand-gradient-glow-dark)' }} />
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 80% 90% at 70% 40%, #000 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 90% at 70% 40%, #000 20%, transparent 75%)',
          }} />

        <div className="relative z-10 max-w-[1180px] mx-auto px-5 sm:px-8 md:px-10 py-14 md:py-20 lg:py-24
          grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-14 items-center">

          {/* ══ Copy ══ */}
          <div>
            <span className="inline-flex items-center gap-2.5 px-4 py-2 mb-6 rounded-full text-[11px] font-bold
              uppercase tracking-[0.18em] text-blue-100 animate-hero-enter" style={GLASS}>
              <span className="relative flex w-2 h-2">
                {isHiring && <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 animate-pulse-dot" />}
                <span className={`relative inline-flex w-2 h-2 rounded-full ${isHiring ? 'bg-green-400' : isClosed ? 'bg-red-500' : 'bg-blue-400'}`} />
              </span>
              {isHiring ? "We're Hiring in Thanjavur" : isClosed ? 'Not Hiring Right Now' : 'Careers in Thanjavur'}
            </span>

            <h1 className="font-bold text-white leading-[1.08] tracking-[-1.8px] mb-6 animate-hero-d1"
              style={{ fontSize: 'clamp(32px,5vw,58px)' }}>
              Grow your career with{' '}
              <span className="text-gradient-blue"
                style={{ backgroundImage: 'linear-gradient(135deg,#dbeafe 0%,#93c5fd 45%,#60a5fa 100%)' }}>
                ARA Discover Marketing
              </span>
            </h1>

            <p className="text-[16px] leading-[1.9] max-w-[540px] mb-8 text-white/60 animate-hero-d2">
              Join a growing digital marketing team in Thanjavur. We&apos;re looking for motivated people
              across SEO, content, social media, web development and business development.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-9 animate-hero-d4">
              <button type="button" onClick={() => scrollTo('current-openings')}
                className="btn-glow inline-flex items-center gap-2.5 px-8 py-3.5 text-white rounded-full font-bold text-[14px] transition-all duration-300">
                View Open Roles <ArrowRight size={15} />
              </button>
              <Link to="/careers/track"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-[14px]
                  text-white/85 hover:text-white hover:bg-white/10 transition-all duration-300" style={GLASS}>
                <SearchCheck size={15} /> Track Application
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 animate-hero-d5">
              {stats.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2 text-[13px] font-medium text-white/60">
                  <Icon size={14} className="text-blue-300" /> {label}
                </span>
              ))}
            </div>
          </div>

          {/* ══ Live role board ══ */}
          <div className="rounded-[26px] p-5 sm:p-6 animate-hero-d3"
            style={{ ...GLASS, boxShadow: '0 30px 80px rgba(2,8,23,0.45)', backdropFilter: 'blur(14px)' }}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/50">Open positions</span>
              {!isClosed && !failed && (
                <span className="inline-flex items-baseline gap-1.5">
                  <span className="text-[34px] font-bold text-white leading-none tracking-[-1px]">
                    {loaded ? String(openRoles.length).padStart(2, '0') : '--'}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-white/45">live</span>
                </span>
              )}
            </div>

            <div className="space-y-2.5">
              {!loaded && !failed && (
                <p className="flex items-center gap-2.5 px-4 py-6 text-[13px] text-white/55">
                  <Loader2 size={15} className="animate-spin" /> Loading roles...
                </p>
              )}
              {/* No roles (empty list or API unavailable): same row shape as a real role,
                  muted and not clickable, so the panel keeps its rhythm. */}
              {(failed || isClosed) && (
                <div className="flex items-center gap-3.5 px-4 py-3.5 rounded-[16px]"
                  style={{ ...GLASS, borderStyle: 'dashed' }}>
                  <span className="w-9 h-9 rounded-[11px] flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)' }}>
                    {failed ? <AlertCircle size={15} className="text-blue-200" /> : <Inbox size={15} className="text-blue-200" />}
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-[14px] font-semibold text-white">Currently no roles available</span>
                    <span className="block text-[11.5px] text-white/50 mt-1">Please check back soon</span>
                  </span>
                </div>
              )}
              {preview.map(job => (
                <Link key={job.publicKey} to={jobPath(job.publicKey)}
                  className="group flex items-center gap-3.5 px-4 py-3.5 rounded-[16px] transition-all duration-300
                    hover:bg-blue-500/20 hover:border-blue-400/40" style={GLASS}>
                  <span className="w-9 h-9 rounded-[11px] flex items-center justify-center flex-shrink-0"
                    style={{ background: 'var(--brand-gradient)', boxShadow: '0 8px 22px rgba(37,99,235,0.32)' }}>
                    <Briefcase size={15} className="text-white" />
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-[14px] font-semibold text-white truncate capitalize">{job.title}</span>
                    {job.department && <span className="block text-[11.5px] text-white/50 mt-1 truncate">{job.department}</span>}
                  </span>
                  <ArrowRight size={14} className="text-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white" />
                </Link>
              ))}
            </div>

            {extra > 0 && (
              <button type="button" onClick={() => scrollTo('current-openings')}
                className="group mt-3.5 w-full flex flex-col items-center gap-1 py-2.5 rounded-[14px] text-[12.5px] font-semibold
                  text-blue-300 hover:text-white hover:bg-white/10 transition-all duration-300">
                +{extra} more {extra === 1 ? 'role' : 'roles'} — view all
                <ChevronDown size={18} className="animate-bounce" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
