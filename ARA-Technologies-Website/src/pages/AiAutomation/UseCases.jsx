import './UseCases.css'

const USE_CASES = [
  {
    icon: 'shopping-bag-icon',
    title: 'E-Commerce',
    description: 'product recommendations, customer behavior tracking',
  },
  {
    icon: 'heart-pulse-icon',
    title: 'Healthcare',
    description: 'appointment automation, data management systems',
  },
  {
    icon: 'graduation-cap-icon',
    title: 'Education',
    description: 'learning automation, student tracking systems',
  },
  {
    icon: 'suitcase-icon',
    title: 'Business Operations',
    description: 'workflow automation, CRM & ERP enhancements',
  },
]

function UseCases() {
  return (
    <section className="ai-use-cases">
      <div className="ai-use-cases__glow ai-use-cases__glow--purple" aria-hidden="true" />
      <div className="ai-use-cases__glow ai-use-cases__glow--blue" aria-hidden="true" />

      <div className="ai-use-cases__inner">
        <h2 className="ai-use-cases__heading">Use Cases Across Industries</h2>

        <div className="ai-use-cases__grid">
          {USE_CASES.map(({ icon, title, description }) => (
            <div className="ai-use-case-card" key={title}>
              <div className="ai-use-case-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="ai-use-case-card__title">{title}</h3>
              <p className="ai-use-case-card__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default UseCases
