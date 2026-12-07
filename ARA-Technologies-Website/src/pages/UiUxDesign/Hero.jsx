import Breadcrumb from '../../components/Breadcrumb'
import './Hero.css'

const STATS = [
  { value: '94%', label: 'User Satisfaction' },
  { value: '+38%', label: 'Conversion Lift' },
  { value: '97%', label: 'Task Success Rate' },
]

function Hero() {
  return (
    <section className="uiux-hero">
      <div className="uiux-hero__bg" aria-hidden="true" />

      <div className="uiux-hero__content">
        <Breadcrumb l2="Services" l2To="/services" current="UI/UX Design" />

        <h1 className="uiux-hero__title">
          UI/UX Design Services in Thanjavur — Design Experiences Users Love
        </h1>

        <p className="uiux-hero__intro">
          ARA Discover Technologies is a UI UX design company in Thanjavur creating intuitive,
          engaging, and high-converting designs powered by user research, modern trends, and
          AI-driven insights. As a full-service user experience design company in Thanjavur, we
          don't just make things look good, we design for real business outcomes.
        </p>

        <div className="uiux-hero__actions">
          <a className="uiux-hero__cta uiux-hero__cta--primary" href={`${import.meta.env.BASE_URL}contact`}>
            Get a Consultation
            <svg className="uiux-hero__cta-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a className="uiux-hero__cta uiux-hero__cta--secondary" href="https://wa.me/918110015152" target="_blank" rel="noreferrer">
            Chat Us
          </a>
        </div>

        <div className="uiux-hero__stats">
          <div className="uiux-hero__divider" />
          <div className="uiux-hero__stat-row">
            {STATS.map(({ value, label }) => (
              <div className="uiux-hero__stat" key={label}>
                <span className="uiux-hero__stat-tick" />
                <span className="uiux-hero__stat-value">{value}</span>
                <span className="uiux-hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
