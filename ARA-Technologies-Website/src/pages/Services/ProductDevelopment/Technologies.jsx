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
    category: 'Mobile',
    items: [
      { icon: 'flutter-icon', label: 'Flutter' },
      { icon: 'react-icon', label: 'React Native' },
    ],
  },
  {
    category: 'Cloud infrastructure',
    items: [
      { icon: 'cloud-icon', label: 'AWS' },
      { icon: 'firebase-icon', label: 'Firebase' },
    ],
  },
  {
    category: 'AI and automation',
    items: [
      { icon: 'brain-icon', label: 'OpenAI' },
      { icon: 'brain-icon', label: 'LangChain' },
      { icon: 'brain-icon', label: 'TensorFlow' },
    ],
  },
  {
    category: 'Reliable DevOps',
    items: [
      { icon: 'docker-icon', label: 'Docker' },
      { icon: 'github-icon', label: 'GitHub Actions' },
      { icon: 'pipeline-icon', label: 'CI/CD pipelines' },
    ],
  },
]

function Technologies() {
  return (
    <section className="pd-technologies">
      <div className="pd-technologies__glow pd-technologies__glow--blue" aria-hidden="true" />
      <div className="pd-technologies__glow pd-technologies__glow--teal" aria-hidden="true" />

      <div className="pd-technologies__inner">
        <h2 className="pd-technologies__heading">Technologies &amp; Tools</h2>

        <div className="pd-technologies__grid">
          {STACK.map(({ category, items }) => (
            <div className="pd-tech-column" key={category}>
              <h3 className="pd-tech-column__title">{category}</h3>
              <div className="pd-tech-column__tags">
                {items.map(({ icon, label }, index) => (
                  <div className="pd-tech-tag" key={`${category}-${label}-${index}`}>
                    <svg className="pd-tech-tag__icon" role="presentation" aria-hidden="true">
                      <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                    </svg>
                    <span className="pd-tech-tag__label">{label}</span>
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
