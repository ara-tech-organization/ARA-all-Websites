import './Process.css'

const STEPS = [
  {
    number: '01',
    tone: 'primary',
    icon: 'activity-icon',
    title: 'Business Analysis',
    description: 'Understanding your operations and identifying automation opportunities.',
  },
  {
    number: '02',
    tone: 'tertiary',
    icon: 'map-icon',
    title: 'Strategy & Planning',
    description: 'Mapping out the right AI and automation approach for your goals.',
  },
  {
    number: '03',
    tone: 'secondary',
    icon: 'workflow-icon',
    title: 'Automation Development',
    description: 'Designing and integrating intelligent workflows.',
  },
  {
    number: '04',
    tone: 'accent',
    icon: 'check-circle-icon',
    title: 'Testing & Optimization',
    description: 'Validating accuracy, handling edge cases, and testing at scale.',
  },
  {
    number: '05',
    tone: 'teal',
    icon: 'rocket-icon',
    title: 'Deployment',
    description: 'Rolling out AI systems without disrupting daily operations.',
  },
  {
    number: '06',
    tone: 'tertiary',
    icon: 'refresh-icon',
    title: 'Continuous Improvement',
    description: 'Ongoing refinement as your business and data evolve.',
  },
]

function Process() {
  return (
    <section className="ai-process">
      <div className="ai-process__inner">
        <h2 className="ai-process__heading">Our AI Implementation Process</h2>

        <div className="ai-process__grid">
          {STEPS.map(({ number, tone, icon, title, description }, index) => (
            <div className="ai-process-step" key={number}>
              <div className="ai-process-step__top">
                <div className={`ai-process-step__icon ai-process-step__icon--${tone}`}>
                  <svg role="presentation" aria-hidden="true">
                    <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                  </svg>
                </div>
                <span className={`ai-process-step__number ai-process-step__number--${tone}`}>
                  {number}
                </span>
                {index < STEPS.length - 1 && <div className="ai-process-step__line" aria-hidden="true" />}
              </div>
              <h3 className="ai-process-step__title">{title}</h3>
              <p className="ai-process-step__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
