import { Link } from 'react-router-dom'
import Seo from '../seo/Seo'
import Container from './Container'
import Reveal from './Reveal'
import PageHero from './PageHero'
import { SITE } from '../../lib/site'
import { whatsappLink } from '../../lib/whatsapp'

const linkClass = 'text-brand-700 underline underline-offset-2'

export default function LegalPage({ title, description, path, intro, sections, related, whatsappMessage }) {
  const chat = whatsappLink(whatsappMessage)

  return (
    <>
      <Seo title={title} description={description} path={path} />
      <PageHero title={title} />

      <section className="pb-24">
        <Container size="3xl">
          <Reveal>
            <p className="text-sm text-ink-soft">Last updated: 7 December 2026.</p>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-ink-soft">
              {intro} Please read it alongside our{' '}
              <Link to="/terms-and-conditions" className={linkClass}>Terms and Conditions</Link> and{' '}
              <Link to={related.to} className={linkClass}>{related.label}</Link>.
            </p>
          </Reveal>

          <div className="mt-12 space-y-10">
            {sections.map((section, index) => (
              <Reveal key={section.title} delay={index * 0.03}>
                <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
                {section.body && (
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">{section.body}</p>
                )}
                {section.points && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-[0.95rem] leading-relaxed text-ink-soft">
                    {section.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 rounded-2xl border border-line bg-mist p-7">
            <h2 className="text-xl font-semibold text-ink">Contact Us</h2>
            <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
              Email <a href={`mailto:${SITE.email}`} className={linkClass}>{SITE.email}</a>
              {chat && (
                <>
                  {' '}or{' '}
                  <a href={chat} target="_blank" rel="noreferrer" className={linkClass}>message us on WhatsApp</a>
                </>
              )}
              .
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
