import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CustomSelect from '../../components/CustomSelect'
import './ContactForm.css'

const CONTACT_ENDPOINT = 'https://discovertechnologies.co/api/email.php'

const SERVICE_OPTIONS = [
  'Software Development',
  'Mobile App Development',
  'Website Development',
  'AI & Automation',
  'UI/UX Design',
  'Product Development',
]

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service: '',
  details: '',
}

function ContactForm() {
  const navigate = useNavigate()
  const [form, setForm] = useState(INITIAL_FORM)
  const [serviceError, setServiceError] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleServiceChange = (value) => {
    setForm((prev) => ({ ...prev, service: value }))
    setServiceError(false)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.service) {
      setServiceError(true)
      return
    }

    setSubmitting(true)
    setSubmitError('')

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'Website Form' }),
      })
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Something went wrong. Please try again.')
      }

      setForm(INITIAL_FORM)
      navigate('/thank-you')
    } catch {
      setSubmitError("We couldn't send that — please try again, or reach us directly using the details on the left.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-field">
        <label className="contact-field__label" htmlFor="contact-name">
          Full name
        </label>
        <input
          id="contact-name"
          className="contact-field__control"
          type="text"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange('name')}
          required
        />
      </div>

      <div className="contact-field">
        <label className="contact-field__label" htmlFor="contact-email">
          Email
        </label>
        <input
          id="contact-email"
          className="contact-field__control"
          type="email"
          placeholder="you@company.com"
          value={form.email}
          onChange={handleChange('email')}
          required
        />
      </div>

      <div className="contact-field">
        <label className="contact-field__label" htmlFor="contact-phone">
          Phone
        </label>
        <input
          id="contact-phone"
          className="contact-field__control"
          type="tel"
          placeholder="Your phone number"
          value={form.phone}
          onChange={handleChange('phone')}
          required
        />
      </div>

      <div className="contact-field">
        <label className="contact-field__label" htmlFor="contact-service">
          Service
        </label>
        <CustomSelect
          id="contact-service"
          label="Service"
          value={form.service}
          onChange={handleServiceChange}
          options={SERVICE_OPTIONS}
          placeholder="Select a service"
          required
          invalid={serviceError}
        />
        {serviceError && <p className="contact-field__error">Please select a service.</p>}
      </div>

      <div className="contact-field">
        <label className="contact-field__label" htmlFor="contact-details">
          Project Details (Optional)
        </label>
        <textarea
          id="contact-details"
          className="contact-field__control contact-field__control--textarea"
          placeholder="Tell us about your project"
          value={form.details}
          onChange={handleChange('details')}
        />
      </div>

      {submitError && <p className="contact-field__error">{submitError}</p>}

      <button type="submit" className="contact-form__submit" disabled={submitting}>
        {submitting ? 'Sending…' : 'Book Now'}
        {!submitting && (
          <svg className="contact-form__submit-icon" role="presentation" aria-hidden="true">
            <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
          </svg>
        )}
      </button>
    </form>
  )
}

export default ContactForm
