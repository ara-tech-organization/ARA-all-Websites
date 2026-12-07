/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  CAREERS DATA — static copy for the /careers page
 * ═══════════════════════════════════════════════════════════════════════════
 *
 *  Open roles are NOT kept here any more. They are published by HR in the HRMS
 *  and fetched live from the public Careers API (src/utils/careersApi.js), so
 *  a role appears or disappears on the site as soon as HR publishes or closes it.
 *
 *  What stays here: the "Why join us" copy and shared constants.
 */

/* Benefits shown in the "Why Join ARA Discover Marketing?" section. */
export const whyJoin = [
  {
    title: 'Learn and develop new skills',
    desc:  'Hands-on training across SEO, paid ads, design and development tools that keep you ahead in a fast-moving industry.',
  },
  {
    title: 'Work with a supportive team',
    desc:  'A collaborative culture where seniors mentor freshers and every question gets a real answer.',
  },
  {
    title: 'Gain hands-on industry experience',
    desc:  'Work on live client campaigns from day one across multiple industries and business sizes.',
  },
  {
    title: 'Share your ideas and creativity',
    desc:  'Your ideas get heard. Good thinking travels straight from a team discussion into a live campaign.',
  },
  {
    title: 'Grow with a fast-developing digital marketing company',
    desc:  'As ARA Discover Marketing grows, so does your role, your responsibility and your career path.',
  },
]

/* Accepted resume formats — kept here so the UI text and the validation agree. */
export const RESUME_ACCEPT     = '.pdf,.doc,.docx'

/* Role-specific applications (sent to the Careers API) allow larger files. */
export const APPLY_RESUME_MAX_BYTES = 10 * 1024 * 1024 // 10 MB

/* Used by the JobPosting structured data on the careers pages. */
export const ORG_NAME = 'ARA Discover Marketing'

export const JOB_LOCATION = {
  '@type': 'Place',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '67A, Giri Rd, Srinivasapuram',
    addressLocality: 'Thanjavur',
    addressRegion: 'Tamil Nadu',
    postalCode: '613009',
    addressCountry: 'IN',
  },
}
