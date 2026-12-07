import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  User, Mail, Building2, Clock3, IndianRupee, CalendarClock,
  FileUp, FileText, X, Send, Loader2, AlertCircle,
} from 'lucide-react'
import { applyToVacancy, sendCareerMail } from '../../utils/careersApi'
import { saveApplication } from '../../utils/applicationStore'
import { RESUME_ACCEPT, APPLY_RESUME_MAX_BYTES } from '../../data/careers'
import { Label, Hint, Err, TextField } from './formKit'
import CountrySelect from './CountrySelect'
import { formatSize, inputBase, inputErr, inputFocus, inputBlur } from './formStyles'

/* India is the default and must be exactly 10 digits starting 6-9; every other
   country accepts 7 to 15 digits. */
const isIndia = code => code === '+91'

const EMPTY = {
  fullName: '', email: '', phoneCode: '+91', phone: '', currentCompany: '',
  experienceYears: '', expectedSalary: '', noticePeriod: '',
  resume: null, website: '', // website = honeypot, must stay empty
}

/* Mirrors the rules in the API guide so people see the problem before they wait
   on a round trip. The server still has the final say. */
function validate(f) {
  const e = {}
  const name = f.fullName.trim()
  if (!name) e.fullName = 'Full name is required'
  else if (name.length < 2) e.fullName = 'Enter your full name'
  else if (!/^[\p{L}][\p{L} .'-]*$/u.test(name)) e.fullName = "Use letters, spaces, . ' and - only"
  else if (name.length > 120) e.fullName = 'Keep your name under 120 characters'

  const email = f.email.trim()
  if (!email) e.email = 'Email address is required'
  else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = 'Enter a valid email'
  else if (email.length > 120) e.email = 'Keep your email under 120 characters'

  const phone = f.phone
  if (!phone) e.phone = 'Phone number is required'
  else if (isIndia(f.phoneCode)) {
    if (!/^[6-9]\d{9}$/.test(phone)) e.phone = 'Enter a valid 10-digit mobile number'
  } else if (!/^\d{7,15}$/.test(phone)) e.phone = 'Enter 7 to 15 digits'

  if (f.currentCompany.trim() && f.currentCompany.trim().length < 2) e.currentCompany = 'Enter the full company name'
  else if (f.currentCompany.trim().length > 120) e.currentCompany = 'Keep this under 120 characters'

  const exp = f.experienceYears.trim()
  if (exp && !(Number(exp) >= 0 && Number(exp) <= 60)) e.experienceYears = 'Enter a number from 0 to 60'

  const sal = f.expectedSalary.trim()
  if (sal && !(Number(sal) >= 0 && Number(sal) <= 100000000)) e.expectedSalary = 'Enter a valid yearly amount'

  if (f.noticePeriod.trim() && !/[0-9a-zA-Z]/.test(f.noticePeriod)) e.noticePeriod = 'Enter a valid notice period, e.g. 30 days'
  else if (f.noticePeriod.trim().length >= 30) e.noticePeriod = 'Keep this under 30 characters'

  if (!f.resume) e.resume = 'Please upload your resume'
  return e
}

/* A 400 names the field in its message — point at it when we can. */
function fieldFromMessage(message) {
  const m = message.toLowerCase()
  if (m.includes('email'))      return 'email'
  if (m.includes('phone'))      return 'phone'
  if (m.includes('name'))       return 'fullName'
  if (m.includes('experience')) return 'experienceYears'
  if (m.includes('salary'))     return 'expectedSalary'
  if (m.includes('notice'))     return 'noticePeriod'
  if (m.includes('resume') || m.includes('file')) return 'resume'
  return null
}

export default function ApplyForm({ publicKey, role, source, onClosed }) {
  const [form, setForm]       = useState(EMPTY)
  const [errors, setErrors]   = useState({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const fileRef = useRef(null)

  const clearError = key => errors[key] && setErrors(prev => ({ ...prev, [key]: '' }))

  /* Validate a field as soon as the user leaves it, not only on submit. */
  const checkField = key => setErrors(prev => ({ ...prev, [key]: validate(form)[key] || '' }))

  const bind = key => ({
    id: `apply-${key}`,
    value: form[key],
    error: errors[key],
    onBlur: () => checkField(key),
    onChange: e => { setForm(prev => ({ ...prev, [key]: e.target.value })); clearError(key) },
  })

  const handleFile = e => {
    const file = e.target.files?.[0]
    if (!file) return
    const ext = '.' + file.name.split('.').pop().toLowerCase()
    if (!RESUME_ACCEPT.split(',').includes(ext)) {
      setErrors(prev => ({ ...prev, resume: 'Accepted formats: PDF, DOC, DOCX' }))
      e.target.value = ''
      return
    }
    if (file.size > APPLY_RESUME_MAX_BYTES) {
      setErrors(prev => ({ ...prev, resume: `File is too large — maximum ${formatSize(APPLY_RESUME_MAX_BYTES)}` }))
      e.target.value = ''
      return
    }
    setForm(prev => ({ ...prev, resume: file }))
    setErrors(prev => ({ ...prev, resume: '' }))
  }

  const clearFile = () => {
    setForm(prev => ({ ...prev, resume: null }))
    if (fileRef.current) fileRef.current.value = ''
  }

  const handleSubmit = async e => {
    e.preventDefault()
    if (loading) return
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }

    setErrors({})
    setLoading(true)
    try {
      const payload = { ...form, phone: `${form.phoneCode} ${form.phone}`, source }
      const data = await applyToVacancy(publicKey, payload)
      /* Once the HRMS has accepted it, also email HR + the applicant. Not awaited, so a
         slow or failing mailer can never delay or break the submission. */
      sendCareerMail(payload, role, data?.trackingCode)
      /* The tracking code is generated by the API — hand it to the thank-you page,
         and keep a copy so a reload there does not lose it. */
      const application = { submitted: true, trackingCode: data?.trackingCode || '', role, email: form.email.trim() }
      saveApplication(application)
      navigate('/careers/thank-you', { state: application })
    } catch (err) {
      /* 404 = the role closed while the form was open. */
      if (err.status === 404) { onClosed?.(); return }
      /* 400 / 409 / 429: show the API's own message. Only a 5xx gets our wording. */
      const message = err.status >= 500
        ? 'We could not submit your application. Please try again.'
        : err.message
      const field = err.status === 400 ? fieldFromMessage(message) : null
      setErrors(field ? { [field]: message } : { submit: message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
        <div>
          <Label htmlFor="apply-fullName">Full Name *</Label>
          <TextField {...bind('fullName')} icon={User} placeholder="Your full name" autoComplete="name" maxLength={120} />
          <Err msg={errors.fullName} />
        </div>
        <div>
          <Label htmlFor="apply-email">Email Address *</Label>
          <TextField {...bind('email')} icon={Mail} type="email" placeholder="your@email.com" autoComplete="email" maxLength={120} />
          <Err msg={errors.email} />
        </div>
        <div>
          <Label htmlFor="apply-phone">Phone Number *</Label>
          <div className="flex gap-2">
            <CountrySelect value={form.phoneCode} error={errors.phone}
              onChange={code => { setForm(prev => ({ ...prev, phoneCode: code, phone: '' })); clearError('phone') }} />
            <input id="apply-phone" type="tel" inputMode="numeric" autoComplete="tel-national"
              value={form.phone} maxLength={isIndia(form.phoneCode) ? 10 : 15}
              placeholder={isIndia(form.phoneCode) ? '98765 43210' : 'Phone number'}
              aria-invalid={Boolean(errors.phone)}
              onChange={e => { setForm(prev => ({ ...prev, phone: e.target.value.replace(/\D/g, '') })); clearError('phone') }}
              className="min-w-0 flex-1 px-4 py-3.5 text-[13.5px] placeholder:text-slate-400"
              style={{ ...inputBase, ...(errors.phone ? inputErr : {}) }}
              onFocus={e => Object.assign(e.target.style, inputFocus)}
              onBlur={e => { Object.assign(e.target.style, errors.phone ? inputErr : inputBlur); checkField('phone') }} />
          </div>
          {errors.phone ? <Err msg={errors.phone} /> : <Hint>{isIndia(form.phoneCode) ? '10-digit mobile number' : '7 to 15 digits'}</Hint>}
        </div>
        <div>
          <Label htmlFor="apply-currentCompany">Current Company</Label>
          <TextField {...bind('currentCompany')} icon={Building2} placeholder="Blank if fresher" maxLength={120} />
          <Err msg={errors.currentCompany} />
        </div>
        <div>
          <Label htmlFor="apply-experienceYears">Experience (Years)</Label>
          <TextField {...bind('experienceYears')} icon={Clock3} type="number" inputMode="decimal" min="0" max="60" step="any" placeholder="e.g. 3" />
          {errors.experienceYears ? <Err msg={errors.experienceYears} /> : <Hint>A number from 0 to 60</Hint>}
        </div>
        <div>
          <Label htmlFor="apply-expectedSalary">Expected Salary</Label>
          <TextField {...bind('expectedSalary')} icon={IndianRupee} type="number" inputMode="numeric" min="0" placeholder="Per year, e.g. 600000" />
          <Err msg={errors.expectedSalary} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="apply-noticePeriod">Notice Period</Label>
          <TextField {...bind('noticePeriod')} icon={CalendarClock} placeholder="e.g. 30 days" maxLength={29} />
          <Err msg={errors.noticePeriod} />
        </div>
      </div>

      {/* Honeypot — hidden from people and assistive tech, never labelled or
          auto-filled. A bot that fills it gets a fake success and stores nothing. */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
        <input type="text" name="website" tabIndex={-1} autoComplete="off"
          value={form.website} onChange={e => setForm(prev => ({ ...prev, website: e.target.value }))} />
      </div>

      {/* Resume */}
      <div className="mb-7">
        <Label>Resume / CV *</Label>
        <input ref={fileRef} type="file" accept={RESUME_ACCEPT} onChange={handleFile} className="hidden" />

        {form.resume ? (
          <div className="flex items-center gap-3.5 px-5 py-4 rounded-[13px]"
            style={{ background: '#eff6ff', border: '1.5px solid #bfdbfe' }}>
            <div className="w-10 h-10 rounded-[12px] flex items-center justify-center flex-shrink-0"
              style={{ background: 'var(--brand-gradient)', boxShadow: '0 6px 18px rgba(37,99,235,0.28)' }}>
              <FileText size={17} className="text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-slate-800 truncate">{form.resume.name}</p>
              <p className="text-[11px] text-slate-400 mt-0.5">{formatSize(form.resume.size)} · ready to submit</p>
            </div>
            <button type="button" onClick={clearFile} aria-label="Remove file"
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
                text-slate-400 hover:text-red-500 hover:bg-white transition-all duration-200">
              <X size={15} />
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => fileRef.current?.click()}
            className="group w-full flex flex-col items-center justify-center gap-2.5 px-4 py-8 rounded-[16px]
              transition-all duration-300 hover:bg-blue-50/50"
            style={{
              background: '#fbfdff',
              border: errors.resume ? '1.5px dashed rgba(248,113,113,0.7)' : '1.5px dashed #c7dcff',
            }}>
            <div className="w-12 h-12 rounded-[15px] flex items-center justify-center transition-transform duration-300
              group-hover:scale-110 group-hover:-translate-y-0.5"
              style={{ background: 'rgba(37,99,235,0.09)', border: '1.5px solid rgba(37,99,235,0.18)' }}>
              <FileUp size={19} style={{ color: '#2563eb' }} />
            </div>
            <span className="text-[13.5px] font-bold text-slate-700">Choose File</span>
            <span className="text-[11.5px] text-slate-400">
              PDF, DOC or DOCX · Max {formatSize(APPLY_RESUME_MAX_BYTES)}
            </span>
          </button>
        )}
        <Err msg={errors.resume} />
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
          ? <><Loader2 size={17} className="animate-spin" /> Submitting Application...</>
          : <><Send size={16} /> Submit Application</>}
      </button>
    </form>
  )
}
