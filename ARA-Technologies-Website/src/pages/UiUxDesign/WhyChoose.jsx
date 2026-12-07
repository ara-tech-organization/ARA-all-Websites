import './WhyChoose.css'

const REASONS = [
  {
    icon: 'brain-icon',
    title: 'AI-Driven Insights',
    description: 'We use AI behavior analysis to inform every design decision.',
  },
  {
    icon: 'users-icon',
    title: 'User-Centered',
    description: 'Every decision is validated by real users, not assumptions.',
  },
  {
    icon: 'zap-icon',
    title: '2x Faster Delivery',
    description: 'AI-assisted design tools cut delivery time without cutting quality.',
  },
  {
    icon: 'target-icon',
    title: 'Conversion-Focused',
    description: 'Every layout and flow is designed to turn visitors into customers, not just look good.',
  },
]

function WhyChoose() {
  return (
    <section className="uiux-why-choose">
      <div className="uiux-why-choose__inner">
        <h2 className="uiux-why-choose__heading">Why Choose ARA Discover Technologies for Design</h2>

        <div className="uiux-why-choose__grid">
          {REASONS.map(({ icon, title, description }) => (
            <div className="uiux-why-choose-card" key={title}>
              <div className="uiux-why-choose-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="uiux-why-choose-card__title">{title}</h3>
              <p className="uiux-why-choose-card__desc">{description}</p>
            </div>
          ))}
        </div>

        <div className="uiux-why-choose__actions">
          <a className="uiux-why-choose__cta uiux-why-choose__cta--primary" href="tel:+918110015152">
            Call Now
            <svg className="uiux-why-choose__cta-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a className="uiux-why-choose__cta uiux-why-choose__cta--secondary" href="https://wa.me/918110015152" target="_blank" rel="noreferrer">
            Chat Us
          </a>
        </div>
      </div>
    </section>
  )
}

export default WhyChoose
