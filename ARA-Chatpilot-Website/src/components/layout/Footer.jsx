import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Mail } from 'lucide-react'
import Logo from '../ui/Logo'
import Container from '../ui/Container'
import { FOOTER_LINKS, SITE } from '../../lib/site'

function FooterColumn({ title, links }) {
  return (
    <div>
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="text-sm text-white/55 transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-ink">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              {SITE.tagline}. Built by {SITE.brand} in {SITE.location}.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {[
                { label: 'LinkedIn', href: SITE.social.linkedin },
                { label: 'X', href: SITE.social.twitter },
                { label: 'Instagram', href: SITE.social.instagram },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/70 transition-colors hover:bg-white/20 hover:text-white"
                >
                  {social.label}
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Product" links={FOOTER_LINKS.product} />
          <FooterColumn title="Company" links={FOOTER_LINKS.company} />

          <div>
            <p className="text-sm font-semibold text-white">Legal</p>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/55 transition-colors hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-2 text-sm text-white/55">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {SITE.location}
              </li>
              <li className="flex items-center gap-2 text-sm text-white/55">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {SITE.brand}. All rights reserved.
          </p>
          <p className="text-xs text-white/40">{SITE.name} — WhatsApp Business API Platform</p>
        </div>
      </Container>
    </footer>
  )
}
