import './Technologies.css'

const STACK = [
  {
    category: 'Frontend',
    items: [
      { icon: 'react-icon', label: 'React' },
      { icon: 'nextjs-icon', label: 'Next.js' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { icon: 'nodejs-icon', label: 'Node.js' },
      { icon: 'python-icon', label: 'Python' },
    ],
  },
  {
    category: 'Database',
    items: [
      { icon: 'leaf-icon', label: 'MongoDB' },
      { icon: 'database-icon', label: 'PostgreSQL' },
    ],
  },
  {
    category: 'Cloud',
    items: [
      { icon: 'cloud-icon', label: 'AWS' },
      { icon: 'firebase-icon', label: 'Firebase' },
    ],
  },
  {
    category: 'AI Tools',
    items: [
      { icon: 'brain-icon', label: 'OpenAI' },
      { icon: 'brain-icon', label: 'LangChain' },
      { icon: 'brain-icon', label: 'TensorFlow' },
    ],
  },
  {
    category: 'Testing & DevOps',
    items: [
      { icon: 'check-circle-icon', label: 'Jest' },
      { icon: 'check-circle-icon', label: 'Cypress' },
      { icon: 'docker-icon', label: 'Docker' },
    ],
  },
]

function Technologies() {
  return (
    <section className="sd-tech-stack">
      <div className="sd-tech-stack__glow sd-tech-stack__glow--blue" aria-hidden="true" />
      <div className="sd-tech-stack__glow sd-tech-stack__glow--teal" aria-hidden="true" />

      <div className="sd-tech-stack__inner">
        <h2 className="sd-tech-stack__heading">Technologies We Use</h2>

        <div className="sd-tech-stack__grid">
          {STACK.map(({ category, items }) => (
            <div className="sd-tech-column" key={category}>
              <h3 className="sd-tech-column__title">{category}</h3>
              <div className="sd-tech-column__tags">
                {items.map(({ icon, label }, index) => (
                  <div className="sd-tech-tag" key={`${category}-${label}-${index}`}>
                    <svg className="sd-tech-tag__icon" role="presentation" aria-hidden="true">
                      <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                    </svg>
                    <span className="sd-tech-tag__label">{label}</span>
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

export default Technologies
