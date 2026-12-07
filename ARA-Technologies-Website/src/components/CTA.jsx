import './CTA.css'

// Internal paths (e.g. "/contact") need the GH Pages base path prefixed, or
// they'd 404 under the /ARA-Technologies-Latest/ subpath. External links
// (WhatsApp, tel:, mailto:) pass through untouched and open in a new tab.
function isExternalHref(href) {
  return /^(https?:|tel:|mailto:)/.test(href)
}

function resolveHref(href) {
  if (!href || isExternalHref(href)) return href
  return `${import.meta.env.BASE_URL}${href.replace(/^\//, '')}`
}

function CTA({
  heading = 'Ready to Build Something Smart?',
  subheading = "Let's transform your idea into a powerful digital product. As your local software development company and digital agency in Thanjavur, we're ready to bring your vision to life, no pressure, no obligation, just a clear plan for what's next.",
  primaryLabel = 'Talk to Us',
  primaryHref = '/contact',
  secondaryLabel = 'Chat With Us',
  secondaryHref = 'https://wa.me/918110015152',
}) {
  return (
    <section className="cta">
      <div className="cta__glow cta__glow--red" aria-hidden="true" />
      <div className="cta__glow cta__glow--teal" aria-hidden="true" />

      <div className="cta__tick" aria-hidden="true" />
      <h2 className="cta__heading">{heading}</h2>
      <p className="cta__subheading">{subheading}</p>

      <div className="cta__actions">
        <a
          className="cta__btn cta__btn--primary"
          href={resolveHref(primaryHref)}
          {...(isExternalHref(primaryHref) ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          {primaryLabel}
        </a>
        {secondaryLabel && (
          <a
            className="cta__btn cta__btn--outline"
            href={resolveHref(secondaryHref)}
            {...(isExternalHref(secondaryHref) ? { target: '_blank', rel: 'noreferrer' } : {})}
          >
            {secondaryLabel}
          </a>
        )}
      </div>
    </section>
  )
}

export default CTA
