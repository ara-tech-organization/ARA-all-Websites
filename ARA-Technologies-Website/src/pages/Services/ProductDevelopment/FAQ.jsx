import { useState } from 'react'
import './FAQ.css'

const FAQS = [
  {
    question: 'What does a product development company do?',
    answer:
      'A product development company takes your idea through validation, design, engineering, and launch, turning a concept into a functional, market-ready digital product rather than simply writing code to a spec.',
  },
  {
    question: 'How Fast Can Your MVP Go From Concept to Launch?',
    answer:
      'With our MVP development in Thanjavur process, most Minimum Viable Products are built and launched in a matter of weeks, giving you real user feedback before committing to full-scale development.',
  },
  {
    question: 'Do you offer SaaS product development in Thanjavur?',
    answer:
      'Yes. We design and build cloud-based SaaS platforms with subscription billing, multi-tenant architecture, and scalable infrastructure suited to global users.',
  },
  {
    question: 'Can you integrate AI into an existing or new product?',
    answer:
      'Yes. As specialists in AI product development in Thanjavur, we build intelligent features — recommendations, predictive analytics, AI assistants, and automation — directly into your product architecture.',
  },
  {
    question: 'Is your process suitable for non-technical founders?',
    answer:
      "Absolutely. We guide you through every stage — idea validation, strategy, design, and development — so you don't need a technical background to bring your product to life.",
  },
  {
    question: 'What industries do you build products for?',
    answer:
      "We work with startups, SaaS founders, enterprises, and entrepreneurs across sectors, delivering digital product development services in Thanjavur tailored to each business's goals.",
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="pd-faq">
      <div className="pd-faq__inner">
        <div className="pd-faq__row">
          <div className="pd-faq__heading-col">
            <h2 className="pd-faq__heading">Frequently Asked Questions</h2>
          </div>

          <div className="pd-faq__list-col">
            {FAQS.map(({ question, answer }, index) => {
              const isOpen = openIndex === index
              return (
                <div className={`pd-faq-item${isOpen ? ' is-open' : ''}`} key={question}>
                  <button
                    type="button"
                    className="pd-faq-item__question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span className="pd-faq-item__icon">
                      <svg role="presentation" aria-hidden="true">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#chevron-down-icon`}></use>
                      </svg>
                    </span>
                  </button>
                  <div className="pd-faq-item__answer-wrap">
                    <div className="pd-faq-item__answer-inner">
                      <p className="pd-faq-item__answer">{answer}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
