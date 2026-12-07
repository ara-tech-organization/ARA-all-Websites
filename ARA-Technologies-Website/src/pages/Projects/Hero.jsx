import Breadcrumb from '../../components/Breadcrumb'
import './Hero.css'

function Hero() {
  return (
    <section className="projects-hero">
      <div className="projects-hero__bg" aria-hidden="true" />

      <div className="projects-hero__content">
        <Breadcrumb current="Projects" />
        <h1 className="projects-hero__title">Our Projects</h1>
      </div>
    </section>
  )
}

export default Hero
