import Breadcrumb from '../../components/Breadcrumb'
import './Hero.css'

function Hero() {
  return (
    <section className="about-hero">
      <div className="about-hero__bg" aria-hidden="true" />

      <div className="about-hero__content">
        <Breadcrumb current="About" />

        <p className="about-hero__eyebrow">About Us</p>

        <h1 className="about-hero__title">We Are Problem Solvers, Not Just Developers</h1>

        <p className="about-hero__intro">
          ARA Discover Technologies is a next-generation IT company in Thanjavur, built to
          deliver intelligent digital solutions through the power of artificial intelligence and
          automation. We don&apos;t just take briefs and write code, we understand your business,
          challenge assumptions, and build technology that actually moves the needle.
        </p>

        <div className="about-hero__actions">
          <a className="about-hero__cta" href={`${import.meta.env.BASE_URL}contact`}>
            Talk to Us
            <svg className="about-hero__cta-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
