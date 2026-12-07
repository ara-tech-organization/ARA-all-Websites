import './Technologies.css'

const STACK = [
  {
    category: 'AI & ML',
    items: [
      { icon: 'brain-icon', label: 'OpenAI' },
      { icon: 'brain-icon', label: 'LangChain' },
      { icon: 'brain-icon', label: 'TensorFlow' },
      { icon: 'brain-icon', label: 'PyTorch' },
    ],
  },
  {
    category: 'Automation',
    items: [
      { icon: 'workflow-icon', label: 'n8n' },
      { icon: 'workflow-icon', label: 'Zapier' },
      { icon: 'workflow-icon', label: 'Make' },
      { icon: 'workflow-icon', label: 'Python Scripts' },
    ],
  },
  {
    category: 'Chatbots & NLP',
    items: [
      { icon: 'bot-icon', label: 'Dialogflow' },
      { icon: 'bot-icon', label: 'Rasa' },
      { icon: 'bot-icon', label: 'OpenAI API' },
    ],
  },
  {
    category: 'Analytics',
    items: [
      { icon: 'activity-icon', label: 'Power BI' },
      { icon: 'activity-icon', label: 'Metabase' },
      { icon: 'activity-icon', label: 'GA4' },
    ],
  },
  {
    category: 'Integration',
    items: [
      { icon: 'braces-icon', label: 'REST APIs' },
      { icon: 'braces-icon', label: 'Webhooks' },
      { icon: 'graphql-icon', label: 'GraphQL' },
    ],
  },
  {
    category: 'Cloud & Infra',
    items: [
      { icon: 'cloud-icon', label: 'AWS' },
      { icon: 'firebase-icon', label: 'Firebase' },
      { icon: 'docker-icon', label: 'Docker' },
    ],
  },
]

function Technologies() {
  return (
    <section className="ai-technologies">
      <div className="ai-technologies__glow ai-technologies__glow--blue" aria-hidden="true" />
      <div className="ai-technologies__glow ai-technologies__glow--teal" aria-hidden="true" />

      <div className="ai-technologies__inner">
        <h2 className="ai-technologies__heading">Tools & Technologies We Use</h2>

        <div className="ai-technologies__grid">
          {STACK.map(({ category, items }) => (
            <div className="ai-tech-column" key={category}>
              <h3 className="ai-tech-column__title">{category}</h3>
              <div className="ai-tech-column__tags">
                {items.map(({ icon, label }, index) => (
                  <div className="ai-tech-tag" key={`${category}-${label}-${index}`}>
                    <svg className="ai-tech-tag__icon" role="presentation" aria-hidden="true">
                      <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                    </svg>
                    <span className="ai-tech-tag__label">{label}</span>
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
