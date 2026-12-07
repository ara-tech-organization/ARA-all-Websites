import './WhyChoose.css'

const CARDS = [
  {
    icon: 'rocket-icon',
    title: 'Launch Faster',
    description: 'Get your product to market before your competitors.',
  },
  {
    icon: 'banknote-icon',
    title: 'Cost-Effective',
    description: 'Smarter builds mean fewer billed hours and better results.',
  },
  {
    icon: 'shield-icon',
    title: 'Scalable & Secure',
    description: 'Built to grow with your business, from MVP to millions of users.',
  },
  {
    icon: 'headphones-icon',
    title: 'Dedicated Support',
    description: 'A team that stays with you after launch and after scale.',
  },
]

function WhyChoose() {
  return (
    <section className="sd-why-choose">
      <div className="sd-why-choose__inner">
        <div className="sd-why-choose__header">
          <h2 className="sd-why-choose__heading">
            Why Choose ARA Discover Technologies as Your Software Development Partner
          </h2>
          <p className="sd-why-choose__subheading">
            As a full-service software consulting services provider in Thanjavur, we combine
            local accessibility with the cost advantages typically associated with
            offshore/outsourced software development in Thanjavur, giving growing businesses
            enterprise-quality software without enterprise-level overhead.
          </p>
        </div>

        <div className="sd-why-choose__grid">
          {CARDS.map(({ icon, title, description }) => (
            <div className="sd-why-card" key={title}>
              <div className="sd-why-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="sd-why-card__title">{title}</h3>
              <p className="sd-why-card__desc">{description}</p>
            </div>
          ))}
        </div>

        <div className="sd-why-choose__actions">
          <a className="sd-why-choose__btn sd-why-choose__btn--primary" href="tel:+918110015152">
            Call Now
            <svg className="sd-why-choose__btn-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a
            className="sd-why-choose__btn sd-why-choose__btn--outline"
            href="https://wa.me/918110015152"
            target="_blank"
            rel="noreferrer"
          >
            Chat Us
          </a>
        </div>
      </div>
    </section>
  )
}

export default WhyChoose
