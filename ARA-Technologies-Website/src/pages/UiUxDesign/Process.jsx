import './Process.css'

const STEPS = [
  {
    number: '01',
    tone: 'primary',
    icon: 'search-icon',
    title: 'Research & Discovery',
    description: 'Combining user research, business analysis, and competitor insights to shape better solutions.',
  },
  {
    number: '02',
    tone: 'tertiary',
    icon: 'layout-icon',
    title: 'Wireframing',
    description: 'Structuring layouts and user flows before visual design begins.',
  },
  {
    number: '03',
    tone: 'secondary',
    icon: 'palette-icon',
    title: 'UI Design',
    description: 'Crafting clean, modern, on-brand interfaces.',
  },
  {
    number: '04',
    tone: 'accent',
    icon: 'component-icon',
    title: 'Prototyping',
    description: 'Building interactive prototypes to validate design decisions.',
  },
  {
    number: '05',
    tone: 'teal',
    icon: 'refresh-icon',
    title: 'Test & Refine',
    description: 'Turning feedback into a polished final experience.',
  },
  {
    number: '06',
    tone: 'tertiary',
    icon: 'package-icon',
    title: 'Final Delivery',
    description: 'Developer-ready assets and design documentation.',
  },
]

function Process() {
  return (
    <section className="uiux-process">
      <div className="uiux-process__inner">
        <h2 className="uiux-process__heading">Our Design Process</h2>

        <div className="uiux-process__grid">
          {STEPS.map(({ number, tone, icon, title, description }, index) => (
            <div className="uiux-process-step" key={number}>
              <div className="uiux-process-step__top">
                <div className={`uiux-process-step__icon uiux-process-step__icon--${tone}`}>
                  <svg role="presentation" aria-hidden="true">
                    <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                  </svg>
                </div>
                <span className={`uiux-process-step__number uiux-process-step__number--${tone}`}>
                  {number}
                </span>
                {index < STEPS.length - 1 && (
                  <div className="uiux-process-step__line" aria-hidden="true" />
                )}
              </div>
              <h3 className="uiux-process-step__title">{title}</h3>
              <p className="uiux-process-step__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
