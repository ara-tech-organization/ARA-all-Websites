import './Process.css'

const STEPS = [
  {
    number: '01',
    tone: 'primary',
    icon: 'search-icon',
    title: 'Discovery',
    description: 'Understanding your business goals and requirements in depth.',
  },
  {
    number: '02',
    tone: 'secondary',
    icon: 'pencil-ruler-icon',
    title: 'Planning',
    description: 'Defining architecture, features, sprint timelines, and API design.',
  },
  {
    number: '03',
    tone: 'tertiary',
    icon: 'code-icon',
    title: 'Development',
    description: 'Building with modern technologies and AI-assisted coding tools.',
  },
  {
    number: '04',
    tone: 'accent',
    icon: 'check-circle-icon',
    title: 'Testing',
    description: 'Rigorous QA to catch issues before they reach production.',
  },
  {
    number: '05',
    tone: 'teal',
    icon: 'rocket-icon',
    title: 'Deployment',
    description: 'Launching efficiently with minimal downtime.',
  },
  {
    number: '06',
    tone: 'primary',
    icon: 'trending-icon',
    title: 'Support & Scale',
    description: 'Continuous optimization built around your growth.',
  },
]

function Process() {
  return (
    <section className="sd-process">
      <div className="sd-process__inner">
        <div className="sd-process__header">
          <h2 className="sd-process__heading">Our Agile Software Development Process</h2>
          <p className="sd-process__subheading">
            As a full-stack development company in Thanjavur, we follow agile software
            development in Thanjavur best practices through six clear stages:
          </p>
        </div>

        <div className="sd-process__grid">
          {STEPS.map(({ number, tone, icon, title, description }, index) => (
            <div className="sd-process-step" key={number}>
              <div className="sd-process-step__top">
                <div className={`sd-process-step__icon sd-process-step__icon--${tone}`}>
                  <svg role="presentation" aria-hidden="true">
                    <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                  </svg>
                </div>
                <span className={`sd-process-step__number sd-process-step__number--${tone}`}>
                  {number}
                </span>
                {index < STEPS.length - 1 && (
                  <div className="sd-process-step__line" aria-hidden="true" />
                )}
              </div>
              <h3 className="sd-process-step__title">{title}</h3>
              <p className="sd-process-step__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
