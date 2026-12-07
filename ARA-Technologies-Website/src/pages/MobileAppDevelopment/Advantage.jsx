import './Advantage.css'

const FEATURES = [
  {
    icon: 'sparkles-icon',
    title: 'AI-Powered Features — 2x Speed',
    description:
      'Smart recommendations, chatbots, and AI-driven personalization built directly into your app from day one.',
  },
  {
    icon: 'layers-icon',
    title: 'Cross-Platform App Development — One Codebase',
    description:
      'Using Flutter and React Native, we deliver native-feel apps on both iOS and Android from a single codebase, cutting cost and time without cutting quality.',
  },
  {
    icon: 'lock-icon',
    title: 'Biometric & Encrypted — 100% Secure',
    description: 'End-to-end encryption and biometric authentication protect every user by default.',
  },
  {
    icon: 'chart-icon',
    title: 'Analytics & Iteration — Built to Grow',
    description:
      'Built-in analytics, A/B testing, and post-launch iteration keep your app improving long after launch.',
  },
]

function Advantage() {
  return (
    <section className="advantage">
      <div className="advantage__glow advantage__glow--purple" aria-hidden="true" />
      <div className="advantage__glow advantage__glow--blue" aria-hidden="true" />

      <div className="advantage__inner">
        <div className="advantage__header">
          <h2 className="advantage__heading">Smarter Apps. Faster Launches.</h2>
          <p className="advantage__subheading">
            We embed AI and automation into every phase of mobile development to ship faster,
            reduce bugs, and deliver a better user experience.
          </p>
        </div>

        <div className="advantage__grid">
          {FEATURES.map(({ icon, title, description }) => (
            <div className="advantage-card" key={title}>
              <div className="advantage-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="advantage-card__title">{title}</h3>
              <p className="advantage-card__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Advantage
