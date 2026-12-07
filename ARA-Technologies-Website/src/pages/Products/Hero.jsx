import Breadcrumb from '../../components/Breadcrumb'
import './Hero.css'

function Hero() {
  return (
    <section className="products-hero">
      <div className="products-hero__bg" aria-hidden="true" />

      <div className="products-hero__content">
        <Breadcrumb current="Products" />

        <h1 className="products-hero__title">Digital Products That Solve Real Problems</h1>

        <p className="products-hero__intro">
          We build innovative digital products powered by AI, automation, and modern technology —
          designed to solve real challenges for schools, agencies, and businesses.
        </p>
      </div>
    </section>
  )
}

export default Hero
