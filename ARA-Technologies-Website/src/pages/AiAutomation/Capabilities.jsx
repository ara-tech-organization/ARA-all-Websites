import './Capabilities.css'

const CAPABILITIES = [
  {
    title: 'Business Process Automation',
    body: 'We automate repetitive, time-consuming tasks including workflow automation, data entry automation, email and notification systems, and report generation, saving time and reducing costly errors.',
  },
  {
    title: 'AI Chatbot Development',
    body: 'Our ai chatbot development builds smart virtual assistants that interact with your customers 24/7, handling support, lead qualification, appointment booking, and FAQs automatically.',
  },
  {
    title: 'AI-Powered Analytics & Insights',
    body: 'Turn raw data into actionable intelligence with predictive analytics, business insight dashboards, performance tracking, and anomaly detection.',
  },
  {
    title: 'Custom AI Solutions',
    body: 'We design tailored custom ai solutions and generative ai development in Thanjavur around your unique workflows, including recommendation systems, image and text processing, and NLP/ML models.',
  },
  {
    title: 'Workflow & System Integration',
    body: 'Connect your existing tools into one seamless, automated ecosystem through CRM/ERP integration, website and app connections, and third-party API syncing.',
  },
]

function Capabilities() {
  return (
    <section className="ai-capabilities">
      <div className="ai-capabilities__inner">
        <h2 className="ai-capabilities__heading">What We Offer</h2>

        <div className="ai-capabilities__rows">
          {CAPABILITIES.map(({ title, body }) => (
            <div className="ai-capability-row" key={title}>
              <h3 className="ai-capability-row__title">{title}</h3>
              <p className="ai-capability-row__body">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Capabilities
