import ContactInfo from './ContactInfo'
import ContactForm from './ContactForm'
import './ContactSection.css'

function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-section__bg" aria-hidden="true" />

      <div className="contact-section__inner">
        <div className="contact-section__split">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

export default ContactSection
