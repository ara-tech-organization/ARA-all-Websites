import './Services.css'

const SERVICES = [
  {
    icon: 'code-icon',
    tone: 'secondary',
    title: 'Software Development',
    description:
      'As a dedicated software development company in Thanjavur, we build scalable, secure, and intelligent custom software tailored to your exact business processes including ERP systems, CRM platforms, and SaaS products. Every solution is engineered with automation baked in, so your software doesn’t just run your business, it actively makes it more efficient.',
  },
  {
    icon: 'mobile-icon',
    tone: 'tertiary',
    title: 'Mobile App Development',
    description:
      'We’re a mobile app development company that builds high-performance Android, iOS, and cross-platform apps using Flutter and React Native. From concept to App Store launch, we focus on clean design, smooth performance, and an experience your users will actually enjoy.',
  },
  {
    icon: 'globe-icon',
    tone: 'accent',
    title: 'Website Development',
    description:
      'Your website is often the first impression your business makes — we make sure it counts. As a website development company focused on conversions, we build modern, responsive business websites, e-commerce stores, and landing pages designed to turn visitors into customers, not just page views.',
  },
  {
    icon: 'automation-icon',
    tone: 'accent',
    title: 'AI & Automation',
    description:
      'This is where we go beyond typical development. As an AI automation company, we integrate AI chatbots, workflow automation, and predictive analytics directly into your operations, cutting down manual work, reducing errors, and freeing your team to focus on growth instead of repetitive tasks.',
  },
]

function Services() {
  return (
    <section className="services">
      <div className="services__inner">
        <div className="services__header">
          <h2 className="services__heading">
            End-to-End Technology Solutions, Built Around You
          </h2>
          <p className="services__subheading">
            From custom software to AI-powered automation, we offer everything a growing
            business needs under one roof, so you get a consistent team, a consistent vision,
            and a single point of accountability.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map(({ icon, tone, title, description }) => (
            <div className={`service-card service-card--${tone}`} key={title}>
              <div className="service-card__accent" aria-hidden="true" />
              <div className="service-card__body">
                <div className="service-card__icon">
                  <svg role="presentation" aria-hidden="true">
                    <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                  </svg>
                </div>
                <h3 className="service-card__title">{title}</h3>
                <p className="service-card__desc">{description}</p>
              </div>
              <a className="service-card__cta" href={`${import.meta.env.BASE_URL}services`}>
                Explore More
                <svg className="service-card__cta-icon" role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
