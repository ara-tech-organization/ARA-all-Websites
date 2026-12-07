import { ArrowRight, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import logo from './assets/Logo.png'
import './App.css'

const MAIN_SITE = 'https://discovermarketing.co'
const CONTACT_EMAIL = 'aradiscovermarketing@gmail.com'
const CONTACT_PHONE = '+91 81100 25254'
const CONTACT_ADDRESS =
  '67A, Giri Rd, Srinivasapuram, Thanjavur, Tamil Nadu 613009'
const PARTICLE_COUNT = 14
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches,
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY)
    const onChange = () => setReduced(mediaQuery.matches)
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  return reduced
}

// Tracks pointer position within a container and exposes it as CSS custom
// properties (--px / --py, range -1..1) so child layers can translate at
// different speeds via calc() — no per-frame React state, no layout thrash.
function useParallax(strength = 1) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || reduced) return

    let frame = null

    const handleMove = (event) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        const rect = node.getBoundingClientRect()
        const px = ((event.clientX - rect.left) / rect.width - 0.5) * 2
        const py = ((event.clientY - rect.top) / rect.height - 0.5) * 2
        node.style.setProperty('--px', (px * strength).toFixed(3))
        node.style.setProperty('--py', (py * strength).toFixed(3))
        frame = null
      })
    }

    const handleLeave = () => {
      node.style.setProperty('--px', '0')
      node.style.setProperty('--py', '0')
    }

    node.addEventListener('pointermove', handleMove)
    node.addEventListener('pointerleave', handleLeave)

    return () => {
      node.removeEventListener('pointermove', handleMove)
      node.removeEventListener('pointerleave', handleLeave)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reduced, strength])

  return ref
}

// Flips to true the first time the element crosses the given threshold,
// then stops observing — a lightweight one-shot scroll-reveal primitive.
function useReveal(options = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2, ...options },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [options])

  return [ref, visible]
}

function App() {
  const parallaxRef = useParallax(1)
  const [contentRef, contentVisible] = useReveal()

  return (
    <>
      <header className="site-header">
        <ul className="header-contact">
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <Mail size={14} strokeWidth={2} />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </li>
          <li>
            <a href={`tel:${CONTACT_PHONE.replace(/\s+/g, '')}`}>
              <Phone size={14} strokeWidth={2} />
              <span>{CONTACT_PHONE}</span>
            </a>
          </li>
          <li title={CONTACT_ADDRESS}>
            <MapPin size={14} strokeWidth={2} />
            <span>{CONTACT_ADDRESS}</span>
          </li>
        </ul>
      </header>

      <section className="hero" ref={parallaxRef} aria-label="Welcome">
        <div className="hero-bg" aria-hidden="true">
          <div className="aurora" />
          <div className="grid-overlay" />
          <span className="blob blob-a" />
          <span className="blob blob-b" />
          <span className="blob blob-c" />
          <div className="mesh" />
          <div className="rays" />
          <div className="particles">
            {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
              <span
                key={i}
                className="particle"
                style={{
                  left: `${(i * 137) % 100}%`,
                  top: `${(i * 71) % 100}%`,
                  animationDelay: `${(i % 7) * 0.7}s`,
                  animationDuration: `${7 + (i % 5)}s`,
                }}
              />
            ))}
          </div>
          <div className="grain" />
          <div className="vignette" />
        </div>

        <div
          className={`hero-inner${contentVisible ? ' is-visible' : ''}`}
          ref={contentRef}
        >
          <div className="hero-content">
            <span className="glass-badge stagger" style={{ '--d': '0.05s' }}>
              <Globe size={14} strokeWidth={2} />
              Official Website
            </span>

            <h1 className="hero-heading stagger" style={{ '--d': '0.15s' }}>
              Welcome to the Official Digital Home of
              <span className="hero-heading-accent"> ARA Discover Marketing</span>
            </h1>

            <p className="hero-subtext stagger" style={{ '--d': '0.25s' }}>
              You&rsquo;re being redirected to the official ARA Discover
              Marketing website. Continue to our main site for a complete,
              professional overview of our services and solutions.
            </p>

            <div className="hero-actions stagger" style={{ '--d': '0.35s' }}>
              <a
                className="btn btn-primary"
                href={MAIN_SITE}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Main Website
                <ArrowRight size={18} strokeWidth={2} className="btn-arrow" />
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="visual-frame">
              <span className="visual-glow" />
              <img src={logo} alt="" className="visual-logo" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default App
