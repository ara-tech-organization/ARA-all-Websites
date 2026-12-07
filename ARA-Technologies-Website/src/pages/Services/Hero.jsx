import Breadcrumb from '../../components/Breadcrumb'
import './Hero.css'

function Hero() {
  return (
    <section className="services-hero">
      <div className="services-hero__bg" aria-hidden="true" />

      <div className="services-hero__content">
        <Breadcrumb current="Services" />

        <h1 className="services-hero__title">Our Services</h1>

        <p className="services-hero__subhead">
          End-to-end digital solutions powered by AI, automation, and modern engineering —
          built to fit your business, not the other way around.
        </p>
      </div>
    </section>
  )
}

export default Hero
