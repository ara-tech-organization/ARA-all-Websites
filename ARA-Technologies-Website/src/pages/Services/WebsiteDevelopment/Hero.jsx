import Breadcrumb from '../../../components/Breadcrumb'
import './Hero.css'

const STATS = [
  { value: '98/100', label: 'Page Speed' },
  { value: '100/100', label: 'SEO Score' },
  { value: '99.9%', label: 'Uptime SLA' },
]

function Hero() {
  return (
    <section className="wd-hero">
      <div className="wd-hero__bg" aria-hidden="true" />

      <div className="wd-hero__content">
        <Breadcrumb l2="Services" l2To="/services" current="Website Development" />

        <h1 className="wd-hero__title">
          Best Website Development in Thanjavur — Built with AI &amp; Automation
        </h1>

        <p className="wd-hero__intro">
          ARA Discover Technologies delivers business website development in Thanjavur that goes
          beyond good looks, our websites are fast, search-optimized, and built to convert
          visitors into customers. As a full-service provider of website development services in
          Thanjavur, we combine modern design with AI-enhanced functionality so your website
          works as hard as you do.
        </p>

        <div className="wd-hero__actions">
          <a className="wd-hero__cta wd-hero__cta--primary" href={`${import.meta.env.BASE_URL}contact`}>
            Start Your Project
            <svg className="wd-hero__cta-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a className="wd-hero__cta wd-hero__cta--secondary" href="https://wa.me/918110015152" target="_blank" rel="noreferrer">
            Chat Us
          </a>
        </div>

        <div className="wd-hero__stats">
          <div className="wd-hero__divider" />
          <div className="wd-hero__stat-grid">
            {STATS.map(({ value, label }) => (
              <div className="wd-hero__stat" key={label}>
                <span className="wd-hero__stat-tick" />
                <span className="wd-hero__stat-value">{value}</span>
                <span className="wd-hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
