import './Hero.css'

const STATS = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '50+', label: 'Happy Clients' },
  { value: '5+', label: 'Years of Experience' },
  { value: '99%', label: 'Client Satisfaction' },
]

// x/y (SVG viewBox space, 0-100) and left/top (CSS %, same coordinate space)
// stay in lockstep so each spoke line points exactly at its floating badge.
const HUB_BADGES = [
  { x: 12, y: 18, left: '12%', top: '18%', delay: '0s', duration: '5s', icon: 'graduation-cap-icon', color: '#e5472a', label: 'SchoolMate' },
  { x: 78, y: 12, left: '78%', top: '12%', delay: '0.4s', duration: '5.7s', icon: 'share-icon', color: '#f29a1f', label: 'Social Forge' },
  { x: 86, y: 62, left: '86%', top: '62%', delay: '0.8s', duration: '6.4s', icon: 'chat-icon', color: '#168a5a', label: 'ChatPilot' },
  { x: 16, y: 74, left: '16%', top: '74%', delay: '1.2s', duration: '7.1s', icon: 'gem-icon', color: '#e5472a', label: 'Jewellery' },
  { x: 52, y: 92, left: '52%', top: '92%', delay: '1.6s', duration: '7.8s', icon: 'users-icon', color: '#c7860a', label: 'Humansync' },
]

function HeroHub() {
  return (
    <div className="hero-hub" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="hero-hub__svg">
        <defs>
          <linearGradient id="hero-hub-line" x1="0" x2="1">
            <stop offset="0" stopColor="#e5472a" stopOpacity="0.5" />
            <stop offset="1" stopColor="#f29a1f" stopOpacity="0.5" />
          </linearGradient>
          <radialGradient id="hero-hub-core">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#fdeae6" />
          </radialGradient>
        </defs>

        <circle cx="50" cy="50" r="30" fill="none" stroke="#e3e6ec" strokeWidth="0.35" strokeDasharray="1.2 1.6" />
        <circle cx="50" cy="50" r="42" fill="none" stroke="#e3e6ec" strokeWidth="0.35" />

        {HUB_BADGES.map(({ label, color, duration, x, y }) => (
          <g key={label}>
            <line x1="50" y1="50" x2={x} y2={y} stroke="url(#hero-hub-line)" strokeWidth="0.45" />
            <circle r="0.9" fill={color} className="hero-hub__dot">
              <animateMotion dur={duration} repeatCount="indefinite" path={`M50 50 L${x} ${y}`} />
            </circle>
          </g>
        ))}

        <circle cx="50" cy="50" r="12" fill="url(#hero-hub-core)" stroke="#c9ced8" strokeWidth="0.4" />
        <circle cx="50" cy="50" r="16" fill="none" stroke="#e5472a" strokeOpacity="0.25" strokeWidth="0.4">
          <animate attributeName="r" values="14;18;14" dur="4s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.3;0;0.3" dur="4s" repeatCount="indefinite" />
        </circle>
      </svg>

      <div className="hero-hub__core-label">
        <svg role="presentation" aria-hidden="true">
          <use href={`${import.meta.env.BASE_URL}icons.svg#sparkles-icon`}></use>
        </svg>
        <span>AI core</span>
      </div>

      {HUB_BADGES.map(({ left, top, delay, duration, icon, color, label }) => (
        <div
          key={label}
          className="hero-hub__badge"
          style={{ left, top, animationDelay: delay, animationDuration: duration }}
        >
          <span className="hero-hub__badge-icon" style={{ background: `${color}1a`, color }}>
            <svg role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
            </svg>
          </span>
          <span className="hero-hub__badge-label">{label}</span>
        </div>
      ))}
    </div>
  )
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__text">
          <h1 className="hero__title">
            Transforming Businesses in Thanjavur with AI-Driven Technology
          </h1>

          <p className="hero__subtitle">
            At ARA Discover Technologies, a leading IT company in Thanjavur, we help businesses
            across Thanjavur and Tamil Nadu grow through intelligent software, powerful mobile
            apps, and high-performing websites, all built with the power of automation and
            artificial intelligence. As a full-service software development company in Thanjavur,
            we don&apos;t just write code, we build solutions that are faster to build, smarter to
            run, and designed to scale with your ambitions. Whether you&apos;re a local startup
            taking your first digital step or an established enterprise ready to modernize, ARA
            Discover Technologies is the technology partner that turns your idea into a real,
            working product.
          </p>

          <div className="hero__actions">
            <a className="hero__cta hero__cta--primary" href={`${import.meta.env.BASE_URL}contact`}>
              Take First Step
              <svg className="hero__cta-icon" role="presentation" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
              </svg>
            </a>
            <a className="hero__cta hero__cta--secondary" href="https://wa.me/918110015152" target="_blank" rel="noreferrer">
              Chat Now
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <HeroHub />
        </div>
      </div>

      <div className="hero__stats">
        <div className="hero__divider" />
        <div className="hero__stat-grid">
          {STATS.map(({ value, label }) => (
            <div className="hero__stat" key={label}>
              <span className="hero__stat-tick" />
              <span className="hero__stat-value">{value}</span>
              <span className="hero__stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
