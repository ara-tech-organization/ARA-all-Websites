import Breadcrumb from '../../../components/Breadcrumb'
import './Hero.css'

const HIGHLIGHTS = [
  'MVP delivered in weeks, not months',
  'AI-first approach built into every product from day one',
  'Scale-ready architecture designed to support global growth',
]

function Hero() {
  return (
    <section className="pd-hero">
      <div className="pd-hero__bg" aria-hidden="true" />

      <div className="pd-hero__content">
        <Breadcrumb l2="Services" l2To="/services" current="Product Development" />

        <h1 className="pd-hero__title">
          Product Development Company in Thanjavur — From Idea to Scalable Digital Product
        </h1>

        <p className="pd-hero__intro">
          Have a Product Idea? We&apos;ll Help Turn It Into a Scalable Solution. ARA Discover
          Technologies is a product development company in Thanjavur that helps startups,
          founders, and enterprises validate, build, and launch scalable digital products —
          powered by AI, automation, and modern engineering. We don&apos;t just write code; we
          build products people actually want to use.
        </p>

        <div className="pd-hero__actions">
          <a className="pd-hero__cta pd-hero__cta--primary" href={`${import.meta.env.BASE_URL}contact`}>
            Get a Consultation
            <svg className="pd-hero__cta-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a className="pd-hero__cta pd-hero__cta--secondary" href="https://wa.me/918110015152" target="_blank" rel="noreferrer">
            Chat Us
          </a>
        </div>

        <div className="pd-hero__highlights">
          <div className="pd-hero__divider" />
          <div className="pd-hero__highlight-row">
            {HIGHLIGHTS.map((text) => (
              <div className="pd-highlight" key={text}>
                <svg className="pd-highlight__icon" role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#check-icon`}></use>
                </svg>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
