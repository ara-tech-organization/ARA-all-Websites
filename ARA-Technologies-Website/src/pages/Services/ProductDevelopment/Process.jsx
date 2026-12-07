import './Process.css'

const STEPS = [
  {
    number: '01',
    tone: 'primary',
    icon: 'lightbulb-icon',
    title: 'Idea Discovery',
    description: 'Understanding your vision, goals, and target users.',
  },
  {
    number: '02',
    tone: 'tertiary',
    icon: 'activity-icon',
    title: 'Market Research & Validation',
    description:
      'Analyzing demand, mapping competitors, and running a feasibility study to reduce risk before development begins.',
  },
  {
    number: '03',
    tone: 'secondary',
    icon: 'target-icon',
    title: 'Product Strategy',
    description: 'Defining your vision, roadmap, priorities, and path to launch.',
  },
  {
    number: '04',
    tone: 'accent',
    icon: 'pen-icon',
    title: 'UI/UX Design',
    description: 'Designing intuitive, user-first experiences.',
  },
  {
    number: '05',
    tone: 'teal',
    icon: 'code-icon',
    title: 'Development',
    description: 'Building your product using scalable, modern architecture.',
  },
  {
    number: '06',
    tone: 'tertiary',
    icon: 'check-circle-icon',
    title: 'Testing & Launch',
    description: 'Validating every detail before launching your product to real users.',
  },
  {
    number: '07',
    tone: 'secondary',
    icon: 'trending-icon',
    title: 'Growth & Scaling',
    description: 'Ongoing support, optimization, and enhancements as demand increases.',
  },
]

function Process() {
  return (
    <section className="pd-process">
      <div className="pd-process__inner">
        <h2 className="pd-process__heading">Our Product Development Process</h2>
        <p className="pd-process__subheading">
          Our structured, transparent 7-step process takes your idea from concept to launch — and
          beyond:
        </p>

        <div className="pd-process__grid">
          {STEPS.map(({ number, tone, icon, title, description }, index) => (
            <div className="pd-process-step" key={number}>
              <div className="pd-process-step__top">
                <div className={`pd-process-step__icon pd-process-step__icon--${tone}`}>
                  <svg role="presentation" aria-hidden="true">
                    <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                  </svg>
                </div>
                <span className={`pd-process-step__number pd-process-step__number--${tone}`}>
                  {number}
                </span>
                {index < STEPS.length - 1 && (
                  <div className="pd-process-step__line" aria-hidden="true" />
                )}
              </div>
              <h3 className="pd-process-step__title">{title}</h3>
              <p className="pd-process-step__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
