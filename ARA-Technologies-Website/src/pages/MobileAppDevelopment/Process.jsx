import './Process.css'

const STEPS = [
  {
    number: '01',
    tone: 'primary',
    icon: 'file-text-icon',
    title: 'Requirement Analysis',
    description: 'Understanding your users, goals, and feature priorities.',
  },
  {
    number: '02',
    tone: 'tertiary',
    icon: 'pen-icon',
    title: 'UI/UX Design',
    description: 'Designing intuitive, engaging app experiences.',
  },
  {
    number: '03',
    tone: 'secondary',
    icon: 'code-icon',
    title: 'Development',
    description: 'Agile sprints using Flutter, React Native, or native SDKs with AI-assisted coding.',
  },
  {
    number: '04',
    tone: 'accent',
    icon: 'check-circle-icon',
    title: 'Testing & QA',
    description: 'Comprehensive testing for reliable software.',
  },
  {
    number: '05',
    tone: 'teal',
    icon: 'rocket-icon',
    title: 'Deployment',
    description: 'Smooth submission and launch across app stores.',
  },
  {
    number: '06',
    tone: 'tertiary',
    icon: 'refresh-icon',
    title: 'Maintenance & Growth',
    description: 'Ongoing updates, monitoring, and feature iteration.',
  },
]

function Process() {
  return (
    <section className="mobile-process">
      <div className="mobile-process__inner">
        <h2 className="mobile-process__heading">Our Mobile App Development Process</h2>

        <div className="mobile-process__grid">
          {STEPS.map(({ number, tone, icon, title, description }, index) => (
            <div className="mobile-process-step" key={number}>
              <div className="mobile-process-step__top">
                <div className={`mobile-process-step__icon mobile-process-step__icon--${tone}`}>
                  <svg role="presentation" aria-hidden="true">
                    <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                  </svg>
                </div>
                <span className={`mobile-process-step__number mobile-process-step__number--${tone}`}>
                  {number}
                </span>
                {index < STEPS.length - 1 && (
                  <div className="mobile-process-step__line" aria-hidden="true" />
                )}
              </div>
              <h3 className="mobile-process-step__title">{title}</h3>
              <p className="mobile-process-step__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
