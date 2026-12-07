import './Technologies.css'

const STACK = [
  {
    category: 'Cross-Platform',
    items: [
      { icon: 'flutter-icon', label: 'Flutter' },
      { icon: 'react-icon', label: 'React Native' },
    ],
  },
  {
    category: 'Native',
    items: [
      { icon: 'android-icon', label: 'Kotlin' },
      { icon: 'swift-icon', label: 'Swift' },
    ],
  },
  {
    category: 'Backend & Cloud',
    items: [
      { icon: 'firebase-icon', label: 'Firebase' },
      { icon: 'cloud-icon', label: 'AWS Amplify' },
      { icon: 'nodejs-icon', label: 'Node.js' },
    ],
  },
  {
    category: 'APIs & Integration',
    items: [
      { icon: 'braces-icon', label: 'REST APIs' },
      { icon: 'graphql-icon', label: 'GraphQL' },
      { icon: 'banknote-icon', label: 'Stripe' },
      { icon: 'map-icon', label: 'Google Maps' },
    ],
  },
  {
    category: 'AI & ML',
    items: [
      { icon: 'brain-icon', label: 'OpenAI' },
      { icon: 'brain-icon', label: 'TensorFlow Lite' },
      { icon: 'brain-icon', label: 'ML Kit' },
    ],
  },
  {
    category: 'Testing & DevOps',
    items: [
      { icon: 'check-circle-icon', label: 'Jest' },
      { icon: 'check-circle-icon', label: 'Detox' },
      { icon: 'github-icon', label: 'GitHub Actions' },
    ],
  },
]

function Technologies() {
  return (
    <section className="technologies">
      <div className="technologies__glow technologies__glow--blue" aria-hidden="true" />
      <div className="technologies__glow technologies__glow--teal" aria-hidden="true" />

      <div className="technologies__inner">
        <h2 className="technologies__heading">Technologies We Use</h2>

        <div className="technologies__grid">
          {STACK.map(({ category, items }) => (
            <div className="tech-column" key={category}>
              <h3 className="tech-column__title">{category}</h3>
              <div className="tech-column__tags">
                {items.map(({ icon, label }, index) => (
                  <div className="tech-tag" key={`${category}-${label}-${index}`}>
                    <svg className="tech-tag__icon" role="presentation" aria-hidden="true">
                      <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                    </svg>
                    <span className="tech-tag__label">{label}</span>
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
