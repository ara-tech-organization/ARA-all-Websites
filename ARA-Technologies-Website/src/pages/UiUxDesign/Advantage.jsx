import './Advantage.css'

const FEATURES = [
  {
    icon: 'users-icon',
    title: 'User-Centered Design — 2x Retention',
    description:
      'Every design decision is rooted in real user research, personas, and behavior patterns, not guesswork.',
  },
  {
    icon: 'brain-icon',
    title: 'AI-Driven Insights — 98% Satisfaction',
    description:
      'AI analyzes user behavior patterns to guide design choices that genuinely convert and retain users.',
  },
  {
    icon: 'chart-icon',
    title: 'Data-Backed Decisions — 35% More Conversions',
    description: 'Every color, CTA, and layout choice is validated through analytics and A/B testing results.',
  },
  {
    icon: 'target-icon',
    title: 'Conversion-Focused Funnels',
    description: 'We design user journeys that guide people from landing to conversion with minimal friction.',
  },
]

function Advantage() {
  return (
    <section className="uiux-advantage">
      <div className="uiux-advantage__glow uiux-advantage__glow--purple" aria-hidden="true" />
      <div className="uiux-advantage__glow uiux-advantage__glow--blue" aria-hidden="true" />

      <div className="uiux-advantage__inner">
        <div className="uiux-advantage__header">
          <h2 className="uiux-advantage__heading">Design with Intelligence. Deliver with Impact.</h2>
          <p className="uiux-advantage__subheading">
            We don't design for aesthetics alone, every layout and interaction is backed by user
            research and real conversion data.
          </p>
        </div>

        <div className="uiux-advantage__grid">
          {FEATURES.map(({ icon, title, description }) => (
            <div className="uiux-advantage-card" key={title}>
              <div className="uiux-advantage-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="uiux-advantage-card__title">{title}</h3>
              <p className="uiux-advantage-card__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Advantage
