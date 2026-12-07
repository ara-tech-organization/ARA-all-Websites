import './Usp.css'

const FEATURES = [
  {
    icon: 'lightbulb-icon',
    title: 'Idea Validation First',
    description:
      'Before a single line of code is written, we test your concept with real users and real data, so your product development investment goes toward something the market genuinely wants.',
  },
  {
    icon: 'cpu-icon',
    title: 'AI-Driven Architecture',
    description: 'Integrating intelligent capabilities into your product from the earliest development stages.',
  },
  {
    icon: 'workflow-icon',
    title: 'Automation-Driven Efficiency',
    description: 'Automated architecture lets your product scale without your costs scaling at the same pace.',
  },
  {
    icon: 'layers-icon',
    title: 'Scalable From Day One',
    description:
      "Infrastructure, databases, and APIs built to grow with your user base, whether you're serving hundreds or millions.",
  },
]

function Usp() {
  return (
    <section className="pd-usp">
      <div className="pd-usp__glow pd-usp__glow--blue" aria-hidden="true" />
      <div className="pd-usp__glow pd-usp__glow--purple" aria-hidden="true" />

      <div className="pd-usp__inner">
        <div className="pd-usp__header">
          <h2 className="pd-usp__heading">Our USP — From Idea to Product to Growth</h2>
          <p className="pd-usp__subheading">
            As a trusted name in AI product development in Thanjavur, we focus on the entire
            journey — validating your concept, building it right, and scaling it sustainably.
          </p>
        </div>

        <div className="pd-usp__grid">
          {FEATURES.map(({ icon, title, description }) => (
            <div className="pd-usp-card" key={title}>
              <div className="pd-usp-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="pd-usp-card__title">{title}</h3>
              <p className="pd-usp-card__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Usp
