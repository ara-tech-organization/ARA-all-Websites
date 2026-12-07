import { Link, Navigate, useLocation } from 'react-router-dom'
import {
  ArrowLeft, Hash, Briefcase, CalendarDays, RefreshCw, Video, Info, SearchCheck, ArrowRight,
  Hourglass, Eye, MessageSquareText, PauseCircle, PartyPopper, HeartHandshake,
} from 'lucide-react'
import useSEO from '../hooks/useSEO'
import Navbar from '../components/home/Navbar'
import Footer from '../components/home/Footer'

/* The five status labels the API can return: colour, icon and the plain-language
   explanation shown to the applicant. Anything unexpected falls back to the first. */
const STATUS = {
  'Application received': {
    icon: Hourglass, bg: 'rgba(37,99,235,0.09)', fg: '#1d4ed8', border: 'rgba(37,99,235,0.24)',
    description: 'We have received your application and it is in our queue. Our HR team will begin reviewing it shortly — there is nothing more you need to do right now.',
  },
  'Under review': {
    icon: Eye, bg: 'rgba(245,158,11,0.10)', fg: '#b45309', border: 'rgba(245,158,11,0.28)',
    description: 'Our HR team is currently going through your profile against the role. If your experience matches, we will contact you by phone or email to schedule the next step.',
  },
  'On hold': {
    icon: PauseCircle, bg: 'rgba(100,116,139,0.10)', fg: '#475569', border: 'rgba(100,116,139,0.26)',
    description: 'Your application is on hold for now. This is not a rejection — we may come back to it once the hiring plan for this role is clearer. We will reach out if anything changes.',
  },
  'Selected': {
    icon: PartyPopper, bg: 'rgba(22,163,74,0.09)', fg: '#15803d', border: 'rgba(22,163,74,0.26)',
    description: 'Congratulations! You have been selected. Our HR team will contact you with the offer details and joining formalities.',
  },
  'Not moving forward at this time': {
    icon: HeartHandshake, bg: 'rgba(220,38,38,0.07)', fg: '#b91c1c', border: 'rgba(220,38,38,0.22)',
    description: 'Thank you for your interest in ARA Discover Marketing. We are not moving forward with your application for this role at this time, but we appreciate the effort and encourage you to apply again later.',
  },
}

function Row({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-3.5 py-4" style={{ borderTop: '1px solid #eef4fc' }}>
      <span className="w-9 h-9 rounded-[11px] flex items-center justify-center flex-shrink-0"
        style={{ background: 'rgba(37,99,235,0.09)', border: '1px solid rgba(37,99,235,0.16)' }}>
        <Icon size={14} style={{ color: '#2563eb' }} />
      </span>
      <span className="min-w-0 leading-none pt-0.5">
        <span className="block text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-1.5">{label}</span>
        <span className="block text-[14px] font-semibold text-slate-800 leading-[1.5]">{children}</span>
      </span>
    </div>
  )
}

