// Generates a real static index.html per route in dist/, with the correct
// <title>/meta/canonical/OG/Twitter tags already baked in at build time.
//
// This is a plain client-side SPA (Vite + React Router) deployed as static
// files (GitHub Pages / Hostinger), with no server-side routing. Seo.jsx only
// updates document.head via useEffect after JS runs, so any crawler or link
// preview bot that reads raw HTML (Facebook/WhatsApp/Twitter previews, non-JS
// SEO crawlers) would otherwise see Home's tags no matter which route was
// requested. Values below are kept in sync with the <Seo ... /> props used in
// each page component.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = join(__dirname, '..', 'dist')
const baseHtml = readFileSync(join(distDir, 'index.html'), 'utf8')

const SITE_URL = 'https://www.araschoolmate.com'

const routes = [
  {
    path: '/about',
    title: 'About Us | ARA SchoolMate',
    description:
      'ARA SchoolMate developed by Ara Discoveries is a smart schooling software and smartschool management system for modern school administration.',
    keywords:
      'schooling software, student management system software, school management system, smartschool management system, student attendance management system, education management system software, online attendance system for students & teachers, online student attendance management software system, best campus management software, eschool software, student online attendance management software system, student database management system software, student information management software, student monitoring software, education administration software, class attendance management system',
  },
  {
    path: '/mobile-app',
    title: 'Best Smart School Management App | ARA SchoolMate',
    description:
      'ARA SchoolMate is the best smart school management app and schooling app for attendance, communication, homework, fees, and school operations.',
    keywords:
      'schooling app, student management system app, schoolmanagement app, smartschool management app, student attendance management app, education management app, online attendance system for students & teachers, online student attendance management app, best campus management app, eschool app, student online attendance management app, student database management app, student information management app, student monitoring app, education administration app, class attendance management app',
  },
  {
    path: '/contact',
    title: 'Contact Us | ARA SchoolMate',
    description:
      'Contact ARA SchoolMate to simplify attendance, ERP, communication and school management with smart, efficient and connected solutions for modern schools.',
    keywords:
      'school management software, school ERP software, student management system, school management system, school ERP, attendance management software, student attendance system, school communication software, smart school management system, school software India',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms and Conditions | ARA SchoolMate',
    description:
      'Read the Terms and Conditions of ARA Discover Technologies, the company behind ARA SchoolMate.',
    keywords: 'ARA SchoolMate terms and conditions, ARA Discover Technologies',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | ARA SchoolMate',
    description:
      'Read the Privacy Policy of ARA Discover Technologies, the company behind ARA SchoolMate.',
    keywords: 'ARA SchoolMate privacy policy, ARA Discover Technologies',
  },
  {
    path: '/refund-policy',
    title: 'Refund Policy | ARA SchoolMate',
    description:
      'Read the Refund Policy of ARA Discover Technologies, the company behind ARA SchoolMate.',
    keywords: 'ARA SchoolMate refund policy, ARA Discover Technologies',
  },
  {
    path: '/cancellation-policy',
    title: 'Cancellation Policy | ARA SchoolMate',
    description:
      'Read the Cancellation Policy of ARA Discover Technologies, the company behind ARA SchoolMate.',
    keywords: 'ARA SchoolMate cancellation policy, ARA Discover Technologies',
  },
]

function replaceTag(html, regex, replacement) {
  if (!regex.test(html)) {
    throw new Error(`prerender-seo: expected pattern not found: ${regex}`)
  }
  return html.replace(regex, replacement)
}

function renderForRoute(route) {
  const canonicalUrl = `${SITE_URL}${route.path}`
  let html = baseHtml

  html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${route.title}</title>`)
  html = replaceTag(
    html,
    /(<meta\s+name="description"\s+content=")[^"]*(")/,
    `$1${route.description}$2`
  )
  html = replaceTag(html, /(<meta\s+name="keywords"\s+content=")[^"]*(")/, `$1${route.keywords}$2`)
  html = replaceTag(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${canonicalUrl}$2`)
  html = replaceTag(html, /(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${canonicalUrl}$2`)
  html = replaceTag(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${route.title}$2`)
  html = replaceTag(
    html,
    /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
    `$1${route.description}$2`
  )
  html = replaceTag(html, /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${route.title}$2`)
  html = replaceTag(
    html,
    /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/,
    `$1${route.description}$2`
  )

  return html
}

for (const route of routes) {
  const outDir = join(distDir, route.path.slice(1))
  mkdirSync(outDir, { recursive: true })
  writeFileSync(join(outDir, 'index.html'), renderForRoute(route), 'utf8')
  console.log(`prerender-seo: wrote dist${route.path}/index.html`)
}
