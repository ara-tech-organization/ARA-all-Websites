import { useState, useEffect, useMemo, useCallback } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import {
  MapPin, Clock3, Briefcase, Users, CalendarDays, ArrowLeft, ArrowDown, ChevronRight, Rocket,
  AlertCircle, RefreshCw, SearchX, SearchCheck, CheckCircle2, Send,
} from 'lucide-react'
import useSEO from '../hooks/useSEO'
import Navbar from '../components/home/Navbar'
import Footer from '../components/home/Footer'
import ApplyForm from '../components/careers/ApplyForm'
import { fetchVacancy, mapSource, SCHEMA_EMPLOYMENT, CAREERS_NAME } from '../utils/careersApi'
import { ORG_NAME, JOB_LOCATION } from '../data/careers'

function Shell({ children }) {
  return (
    <>
      <Navbar />
      <main className="page-transition pt-[77px] lg:pt-[112px]" style={{ background: '#f6faff', minHeight: '100vh' }}>
        {children}
      </main>
      <Footer />
    </>
  )
}

function Message({ icon: Icon, tone, title, children, action }) {
  const red = tone === 'red'
  const accent = red ? '#dc2626' : '#2563eb'
  return (
    <Shell>
      <div className="max-w-[560px] mx-auto px-4 sm:px-6 py-14 md:py-24 animate-fade-in">
        <div className="rounded-[28px] bg-white overflow-hidden text-center"
          style={{ border: '1px solid #e3ecf8', boxShadow: '0 24px 70px rgba(37,99,235,0.12)' }}>

          {/* Soft top band with the icon sitting in concentric rings */}
          <div className="relative py-10"
            style={{ background: red
              ? 'linear-gradient(180deg,rgba(220,38,38,0.08),rgba(220,38,38,0.02))'
              : 'linear-gradient(180deg,rgba(37,99,235,0.10),rgba(37,99,235,0.02))' }}>
            <span className="relative inline-flex items-center justify-center w-[104px] h-[104px] rounded-full"
              style={{ background: red ? 'rgba(220,38,38,0.07)' : 'rgba(37,99,235,0.08)' }}>
              <span className="inline-flex items-center justify-center w-[72px] h-[72px] rounded-full bg-white"
                style={{ border: `1.5px solid ${red ? 'rgba(220,38,38,0.25)' : 'rgba(37,99,235,0.22)'}`, boxShadow: `0 12px 30px ${red ? 'rgba(220,38,38,0.16)' : 'rgba(37,99,235,0.18)'}` }}>
                <Icon size={28} style={{ color: accent }} />
              </span>
            </span>
          </div>

          <div className="px-7 sm:px-10 pt-7 pb-10">
            <h1 className="text-slate-900 leading-[1.2] tracking-[-0.6px] mb-3" style={{ fontSize: 'clamp(22px,3.4vw,28px)', fontWeight: 700 }}>
              {title}
            </h1>
            <p className="text-[14.5px] text-slate-500 leading-[1.85] max-w-[400px] mx-auto mb-8">{children}</p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              {action}
              <Link to="/careers"
                className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[13.5px] font-bold text-white
                  transition-all duration-300 hover:-translate-y-0.5">
                <ArrowLeft size={14} /> View open roles
              </Link>
            </div>

            <Link to="/careers/track"
              className="inline-flex items-center gap-2 mt-6 text-[13px] font-semibold text-slate-400 hover:text-blue-600 transition-colors">
              <SearchCheck size={14} /> Already applied? Track your application
            </Link>
          </div>
        </div>
      </div>
    </Shell>
  )
}

function DetailSkeleton() {
  return (
    <Shell>
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 md:px-8 py-12 space-y-5" role="status" aria-label="Loading role">
        <span className="block h-4 w-28 rounded bg-slate-200/70 animate-pulse" />
        <span className="block h-10 w-2/3 rounded bg-slate-200/70 animate-pulse" />
        <span className="block h-4 w-1/2 rounded bg-slate-200/70 animate-pulse" />
        <span className="block h-64 rounded-[24px] bg-white animate-pulse" />
      </div>
    </Shell>
  )
}

