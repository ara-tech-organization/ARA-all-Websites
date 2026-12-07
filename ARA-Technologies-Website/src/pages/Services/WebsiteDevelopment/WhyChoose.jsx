import './WhyChoose.css'

const REASONS = [
  {
    icon: 'search-icon',
    title: 'SEO-Optimized Structure',
    description: 'Rank higher on Google from the moment you launch.',
  },
  {
    icon: 'zap-icon',
    title: 'Lightning Fast',
    description: 'Core Web Vitals optimized, with 98/100 page speed scores.',
  },
  {
    icon: 'mobile-icon',
    title: 'Mobile-Responsive',
    description: 'Perfect on every screen, from phone to desktop.',
  },
  {
    icon: 'trending-icon',
    title: 'Built for Growth',
    description: 'Designed for users, search engines, and business results, not just aesthetics.',
  },
]

function WhyChoose() {
  return (
    <section className="wd-why">
      <div className="wd-why__inner">
        <h2 className="wd-why__heading">Why Choose ARA Discover Technologies for Your Website</h2>

        <div className="wd-why__grid">
          {REASONS.map(({ icon, title, description }) => (
            <div className="wd-why-card" key={title}>
              <div className="wd-why-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="wd-why-card__title">{title}</h3>
              <p className="wd-why-card__desc">{description}</p>
            </div>
          ))}
        </div>

        <div className="wd-why__actions">
          <a className="wd-why__btn wd-why__btn--primary" href={`${import.meta.env.BASE_URL}contact`}>
            Call Now
            <svg className="wd-why__btn-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a className="wd-why__btn wd-why__btn--secondary" href="https://wa.me/918110015152" target="_blank" rel="noreferrer">
            Chat Us
          </a>
        </div>
      </div>
    </section>
  )
}

export default WhyChoose
