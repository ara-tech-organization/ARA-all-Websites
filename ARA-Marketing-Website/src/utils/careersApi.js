/**
 * Client for the public Careers API (see Careers-Page-FE-Guide.md).
 *
 *   {API_BASE}/api/public/careers/{careersName}/...
 *
 * No login or token — every call here is public. Responses use the envelope
 * { error, message, data }; failures carry the same envelope with an HTTP error
 * status, and the guide asks us to show that `message` rather than invent our own
 * wording for 400 / 409.
 */

/* Set both in .env (see .env.example). Vite inlines them at build time. */
const API_BASE      = (import.meta.env.VITE_CAREERS_API_BASE || '').replace(/\/+$/, '')
export const CAREERS_NAME = import.meta.env.VITE_CAREERS_NAME || ''

export const isCareersApiConfigured = Boolean(API_BASE && CAREERS_NAME)

export class CareersApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name   = 'CareersApiError'
    this.status = status // 0 = never reached the server (offline / CORS / DNS)
  }
}

/* Fallback wording per status, taken from the error table in the guide. It is only
   used when the API did not send a `message` of its own. */
const FALLBACK = {
  404: 'This role is no longer open.',
  429: 'Too many attempts. Please try again in a few minutes.',
}
const GENERIC = 'We could not complete that request. Please try again.'

const url = (careersName, path) =>
  `${API_BASE}/api/public/careers/${encodeURIComponent(careersName || CAREERS_NAME)}${path}`

async function request(endpoint, options) {
  if (!isCareersApiConfigured) {
    throw new CareersApiError('The careers service is not configured yet.', 0)
  }

  let res
  try {
    res = await fetch(endpoint, options)
  } catch {
    throw new CareersApiError('Could not reach the server. Check your connection and try again.', 0)
  }

  const body = await res.json().catch(() => null)

  if (!res.ok || body?.error) {
    const status  = res.status
    const message = body?.message || FALLBACK[status] || GENERIC
    throw new CareersApiError(message, status)
  }
  return body?.data ?? null
}

/** GET → { company, count, vacancies[] } — newest first, may be empty. */
export const fetchVacancies = (careersName, signal) =>
  request(url(careersName, '/vacancies'), { signal, headers: { Accept: 'application/json' } })

/** GET → { company, vacancy }. 404 when closed, unpublished or unknown. */
export const fetchVacancy = (publicKey, careersName, signal) =>
  request(url(careersName, `/vacancies/${encodeURIComponent(publicKey)}`), {
    signal, headers: { Accept: 'application/json' },
  })

/**
 * POST multipart → { reference, trackingCode }.
 * `website` is the honeypot: it is always sent, and stays empty for real people.
 */
export function applyToVacancy(publicKey, form, careersName) {
  const data = new FormData()
  data.append('fullName', form.fullName.trim())
  data.append('email',    form.email.trim())

  const optional = {
    phone:           form.phone,
    currentCompany:  form.currentCompany,
    experienceYears: form.experienceYears,
    expectedSalary:  form.expectedSalary,
    noticePeriod:    form.noticePeriod,
  }
  Object.entries(optional).forEach(([key, value]) => {
    const v = String(value ?? '').trim()
    if (v) data.append(key, v)
  })

  data.append('source',  form.source || 'Career Page')
  data.append('website', form.website || '')
  if (form.resume) data.append('resume', form.resume, form.resume.name)

  // No Content-Type header — the browser sets the multipart boundary itself.
  return request(url(careersName, `/vacancies/${encodeURIComponent(publicKey)}/apply`), {
    method: 'POST',
    body: data,
  })
}

/* Notification mailer (PHP on the main site): emails HR the application with the
   resume attached and sends the applicant a thank-you. It is a side channel — the
   HRMS call above is the source of truth, so this never throws and never blocks. */
const MAIL_URL = import.meta.env.VITE_CAREERS_MAIL_URL || 'https://discovermarketing.co/api/career.php'

export async function sendCareerMail(form, position, applicationId) {
  try {
    const data = new FormData()
    /* The HRMS tracking code, so the emails show the same ID as the thank-you page. */
    if (applicationId) data.append('applicationId', applicationId)
    data.append('fullName', form.fullName.trim())
    data.append('email',    form.email.trim())
    data.append('phone',    String(form.phone ?? '').trim())
    data.append('position', position || '')
    data.append('source',   form.source || 'Career Page')
    ;['currentCompany', 'experienceYears', 'expectedSalary', 'noticePeriod'].forEach(key => {
      const v = String(form[key] ?? '').trim()
      if (v) data.append(key, v)
    })
    data.append('website', form.website || '')
    if (form.resume) data.append('resume', form.resume, form.resume.name)
    await fetch(MAIL_URL, { method: 'POST', body: data })
  } catch { /* mail is best-effort; the application is already saved in the HRMS */ }
}

/** POST JSON → status card. A wrong code or email is a generic 404. */
export const trackApplication = (trackingCode, email, careersName) =>
  request(url(careersName, '/applications/status'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email: email.trim(), ...(trackingCode?.trim() ? { trackingCode: trackingCode.trim() } : {}) }),
  })

/* ── Helpers shared by the pages ─────────────────────────────────────────── */

/** Site route for a vacancy: /careers/{careersName}/{publicKey}. */
export const jobPath = (publicKey, careersName) =>
  `/careers/${encodeURIComponent(careersName || CAREERS_NAME)}/${encodeURIComponent(publicKey)}`

/** ?src=linkedin → LinkedIn, ?src=naukri → Naukri, anything else → Career Page. */
export function mapSource(src) {
  const key = String(src || '').trim().toLowerCase()
  if (key === 'linkedin') return 'LinkedIn'
  if (key === 'naukri')   return 'Naukri'
  return 'Career Page'
}

/** Vacancy employmentType → schema.org JobPosting employmentType. */
export const SCHEMA_EMPLOYMENT = {
  'Permanent':  'FULL_TIME',
  'Probation':  'FULL_TIME',
  'Contract':   'CONTRACTOR',
  'Internship': 'INTERN',
  'Part-Time':  'PART_TIME',
}
