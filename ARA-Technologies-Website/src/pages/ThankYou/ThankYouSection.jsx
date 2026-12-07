import { Link } from 'react-router-dom'
import './ThankYouSection.css'

function ThankYouSection() {
  return (
    <section className="thank-you">
      <div className="thank-you__bg" aria-hidden="true" />

      <div className="thank-you__content">
        <div className="thank-you__icon">
          <svg role="presentation" aria-hidden="true">
            <use href={`${import.meta.env.BASE_URL}icons.svg#check-circle-icon`}></use>
          </svg>
        </div>

        <h1 className="thank-you__title">Thank You!</h1>

        <p className="thank-you__body">
          Your enquiry has been received. Our Thanjavur-based team will review the details and
          get back to you within 24 hours with next steps.
        </p>

        <div className="thank-you__actions">
          <Link className="thank-you__btn thank-you__btn--primary" to="/">
            Back to Home
          </Link>
          <Link className="thank-you__btn thank-you__btn--secondary" to="/services">
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ThankYouSection
