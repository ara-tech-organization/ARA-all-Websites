import './TechStack.css'

const STACK = [
  {
    category: 'Frontend & Web',
    items: [
      { icon: 'react-icon', label: 'React.js' },
      { icon: 'nextjs-icon', label: 'Next.js' },
      { icon: 'vue-icon', label: 'Vue.js' },
      { icon: 'bracket-lang-icon', label: 'HTML5/CSS3' },
      { icon: 'tailwind-icon', label: 'Tailwind CSS' },
      { icon: 'typescript-icon', label: 'TypeScript' },
    ],
  },
  {
    category: 'Backend & Software',
    items: [
      { icon: 'nodejs-icon', label: 'Node.js' },
      { icon: 'python-icon', label: 'Python (Django/FastAPI)' },
      { icon: 'bracket-lang-icon', label: 'Java (Spring Boot)' },
      { icon: 'bracket-lang-icon', label: 'PHP (Laravel)' },
      { icon: 'bracket-lang-icon', label: '.NET' },
    ],
  },
  {
    category: 'Mobile App Development',
    items: [
      { icon: 'flutter-icon', label: 'Flutter' },
      { icon: 'react-icon', label: 'React Native' },
      { icon: 'kotlin-icon', label: 'Kotlin (Android)' },
      { icon: 'swift-icon', label: 'Swift (iOS)' },
    ],
  },
  {
    category: 'Database & Cloud',
    items: [
      { icon: 'database-icon', label: 'MySQL' },
      { icon: 'database-icon', label: 'PostgreSQL' },
      { icon: 'leaf-icon', label: 'MongoDB' },
      { icon: 'flame-icon', label: 'Firebase' },
      { icon: 'cloud-icon', label: 'AWS' },
      { icon: 'cloud-icon', label: 'Google Cloud Platform' },
      { icon: 'cloud-icon', label: 'Microsoft Azure' },
    ],
  },
  {
    category: 'AI & Automation',
    items: [
      { icon: 'bracket-pair-icon', label: 'Python (TensorFlow/PyTorch)' },
      { icon: 'bracket-pair-icon', label: 'OpenAI/LLM APIs' },
      { icon: 'cluster-icon', label: 'Zapier/Make for workflow automation' },
      { icon: 'cluster-icon', label: 'custom RPA scripts' },
      { icon: 'chart-icon', label: 'predictive analytics tools' },
    ],
  },
  {
    category: 'DevOps & Tools',
    items: [
      { icon: 'docker-icon', label: 'Docker' },
      { icon: 'pipeline-icon', label: 'Kubernetes' },
      { icon: 'git-icon', label: 'Git/GitHub' },
      { icon: 'pipeline-icon', label: 'CI/CD pipelines' },
      { icon: 'ticket-icon', label: 'Postman' },
      { icon: 'ticket-icon', label: 'Jira' },
    ],
  },
]

function TechStack() {
  return (
    <section className="tech-stack">
      <div className="tech-stack__glow tech-stack__glow--blue" aria-hidden="true" />
      <div className="tech-stack__glow tech-stack__glow--teal" aria-hidden="true" />

      <div className="tech-stack__inner">
        <div className="tech-stack__header">
          <h2 className="tech-stack__heading">Our Technology Stack</h2>
          <p className="tech-stack__subheading">
            We build on proven, modern technologies — combined with AI-powered tools — to
            deliver fast, secure, and scalable products.
          </p>
        </div>

        <div className="tech-stack__grid">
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

export default TechStack
