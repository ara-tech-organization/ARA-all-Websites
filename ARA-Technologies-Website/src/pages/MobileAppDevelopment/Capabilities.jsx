import './Capabilities.css'

const CAPABILITIES = [
  {
    title: 'Business & Enterprise Apps',
    body: 'Our enterprise mobile app development in Thanjavur covers internal tools, field service apps, CRM mobile apps, and reporting dashboards built for real operational workflows.',
  },
  {
    title: 'E-Commerce Apps',
    body: 'Next-Gen Shopping Apps, Seamless checkout, live inventory, and AI-powered recommendations.',
  },
  {
    title: 'On-Demand Service Apps',
    body: 'Real-time platforms for ride-booking, food delivery, and home services, complete with live tracking and vendor panels.',
  },
  {
    title: 'AI-Based Mobile Apps',
    body: 'Intelligent apps powered by machine learning, NLP, and computer vision, including chatbots, image recognition, and predictive analytics.',
  },
  {
    title: 'Cross-Platform App Development',
    body: 'One codebase, two platforms. Using Flutter development and React Native, we build apps that feel genuinely native on both iOS and Android.',
  },
]

function Capabilities() {
  return (
    <section className="capabilities">
      <div className="capabilities__inner">
        <h2 className="capabilities__heading">What We Build</h2>

        <div className="capabilities__rows">
          {CAPABILITIES.map(({ title, body }) => (
            <div className="capability-row" key={title}>
              <h3 className="capability-row__title">{title}</h3>
              <p className="capability-row__body">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Capabilities
