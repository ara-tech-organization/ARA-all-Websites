import './Process.css'

const STEPS = [
  {
    number: '01',
    tone: 'primary',
    icon: 'search-icon',
    title: 'Discover',
    description: 'We start by understanding your business, your goals, and your challenges in depth.',
  },
  {
    number: '02',
    tone: 'tertiary',
    icon: 'pencil-ruler-icon',
    title: 'Design',
    description: 'We craft smart, scalable solutions tailored specifically to what you need.',
  },
  {
    number: '03',
    tone: 'secondary',
    icon: 'bracket-pair-icon',
    title: 'Develop',
    description: 'We build using modern technologies and AI-powered development tools.',
  },
  {
    number: '04',
    tone: 'accent',
    icon: 'rocket-icon',
    title: 'Deploy',
    description: 'We launch your product quickly and efficiently, without unnecessary delays.',
  },
  {
    number: '05',
    tone: 'teal',
    icon: 'headset-icon',
    title: 'Support',
    description:
      'We provide ongoing maintenance, monitoring, and updates to keep your product running smoothly.',
  },
  {
    number: '06',
    tone: 'tertiary',
    icon: 'trending-icon',
    title: 'Scale',
    description: 'We continue optimizing and automating as your business grows.',
  },
]

function Process() {
  return (
    <section className="process">
      <div className="process__inner">
        <h2 className="process__heading">A Proven Path From Idea to Impact</h2>

        <div className="process__grid">
          {STEPS.map(({ number, tone, icon, title, description }, index) => (
            <div className="process-step" key={number}>
              <div className="process-step__top">
                <div className={`process-step__icon process-step__icon--${tone}`}>
                  <svg role="presentation" aria-hidden="true">
                    <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                  </svg>
                </div>
                <span className={`process-step__number process-step__number--${tone}`}>
                  {number}
                </span>
                {index < STEPS.length - 1 && (
                  <div className="process-step__line" aria-hidden="true" />
                )}
              </div>
              <h3 className="process-step__title">{title}</h3>
              <p className="process-step__desc">{description}</p>
            </div>
          ))}
        </div>

        <a className="process__cta" href={`${import.meta.env.BASE_URL}contact`}>
          Call Now
          <svg className="process__cta-icon" role="presentation" aria-hidden="true">
            <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
          </svg>
        </a>
      </div>
    </section>
  )
}

export default Process