/* One application: status banner with its explanation, then the details. */
function ApplicationCard({ app }) {
  const tone = STATUS[app.status] || STATUS['Application received']
  const StatusIcon = tone.icon
  const { interview, nextStep } = app
  const id = app.applicationId || app.trackingCode

  return (
    <div className="animate-fade-in rounded-[28px] bg-white overflow-hidden"
      style={{ border: '1px solid #e0ecff', boxShadow: '0 20px 70px rgba(37,99,235,0.12)' }}>

      <div className="px-6 sm:px-10 pt-8 pb-8 sm:pt-10 sm:pb-9" style={{ background: tone.bg, borderBottom: `1px solid ${tone.border}` }}>
        <div className="flex items-center gap-4">
          <span className="w-14 h-14 rounded-[17px] flex items-center justify-center flex-shrink-0 bg-white"
            style={{ border: `1.5px solid ${tone.border}`, boxShadow: `0 10px 26px ${tone.border}` }}>
            <StatusIcon size={24} style={{ color: tone.fg }} />
          </span>
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.18em] text-slate-500 mb-1.5">
              <SearchCheck size={12} /> Application status
            </p>
            <p className="text-[clamp(22px,3.2vw,32px)] font-bold tracking-[-0.6px] leading-[1.15]" style={{ color: tone.fg }}>
              {app.status}
            </p>
          </div>
        </div>

        {app.rejectReason ? (
          /* Kind but professional: a thank-you first, the feedback second, a way forward last. */
          <div className="mt-6">
            <p className="text-[14.5px] leading-[1.85] text-slate-600 max-w-[680px] mb-5">
              Thank you for the time and effort you put into your application. After careful consideration,
              we will not be taking it forward for this role at this time.
            </p>
            <div className="rounded-[18px] bg-white overflow-hidden flex"
              style={{ border: '1px solid rgba(220,38,38,0.2)', boxShadow: '0 10px 28px rgba(220,38,38,0.08)' }}>
              <span className="w-1.5 flex-shrink-0" style={{ background: 'linear-gradient(180deg,#ef4444,#991b1b)' }} />
              <div className="px-5 sm:px-6 py-5 min-w-0">
                <p className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                  <MessageSquareText size={13} /> Feedback from our team
                </p>
                <p className="text-[clamp(17px,2.2vw,20px)] font-semibold leading-[1.45] text-slate-800 break-words">
                  {app.rejectReason}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p className="mt-5 text-[14.5px] leading-[1.85] text-slate-600 max-w-[680px]">{tone.description}</p>
        )}
      </div>

      <div className="px-6 sm:px-10 pt-2 pb-4 grid md:grid-cols-2 md:gap-x-10">
        {id && <Row icon={Hash} label="Application ID">{id}</Row>}
        <Row icon={Briefcase} label="Role">{app.role}</Row>
        <Row icon={CalendarDays} label="Applied on">{app.appliedOn}</Row>
        {app.lastUpdated && <Row icon={RefreshCw} label="Last updated">{app.lastUpdated}</Row>}
        {interview && (
          <Row icon={Video} label="Interview">
            {interview.date}{interview.time ? ` · ${interview.time}` : ''}{interview.mode ? ` · ${interview.mode}` : ''}
          </Row>
        )}
        {nextStep?.canApplyAgainOn && (
          <Row icon={Info} label="You can apply again on">{nextStep.canApplyAgainOn}</Row>
        )}
      </div>
    </div>
  )
}

/* Reached from the tracker with the API result in router state; a direct visit
   has nothing to show, so it goes back to the lookup form. An email-only lookup
   returns { count, applications[] }; an ID lookup returns a single application. */
export default function TrackStatusPage() {
  const { state } = useLocation()
  const result = state?.result
  const applications = Array.isArray(result?.applications) ? result.applications : result ? [result] : []

  useSEO({
    title: 'Application Status | Careers | ARA Discover Marketing',
    description: 'The current status of your application at ARA Discover Marketing.',
    canonical: 'https://discovermarketing.co/careers/track/status/',
  })

  if (!applications.length) return <Navigate to="/careers/track" replace />

  return (
    <>
      <Navbar />
      <main className="page-transition pt-[77px] lg:pt-[112px]" style={{ background: '#f6faff', minHeight: '100vh' }}>
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 md:py-16">

          <Link to="/careers/track"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-500 hover:text-blue-600 transition-colors duration-200 mb-6">
            <ArrowLeft size={14} /> Track another application
          </Link>

          {applications.length > 1 && (
            <p className="text-[13px] font-semibold text-slate-500 mb-5">{applications.length} applications found for this email</p>
          )}

          <div className="space-y-6">
            {applications.map((app, i) => <ApplicationCard key={app.applicationId || app.trackingCode || i} app={app} />)}
          </div>

          <div className="mt-8">
            <Link to="/careers"
              className="btn-glow inline-flex items-center gap-2 px-7 py-3 rounded-full text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5">
              Explore open roles <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
