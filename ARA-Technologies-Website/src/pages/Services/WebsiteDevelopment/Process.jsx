import './Process.css'

const STEPS = [
  {
    number: '01',
    tone: 'primary',
    icon: 'file-text-icon',
    title: 'Requirement Analysis',
    description: 'Understanding your goals, audience, and brand identity.',
  },
  {
    number: '02',
    tone: 'tertiary',
    icon: 'pen-icon',
    title: 'UI/UX Design',
    description: 'Crafting visually engaging, user-focused layouts.',
  },
  {
    number: '03',
    tone: 'secondary',
    icon: 'code-icon',
    title: 'Development',
    description: 'Building with clean, performant code and AI-assisted coding.',
  },
  {
    number: '04',
    tone: 'accent',
    icon: 'check-circle-icon',
    title: 'Testing & QA',
    description: 'Validating performance, security, and functionality before launch.',
  },
  {
    number: '05',
    tone: 'teal',
    icon: 'rocket-icon',
    title: 'Deployment',
    description: 'Smooth, reliable go-live with zero unnecessary downtime.',
  },
  {
    number: '06',
    tone: 'tertiary',
    icon: 'refresh-icon',
    title: 'Maintenance & Growth',
    description: 'Regular updates, monitoring, and optimization for long-term performance.',
  },
]

function Process() {
  return (
    <section className="wd-process">
      <div className="wd-process__inner">
        <h2 className="wd-process__heading">Our Website Development Process</h2>

        <div className="wd-process__grid">
          {STEPS.map(({ number, tone, icon, title, description }, index) => (
            <div className="wd-process-step" key={number}>
              <div className="wd-process-step__top">
                <div className={`wd-process-step__icon wd-process-step__icon--${tone}`}>
                  <svg role="presentation" aria-hidden="true">
                    <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                  </svg>
                </div>
                <span className={`wd-process-step__number wd-process-step__number--${tone}`}>
                  {number}
                </span>
                {index < STEPS.length - 1 && (
                  <div className="wd-process-step__line" aria-hidden="true" />
                )}
              </div>
              <h3 className="wd-process-step__title">{title}</h3>
              <p className="wd-process-step__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
