import './WhyChoose.css'

const REASONS = [
  {
    icon: 'rocket-icon',
    title: 'Faster Time to Market',
    description: 'AI-assisted development ships your app weeks ahead of schedule.',
  },
  {
    icon: 'layers-icon',
    title: 'One Codebase, Two Platforms',
    description: 'Full iOS and Android coverage at roughly half the traditional cost.',
  },
  {
    icon: 'shield-icon',
    title: 'Scalable & Secure',
    description: 'Built to handle millions of users, from MVP to global scale.',
  },
  {
    icon: 'headphones-icon',
    title: 'Dedicated Support',
    description: 'We maintain, iterate, and grow your app well after launch.',
  },
]

function WhyChoose() {
  return (
    <section className="why-choose">
      <div className="why-choose__inner">
        <h2 className="why-choose__heading">Why Choose ARA Discover Technologies for Mobile Apps</h2>

        <div className="why-choose__grid">
          {REASONS.map(({ icon, title, description }) => (
            <div className="why-choose-card" key={title}>
              <div className="why-choose-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="why-choose-card__title">{title}</h3>
              <p className="why-choose-card__desc">{description}</p>
            </div>
          ))}
        </div>

        <div className="why-choose__actions">
          <a className="why-choose__cta why-choose__cta--primary" href="tel:+918110015152">
            Call Now
            <svg className="why-choose__cta-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a className="why-choose__cta why-choose__cta--secondary" href="https://wa.me/918110015152" target="_blank" rel="noreferrer">
            Chat Us
          </a>
        </div>
      </div>
    </section>
  )
}

export default WhyChoose
