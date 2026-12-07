import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Hash, Mail, SearchCheck, Loader2, AlertCircle, ArrowLeft } from 'lucide-react'
import useSEO from '../hooks/useSEO'
import Navbar from '../components/home/Navbar'
import Footer from '../components/home/Footer'
import { Label, Err, TextField } from '../components/careers/formKit'
import { trackApplication, CAREERS_NAME } from '../utils/careersApi'

export default function TrackApplicationPage() {
  useSEO({
    title: 'Track Your Application | Careers | ARA Discover Marketing',
    description: 'Check the status of your job application at ARA Discover Marketing with your application ID and email.',
    keywords: 'track job application, ara discover marketing careers',
    canonical: 'https://discovermarketing.co/careers/track/',
  })

  const { state } = useLocation() // the thank-you page passes the ID and email along
  const [form, setForm]       = useState({ trackingCode: state?.trackingCode || '', email: state?.email || '' })
  const [errors, setErrors]   = useState({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const bind = key => ({
    id: `track-${key}`,
    value: form[key],
    error: errors[key],
    onChange: e => { setForm(prev => ({ ...prev, [key]: e.target.value })); setErrors(prev => ({ ...prev, [key]: '', submit: '' })) },
  })

  const handleSubmit = async e => {
    e.preventDefault()
    if (loading) return

    const errs = {}
    if (!form.email.trim()) errs.email = 'Enter the email you applied with'
    else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errs.email = 'Enter a valid email'
    if (Object.keys(errs).length) { setErrors(errs); return }

    setErrors({})
    setLoading(true)
    try {
      const result = await trackApplication(form.trackingCode, form.email, CAREERS_NAME)
      navigate('/careers/track/status', { state: { result } })
    } catch (err) {
      /* A 404 deliberately never says which of the two was wrong — show the API's text as-is. */
      setErrors({ submit: err.message })
    } finally {
      setLoading(false)
    }
  }

  const steps = [
    { icon: Hash,        title: 'Add your ID',      text: 'Optional — shown after you applied, e.g. ARA-2026-01.' },
    { icon: Mail,        title: 'Enter your email', text: 'Use the same address you applied with.' },
    { icon: SearchCheck, title: 'See your status',  text: 'Role, dates and any interview details appear instantly.' },
  ]

  return (
    <>
      <Navbar />
      <main className="page-transition pt-[77px] lg:pt-[112px]" style={{ background: '#f6faff', minHeight: '100vh' }}>
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 md:py-16">

          <Link to="/careers"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-500 hover:text-blue-600 transition-colors duration-200 mb-6">
            <ArrowLeft size={14} /> Back to careers
          </Link>

          <div className="grid lg:grid-cols-[1.2fr_0.8fr] rounded-[28px] overflow-hidden"
            style={{ border: '1px solid #e0ecff', boxShadow: '0 20px 70px rgba(37,99,235,0.12)' }}>

            {/* ── Dark guide panel ── */}
            <aside className="relative p-7 sm:p-10 text-white overflow-hidden"
              style={{ background: 'linear-gradient(160deg,#0a1a38 0%,#0d2244 55%,#12306a 100%)' }}>
              <div className="absolute pointer-events-none rounded-full"
                style={{ bottom: '-20%', right: '-25%', width: '380px', height: '380px', background: 'var(--brand-gradient-glow-dark)' }} />
              <div className="relative">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-[0.16em] text-blue-100 mb-6"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}>
                  <SearchCheck size={11} /> Application Tracker
                </span>
                <h1 className="text-[clamp(26px,3.6vw,38px)] font-bold leading-[1.15] tracking-[-1px] mb-4">
                  Where does your <span className="text-gradient-blue"
                    style={{ backgroundImage: 'linear-gradient(135deg,#dbeafe 0%,#93c5fd 45%,#60a5fa 100%)' }}>application</span> stand?
                </h1>
                <p className="text-[14px] leading-[1.85] text-white/60 mb-9">
                  Check your progress at ARA Discover Marketing in three quick steps.
                </p>

                <ol className="space-y-5">
                  {steps.map(({ icon: Icon, title, text }, i) => (
                    <li key={title} className="flex items-start gap-4">
                      <span className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
                        style={{ background: 'var(--brand-gradient)', boxShadow: '0 8px 22px rgba(37,99,235,0.32)' }}>
                        <Icon size={16} className="text-white" />
                      </span>
                      <span className="leading-snug pt-0.5">
                        <span className="block text-[14px] font-semibold">{i + 1}. {title}</span>
                        <span className="block text-[12.5px] text-white/55 mt-1">{text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>

            {/* ── Form + result ── */}
            <section className="bg-white p-6 sm:p-10">
              <h2 className="text-[20px] font-bold text-slate-900 tracking-[-0.4px] mb-1.5">Look up your application</h2>
              <p className="text-[13px] text-slate-500 mb-7">Both fields are required.</p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="space-y-5 mb-6">
                  <div>
                    <Label htmlFor="track-trackingCode">Application ID <span className="normal-case tracking-normal font-medium text-slate-400">(optional)</span></Label>
                    <TextField {...bind('trackingCode')} icon={Hash} placeholder="ARA-2026-01" autoComplete="off" autoCapitalize="characters" />
                    <Err msg={errors.trackingCode} />
                  </div>
                  <div>
                    <Label htmlFor="track-email">Email Address *</Label>
                    <TextField {...bind('email')} icon={Mail} type="email" placeholder="your@email.com" autoComplete="email" />
                    <Err msg={errors.email} />
                  </div>
                </div>

                {errors.submit && (
                  <div role="alert" className="flex items-start gap-3 px-4 py-3.5 rounded-[13px] mb-5"
                    style={{ background: 'rgba(220,38,38,0.06)', border: '1px solid rgba(220,38,38,0.2)' }}>
                    <AlertCircle size={15} className="flex-shrink-0 mt-0.5" style={{ color: '#dc2626' }} />
                    <p className="text-[12.5px] leading-[1.7]" style={{ color: '#b91c1c' }}>{errors.submit}</p>
                  </div>
                )}

                <button type="submit" disabled={loading}
                  className="btn-glow w-full flex items-center justify-center gap-2.5 py-4 rounded-full text-[14px] font-bold
                    text-white transition-all duration-300 disabled:opacity-75 disabled:cursor-not-allowed hover:-translate-y-0.5"
                  style={{ background: loading ? '#3b82f6' : 'var(--brand-gradient)', boxShadow: '0 10px 34px rgba(37,99,235,0.28)' }}>
                  {loading
                    ? <><Loader2 size={17} className="animate-spin" /> Checking...</>
                    : <><SearchCheck size={16} /> Check status</>}
                </button>
              </form>

            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
