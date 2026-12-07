import './Advantage.css'

const CARDS = [
  {
    icon: 'braces-icon',
    title: 'AI-Assisted Coding — 3x Faster',
    description:
      'We use AI tools internally to write, review, and test code faster than conventional development teams, without compromising quality.',
  },
  {
    icon: 'workflow-icon',
    title: 'Automated Workflows — 50% Cost Saved',
    description:
      'Automated pipelines remove manual bottlenecks and reduce errors across every stage of your project, keeping timelines and budgets predictable.',
  },
  {
    icon: 'activity-icon',
    title: 'Smart Analytics — 99% Accuracy',
    description:
      'Every project we deliver ships with integrated analytics, so you can measure real performance from day one.',
  },
  {
    icon: 'refresh-icon',
    title: 'Continuous Improvement — Infinitely Scalable',
    description:
      "We don't disappear after launch. Your software keeps getting optimized, faster, and smarter over time.",
  },
]

function Advantage() {
  return (
    <section className="sd-advantage">
      <div className="sd-advantage__glow sd-advantage__glow--red" aria-hidden="true" />
      <div className="sd-advantage__glow sd-advantage__glow--blue" aria-hidden="true" />

      <div className="sd-advantage__inner">
        <div className="sd-advantage__header">
          <h2 className="sd-advantage__heading">Smarter Development. Faster Delivery.</h2>
          <p className="sd-advantage__subheading">
            Unlike traditional development agencies, we build AI and automation into every stage
            of the process, from writing the first line of code to post-launch support.
          </p>
        </div>

        <div className="sd-advantage__grid">
          {CARDS.map(({ icon, title, description }) => (
            <div className="sd-advantage-card" key={title}>
              <div className="sd-advantage-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="sd-advantage-card__title">{title}</h3>
              <p className="sd-advantage-card__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Advantage
