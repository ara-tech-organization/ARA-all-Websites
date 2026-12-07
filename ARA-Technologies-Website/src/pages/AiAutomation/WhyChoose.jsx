import './WhyChoose.css'

const REASONS = [
  {
    icon: 'zap-icon',
    title: 'Faster Implementation',
    description: 'AI systems deployed in weeks, not months, without disrupting operations.',
  },
  {
    icon: 'workflow-icon',
    title: '70% Less Manual Work',
    description: 'Save 40–70% of manual effort across automated workflows.',
  },
  {
    icon: 'layers-icon',
    title: 'Scalable Systems',
    description: 'Built to grow from a single process to your entire operation.',
  },
  {
    icon: 'chart-icon',
    title: 'Measurable ROI',
    description: 'Track time saved, error reduction, and cost savings with clear before-and-after metrics.',
  },
]

function WhyChoose() {
  return (
    <section className="ai-why-choose">
      <div className="ai-why-choose__inner">
        <h2 className="ai-why-choose__heading">Why ARA Discover Technologies Is Your AI & Automation Partner</h2>

        <div className="ai-why-choose__grid">
          {REASONS.map(({ icon, title, description }) => (
            <div className="ai-why-choose-card" key={title}>
              <div className="ai-why-choose-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="ai-why-choose-card__title">{title}</h3>
              <p className="ai-why-choose-card__desc">{description}</p>
            </div>
          ))}
        </div>

        <div className="ai-why-choose__actions">
          <a className="ai-why-choose__cta ai-why-choose__cta--primary" href="tel:+918110015152">
            Call Now
            <svg className="ai-why-choose__cta-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a className="ai-why-choose__cta ai-why-choose__cta--secondary" href="https://wa.me/918110015152" target="_blank" rel="noreferrer">
            Chat Us
          </a>
        </div>
      </div>
    </section>
  )
}

export default WhyChoose
