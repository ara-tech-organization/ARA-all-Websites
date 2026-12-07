import './Advantage.css'

const FEATURES = [
  {
    icon: 'brain-icon',
    title: 'AI Used Internally First',
    description:
      'We use AI tools in our own development process, so every client benefits directly from our hands-on AI expertise.',
  },
  {
    icon: 'bot-icon',
    title: 'AI for Every Client — 70% Cost Cut',
    description:
      'We build custom ai solutions that automate business operations and meaningfully cut operational costs.',
  },
  {
    icon: 'refresh-icon',
    title: 'Automated Workflows — 24/7',
    description:
      'Automated workflows across sales, support, and operations that run continuously, without human intervention.',
  },
  {
    icon: 'trending-icon',
    title: 'A Real Competitive Edge',
    description: 'Our clients consistently outperform competitors in speed, efficiency, and customer experience.',
  },
]

function Advantage() {
  return (
    <section className="ai-advantage">
      <div className="ai-advantage__glow ai-advantage__glow--purple" aria-hidden="true" />
      <div className="ai-advantage__glow ai-advantage__glow--blue" aria-hidden="true" />

      <div className="ai-advantage__inner">
        <div className="ai-advantage__header">
          <h2 className="ai-advantage__heading">AI First. Automation Always.</h2>
          <p className="ai-advantage__subheading">
            While other agencies are still adapting to AI, we already use it internally, and we
            build AI automation tools that give our clients a genuine competitive edge.
          </p>
        </div>

        <div className="ai-advantage__grid">
          {FEATURES.map(({ icon, title, description }) => (
            <div className="ai-advantage-card" key={title}>
              <div className="ai-advantage-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="ai-advantage-card__title">{title}</h3>
              <p className="ai-advantage-card__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Advantage