export default function JobDetailsPage() {
  const { publicKey } = useParams()
  const [params] = useSearchParams()
  const source = useMemo(() => mapSource(params.get('src')), [params])

  const [state, setState] = useState({ status: 'loading', vacancy: null, error: '' })
  const [attempt, setAttempt] = useState(0)

  /* Reset during render when the role changes (not in the effect) so a stale role
     never flashes while the next one loads. */
  const [loadedKey, setLoadedKey] = useState(publicKey)
  if (loadedKey !== publicKey) {
    setLoadedKey(publicKey)
    setState({ status: 'loading', vacancy: null, error: '' })
  }

  useEffect(() => {
    const ctrl = new AbortController()
    fetchVacancy(publicKey, CAREERS_NAME, ctrl.signal)
      .then(data => setState({ status: 'ready', vacancy: data?.vacancy || null, error: '' }))
      .catch(err => {
        if (err.name === 'AbortError') return
        setState({ status: err.status === 404 ? 'closed' : 'error', vacancy: null, error: err.message })
      })
    return () => ctrl.abort()
  }, [publicKey, attempt])

  const retry = useCallback(() => {
    setState({ status: 'loading', vacancy: null, error: '' })
    setAttempt(n => n + 1)
  }, [])

  const markClosed = useCallback(() => setState({ status: 'closed', vacancy: null, error: '' }), [])

  const { vacancy } = state

  const schema = useMemo(() => {
    if (!vacancy) return undefined
    const posted = new Date(vacancy.postedOn)
    return {
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      title: vacancy.title,
      description: vacancy.description || vacancy.title,
      ...(Number.isNaN(posted.getTime()) ? {} : { datePosted: posted.toISOString().slice(0, 10) }),
      employmentType: SCHEMA_EMPLOYMENT[vacancy.employmentType] || 'FULL_TIME',
      hiringOrganization: { '@type': 'Organization', name: ORG_NAME, sameAs: 'https://discovermarketing.co/' },
      jobLocation: JOB_LOCATION,
    }
  }, [vacancy])

  useSEO({
    title: vacancy ? `${vacancy.title} | Careers | ${ORG_NAME}` : `Careers | ${ORG_NAME}`,
    description: vacancy
      ? `Apply for ${vacancy.title}${vacancy.location ? ` in ${vacancy.location}` : ''} at ${ORG_NAME}.`
      : 'Explore career opportunities at ARA Discover Marketing.',
    keywords: 'careers at ara discover marketing, jobs in thanjavur',
    canonical: `https://discovermarketing.co/careers/${CAREERS_NAME}/${publicKey}`,
    schema,
  })

  if (state.status === 'loading') return <DetailSkeleton />

  if (state.status === 'closed') {
    return (
      <Message icon={SearchX} title="This role is no longer open">
        It may have been filled or taken down. Have a look at the roles we are hiring for right now.
      </Message>
    )
  }

  if (state.status === 'error') {
    return (
      <Message icon={AlertCircle} tone="red" title="We could not load this role"
        action={
          <button type="button" onClick={retry}
            className="btn-glow inline-flex items-center gap-2 px-7 py-3 rounded-full text-[13px] font-bold text-white
              transition-all duration-300 hover:-translate-y-0.5">
            <RefreshCw size={14} /> Try again
          </button>
        }>
        {state.error}
      </Message>
    )
  }

  const facts = [
    [MapPin,       'Location',   vacancy.location],
    [Briefcase,    'Job type',   vacancy.employmentType],
    [Clock3,       'Experience', vacancy.experienceRange],
    [Users,        'Openings',   vacancy.openings ? String(vacancy.openings) : ''],
    [CalendarDays, 'Posted on',  vacancy.postedOn],
  ].filter(([, , value]) => value)

  /* Turn the HR-written description into sections. Blank lines separate sections; a short
     first line with no full stop ("Job Summary", "Key Responsibilities") is the heading;
     lines starting "- " become real bullets; stray **bold** markers are stripped. */
  const sections = (vacancy.description || 'Details for this role will be shared during the interview process.')
    .replace(/\*\*/g, '')
    .split(/\n\s*\n/)
    .map(chunk => chunk.trim())
    .filter(Boolean)
    .map(chunk => {
      const lines = chunk.split('\n').map(l => l.trim()).filter(Boolean)
      const hasHeading = lines.length > 1 && lines[0].length <= 40 && !/[.:;,]$/.test(lines[0]) && !/^[-•*]\s/.test(lines[0])
      const heading = hasHeading ? lines.shift() : ''
      const bullets = lines.filter(l => /^[-•*]\s+/.test(l)).map(l => l.replace(/^[-•*]\s+/, ''))
      const text    = lines.filter(l => !/^[-•*]\s+/.test(l)).join(' ')
      return { heading, text, bullets }
    })

  const subtitle = [vacancy.department, vacancy.designation && vacancy.designation !== vacancy.title ? vacancy.designation : '']
    .filter(Boolean).join(' · ')

  /* Small labels below are <p>/<span>, not headings: index.css forces every h2/h3 to a
     large size with !important, which would blow up a label. */
  return (
    <>
      <Navbar />
      <main className="page-transition pt-[77px] lg:pt-[112px]" style={{ background: '#f4f7fc' }}>

        {/* ══ Job header ══ */}
        <section className="relative overflow-hidden" style={{ background: 'linear-gradient(120deg,#1d4ed8 0%,#14377f 55%,#0d2244 100%)' }}>
          <div className="absolute pointer-events-none rounded-full"
            style={{ top: '-60%', right: '-6%', width: '560px', height: '560px', background: 'var(--brand-gradient-glow-dark)' }} />
          <div className="relative max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 pt-7 md:pt-9 pb-8 md:pb-10 animate-fade-in">

            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[12.5px] font-medium text-white/60 mb-6">
              <Link to="/careers" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                <ArrowLeft size={13} /> Careers
              </Link>
              <ChevronRight size={12} />
              <span className="text-white truncate capitalize">{vacancy.title}</span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-5 min-w-0">
                <span className="hidden sm:flex w-16 h-16 rounded-[20px] items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', boxShadow: '0 14px 34px rgba(2,8,23,0.28)' }}>
                  <Rocket size={26} className="text-white" />
                </span>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full text-[11px] font-bold uppercase tracking-[0.14em]"
                    style={{ background: 'rgba(22,163,74,0.18)', color: '#86efac', border: '1px solid rgba(74,222,128,0.35)' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-dot" /> Open for applications
                  </span>
                  <h1 className="text-white leading-[1.1] tracking-[-1.2px] break-words capitalize"
                    style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 700 }}>
                    {vacancy.title}
                  </h1>
                  {subtitle && <p className="text-[14px] font-medium text-blue-200/80 mt-2">{subtitle}</p>}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
                <a href="#apply"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-[14px] font-bold bg-white text-blue-700
                    shadow-[0_12px_30px_rgba(2,8,23,0.3)] hover:bg-blue-50 transition-all duration-300 hover:-translate-y-0.5">
                  Apply now <ArrowDown size={15} />
                </a>
                <Link to="/careers/track"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[13.5px] font-semibold text-white/85
                    hover:text-white hover:bg-white/10 transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.2)' }}>
                  <SearchCheck size={15} /> Track application
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ══ Details ══ */}
        <section className="max-w-[1180px] mx-auto px-4 sm:px-6 md:px-8 py-10 md:py-14">
          <div className="grid lg:grid-cols-[1fr_340px] gap-6 lg:gap-8 items-start">

            {/* Description */}
            <article className="rounded-[24px] bg-white p-7 sm:p-10"
              style={{ border: '1px solid #e3ecf8', boxShadow: '0 10px 40px rgba(37,99,235,0.06)' }}>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600 mb-8">Job description</p>

              <div className="space-y-9">
                {sections.map((sec, i) => (
                  <div key={i}>
                    {sec.heading && (
                      <p className="flex items-center gap-3 text-[17px] font-bold text-slate-900 tracking-[-0.2px] mb-3.5">
                        <span className="w-1 h-5 rounded-full" style={{ background: 'var(--brand-gradient)' }} />
                        {sec.heading}
                      </p>
                    )}
                    {sec.text && <p className="text-[15px] text-slate-600 leading-[1.95] break-words">{sec.text}</p>}
                    {sec.bullets.length > 0 && (
                      <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2 mt-1">
                        {sec.bullets.map((b, j) => (
                          <li key={j} className="flex items-start gap-3 text-[14.5px] text-slate-600 leading-[1.75]">
                            <CheckCircle2 size={16} className="flex-shrink-0 mt-[5px] text-blue-500" />
                            <span className="break-words">{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-[24px] bg-white p-6 sm:p-7"
                style={{ border: '1px solid #e3ecf8', boxShadow: '0 10px 40px rgba(37,99,235,0.06)' }}>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600 mb-2">Job overview</p>
                <dl>
                  {facts.map(([Icon, label, value], i) => (
                    <div key={label} className="flex items-center gap-3.5 py-4" style={i ? { borderTop: '1px solid #eef4fc' } : undefined}>
                      <span className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(37,99,235,0.09)', border: '1px solid rgba(37,99,235,0.16)' }}>
                        <Icon size={16} style={{ color: '#2563eb' }} />
                      </span>
                      <div className="min-w-0">
                        <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-1">{label}</dt>
                        <dd className="text-[14.5px] font-semibold text-slate-800">{value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-[24px] p-7 text-white"
                style={{ background: 'linear-gradient(150deg,#1d4ed8 0%,#0d2244 100%)', boxShadow: '0 18px 44px rgba(29,78,216,0.28)' }}>
                <p className="text-[18px] font-bold leading-snug mb-2">Ready to join us?</p>
                <p className="text-[13px] leading-[1.8] text-white/65 mb-5">
                  Send your application below. You will get an application ID to track its progress at any time.
                </p>
                <a href="#apply"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full text-[13.5px] font-bold bg-white text-blue-700
                    hover:bg-blue-50 transition-colors duration-200">
                  Apply for this role <ArrowDown size={14} />
                </a>
              </div>
            </aside>
          </div>

          {/* ══ Apply form ══ */}
          <div id="apply" className="scroll-mt-28 mt-8 lg:mt-10">
            <div className="rounded-[24px] bg-white overflow-hidden"
              style={{ border: '1px solid #e3ecf8', boxShadow: '0 18px 60px rgba(37,99,235,0.1)' }}>
              <div className="flex items-center gap-4 px-7 sm:px-10 py-6" style={{ background: '#f8fbff', borderBottom: '1px solid #e3ecf8' }}>
                <span className="w-11 h-11 rounded-[13px] flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--brand-gradient)', boxShadow: '0 8px 22px rgba(37,99,235,0.28)' }}>
                  <Send size={18} className="text-white" />
                </span>
                <div>
                  <p className="text-[19px] font-bold text-slate-900 leading-snug">Apply for this role</p>
                  <p className="text-[12.5px] text-slate-500 mt-0.5">Fields marked * are required.</p>
                </div>
              </div>
              <div className="p-7 sm:p-10">
                <ApplyForm publicKey={publicKey} role={vacancy.title} source={source} onClosed={markClosed} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
