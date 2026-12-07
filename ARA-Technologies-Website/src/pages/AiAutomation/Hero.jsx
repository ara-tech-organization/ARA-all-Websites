import Breadcrumb from '../../components/Breadcrumb'
import './Hero.css'

const STATS = [
  { value: '70%', label: 'Less Manual Effort' },
  { value: '3x', label: 'Productivity Gain' },
  { value: '45%', label: 'Cost Reduction' },
]

function Hero() {
  return (
    <section className="ai-hero">
      <div className="ai-hero__bg" aria-hidden="true" />

      <div className="ai-hero__content">
        <Breadcrumb l2="Services" l2To="/services" current="AI & Automation" />

        <h1 className="ai-hero__title">
          AI and Automation Company in Thanjavur — Transform Your Business with Intelligent
          Automation
        </h1>

        <p className="ai-hero__intro">
          ARA Discover Technologies is an AI consulting company in Thanjavur helping businesses
          automate operations, reduce manual work, and unlock powerful insights through
          artificial intelligence and smart automation systems. Our ai automation services
          combine practical business process automation with cutting-edge ai integration
          services, so you get real efficiency gains, not just buzzwords.
        </p>

        <div className="ai-hero__actions">
          <a className="ai-hero__cta ai-hero__cta--primary" href={`${import.meta.env.BASE_URL}contact`}>
            Get AI Consultation
            <svg className="ai-hero__cta-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a className="ai-hero__cta ai-hero__cta--secondary" href="https://wa.me/918110015152" target="_blank" rel="noreferrer">
            Chat Us
          </a>
        </div>

        <div className="ai-hero__stats">
          <div className="ai-hero__divider" />
          <div className="ai-hero__stat-row">
            {STATS.map(({ value, label }) => (
              <div className="ai-hero__stat" key={label}>
                <span className="ai-hero__stat-tick" />
                <span className="ai-hero__stat-value">{value}</span>
                <span className="ai-hero__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
