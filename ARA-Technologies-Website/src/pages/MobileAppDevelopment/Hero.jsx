import Breadcrumb from '../../components/Breadcrumb'
import './Hero.css'

const STATS = [
  { value: '4.9★', label: 'App Store Rating' },
  { value: 'Under 1.2s', label: 'Avg Load Time' },
  { value: '99.9%', label: 'Uptime SLA' },
]

function Hero() {
  return (
    <section className="mobile-hero">
      <div className="mobile-hero__bg" aria-hidden="true" />

      <div className="mobile-hero__content">
        <Breadcrumb l2="Services" l2To="/services" current="Mobile App Development" />

        <h1 className="mobile-hero__title">
          Mobile App Development Company in Thanjavur — Apps That Work, Users Love, Business
          Grows
        </h1>

        <p className="mobile-hero__intro">
          ARA Discover Technologies is a mobile app development company in Thanjavur delivering
          high-performance iOS and Android apps, powered by AI, designed around real users, and
          built to scale with your business. Our mobile app development services in Thanjavur
          combine native-quality performance with the speed of cross-platform engineering, so
          businesses in Thanjavur and beyond get a polished app without the enterprise price tag.
        </p>

        <div className="mobile-hero__actions">
          <a className="mobile-hero__cta mobile-hero__cta--primary" href={`${import.meta.env.BASE_URL}contact`}>
            Start Your App Project
            <svg className="mobile-hero__cta-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a className="mobile-hero__cta mobile-hero__cta--secondary" href="https://wa.me/918110015152" target="_blank" rel="noreferrer">
            Chat Us
          </a>
        </div>

        <div className="mobile-hero__stats">
          <div className="mobile-hero__divider" />
          <div className="mobile-hero__stat-row">
            {STATS.map(({ value, label }) => (
              <div className="mobile-hero__stat" key={label}>
                <span className="mobile-hero__stat-tick" />
                <span className="mobile-hero__stat-value">{value}</span>
                <span className="mobile-hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
