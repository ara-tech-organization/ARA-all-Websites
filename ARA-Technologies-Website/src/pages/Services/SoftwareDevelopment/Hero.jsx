import Breadcrumb from '../../../components/Breadcrumb'
import './Hero.css'

const STATS = [
  { value: '50%', label: 'Faster Delivery' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '3x', label: 'Efficiency Gain' },
]

function Hero() {
  return (
    <section className="sd-hero">
      <div className="sd-hero__bg" aria-hidden="true" />

      <div className="sd-hero__content">
        <Breadcrumb l2="Services" l2To="/services" current="Software Development" />

        <h1 className="sd-hero__title">
          Software Development Company in Thanjavur — AI-Powered Software Built Around Your
          Business
        </h1>

        <p className="sd-hero__intro">
          As a trusted software development company in Thanjavur, ARA Discover Technologies
          delivers scalable, secure, and intelligent software solutions designed around your
          unique business requirements. Our AI software development in Thanjavur approach means
          every project is engineered to be faster to build, smarter to run, and ready to grow
          with you. Whether you need a brand-new system or a major upgrade, our software
          development services in Thanjavur are designed to deliver real results, not just
          working code.
        </p>

        <div className="sd-hero__actions">
          <a className="sd-hero__cta sd-hero__cta--primary" href={`${import.meta.env.BASE_URL}contact`}>
            Start Your Project
            <svg className="sd-hero__cta-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a className="sd-hero__cta sd-hero__cta--secondary" href="https://wa.me/918110015152" target="_blank" rel="noreferrer">
            Chat Us
          </a>
        </div>

        <div className="sd-hero__stats">
          <div className="sd-hero__divider" />
          <div className="sd-hero__stat-grid">
            {STATS.map(({ value, label }) => (
              <div className="sd-hero__stat" key={label}>
                <span className="sd-hero__stat-tick" />
                <span className="sd-hero__stat-value">{value}</span>
                <span className="sd-hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
