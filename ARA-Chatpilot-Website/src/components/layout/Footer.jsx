import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import wordmark from '../../assets/Header.png'
import Container from '../ui/Container'
import { FOOTER_LINKS, SITE } from '../../lib/site'

function FooterColumn({ title, links }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.07em] text-white/60">{title}</p>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="text-sm text-white/90 transition-colors hover:text-gold">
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
<<<<<<< HEAD
    <footer className="bg-ink">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
=======
    <footer className="bg-night">
      <Container size="7xl" className="pb-10 pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
>>>>>>> 093a10ef01d215d76242704db4d064943f73f7d1
          <div>
            <p className="max-w-xs text-sm leading-relaxed text-white/75">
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
            <p className="text-xs font-semibold uppercase tracking-[0.07em] text-white/60">Legal</p>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-white/90 transition-colors hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-2 text-sm text-white/75">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {SITE.location}
              </li>
              <li className="flex items-center gap-2 text-sm text-white/75">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link to="/" className="block">
            <img src={wordmark} alt="ARA ChatPilot" width="1492" height="603" loading="lazy" className="mx-auto h-auto w-full max-w-5xl" />
          </Link>
        </motion.div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} {SITE.brand}. All rights reserved.
          </p>
          <p className="text-xs text-white/60">{SITE.name} — WhatsApp Business API Platform</p>
        </div>
      </Container>
    </footer>
  )
}
