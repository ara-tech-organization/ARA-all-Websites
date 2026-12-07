import './Philosophy.css'

const PRINCIPLES = [
  {
    icon: 'workflow-icon',
    tone: 'secondary',
    title: 'Automate Everything',
    description:
      'We remove repetitive, manual work wherever possible, for our clients and within our own delivery process.',
  },
  {
    icon: 'brain-icon',
    tone: 'tertiary',
    title: 'Enhance Intelligence',
    description:
      'We embed AI into the products we build, not as a buzzword, but as a genuine driver of better decisions and outcomes.',
  },
  {
    icon: 'zap-icon',
    tone: 'primary',
    title: 'Deliver Faster',
    description:
      'Automation and AI-assisted development mean shorter timelines without compromising on quality.',
  },
]

function Philosophy() {
  return (
    <section className="philosophy">
      <div className="philosophy__inner">
        <div className="philosophy__header">
          <h2 className="philosophy__heading">Our Philosophy</h2>
          <p className="philosophy__subheading">Three principles guide everything we build:</p>
        </div>

        <div className="philosophy__grid">
          {PRINCIPLES.map(({ icon, tone, title, description }) => (
            <div className="principle-card" key={title}>
              <div className={`principle-card__icon principle-card__icon--${tone}`}>
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="principle-card__title">{title}</h3>
              <p className="principle-card__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Philosophy
