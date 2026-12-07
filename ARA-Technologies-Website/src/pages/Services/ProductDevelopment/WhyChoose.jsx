import './WhyChoose.css'

const REASONS = [
  {
    icon: 'package-icon',
    title: 'Product-First. AI-Integrated.',
    description:
      "We don't just build software — we build products, where every decision is driven by market fit, user value, and long-term scalability.",
  },
  {
    icon: 'rocket-icon',
    title: 'Faster Time to Market',
    description: 'MVP in weeks, so you can validate your idea before the market moves.',
  },
  {
    icon: 'cpu-icon',
    title: 'AI-Integrated by Default',
    description: 'Every product we build has intelligent features from the ground up.',
  },
  {
    icon: 'shield-icon',
    title: 'Scalable & Secure',
    description: 'Architected to support millions of users from your very first sprint.',
  },
]

function WhyChoose() {
  return (
    <section className="pd-why-choose">
      <div className="pd-why-choose__inner">
        <h2 className="pd-why-choose__heading">Why Choose ARA Discover Technologies</h2>

        <div className="pd-why-choose__grid">
          {REASONS.map(({ icon, title, description }) => (
            <div className="pd-why-choose-card" key={title}>
              <div className="pd-why-choose-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="pd-why-choose-card__title">{title}</h3>
              <p className="pd-why-choose-card__desc">{description}</p>
            </div>
          ))}
        </div>

        <div className="pd-why-choose__actions">
          <a className="pd-why-choose__cta pd-why-choose__cta--primary" href="tel:+918110015152">
            Call Now
            <svg className="pd-why-choose__cta-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a className="pd-why-choose__cta pd-why-choose__cta--secondary" href="https://wa.me/918110015152" target="_blank" rel="noreferrer">
            Chat Us
          </a>
        </div>
      </div>
    </section>
  )
}

export default WhyChoose
