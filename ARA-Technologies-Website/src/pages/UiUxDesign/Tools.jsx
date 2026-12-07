import './Tools.css'

const STACK = [
  {
    category: 'UI Design',
    items: [
      { icon: 'figma-icon', label: 'Figma' },
      { icon: 'palette-icon', label: 'Adobe XD' },
      { icon: 'palette-icon', label: 'Sketch' },
    ],
  },
  {
    category: 'Prototyping',
    items: [
      { icon: 'palette-icon', label: 'Framer' },
      { icon: 'palette-icon', label: 'Protopie' },
      { icon: 'palette-icon', label: 'Principle' },
    ],
  },
  {
    category: 'Design Systems',
    items: [
      { icon: 'component-icon', label: 'Storybook' },
      { icon: 'component-icon', label: 'Zeroheight' },
    ],
  },
  {
    category: 'Motion & Animation',
    items: [
      { icon: 'play-circle-icon', label: 'Lottie' },
      { icon: 'play-circle-icon', label: 'After Effects' },
    ],
  },
  {
    category: 'AI-Assisted Design',
    items: [
      { icon: 'brain-icon', label: 'Galileo AI' },
      { icon: 'brain-icon', label: 'Uizard' },
      { icon: 'brain-icon', label: 'Midjourney' },
    ],
  },
  {
    category: 'Handoff & Collaboration',
    items: [
      { icon: 'file-text-icon', label: 'Zeplin' },
      { icon: 'file-text-icon', label: 'Notion' },
      { icon: 'file-text-icon', label: 'Jira' },
    ],
  },
]

function Tools() {
  return (
    <section className="uiux-tools">
      <div className="uiux-tools__glow uiux-tools__glow--blue" aria-hidden="true" />
      <div className="uiux-tools__glow uiux-tools__glow--teal" aria-hidden="true" />

      <div className="uiux-tools__inner">
        <h2 className="uiux-tools__heading">Tools We Use</h2>

        <div className="uiux-tools__grid">
          {STACK.map(({ category, items }) => (
            <div className="uiux-tech-column" key={category}>
              <h3 className="uiux-tech-column__title">{category}</h3>
              <div className="uiux-tech-column__tags">
                {items.map(({ icon, label }, index) => (
                  <div className="uiux-tech-tag" key={`${category}-${label}-${index}`}>
                    <svg className="uiux-tech-tag__icon" role="presentation" aria-hidden="true">
                      <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                    </svg>
                    <span className="uiux-tech-tag__label">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Tools
