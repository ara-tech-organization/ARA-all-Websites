import Breadcrumb from '../../components/Breadcrumb'
import './Hero.css'

function Hero() {
  return (
    <section className="careers-hero">
      <div className="careers-hero__bg" aria-hidden="true">
        <div className="careers-hero__mesh careers-hero__mesh--red" />
        <div className="careers-hero__mesh careers-hero__mesh--blue" />
        <div className="careers-hero__mesh careers-hero__mesh--purple" />
      </div>

      <div className="careers-hero__content">
        <Breadcrumb current="Careers" tone="dark" />

        <p className="careers-hero__eyebrow">Careers at ARA Discover Technologies</p>

        <div className="careers-hero__pill">
          <span className="careers-hero__pill-dot" />
          No Current Job Openings
        </div>

        <h1 className="careers-hero__title">Build the Future With Us.</h1>

        <p className="careers-hero__intro">
          We&apos;re always interested in connecting with talented people who are passionate
          about technology, design, AI, and building meaningful digital products.
        </p>

        <div className="careers-hero__note">
          We don&apos;t have any active positions available at the moment. However, our team is
          growing, and new opportunities may open in the future.
        </div>

        <div className="careers-hero__actions">
          <a className="careers-hero__btn careers-hero__btn--primary" href={`${import.meta.env.BASE_URL}contact`}>
            Stay Connected
            <svg className="careers-hero__btn-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
          <a className="careers-hero__btn careers-hero__btn--outline" href="/">
            Back to Home
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero
