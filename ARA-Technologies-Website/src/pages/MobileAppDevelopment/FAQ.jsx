import { useState } from 'react'
import './FAQ.css'

const FAQS = [
  {
    question: 'What does a mobile app development company actually do?',
    answer:
      'A mobile app development company designs, builds, tests, and launches custom mobile applications, handling everything from UI/UX design to app store submission and ongoing support.',
  },
  {
    question: 'Should I choose native or cross-platform app development?',
    answer:
      'Cross-platform app development using Flutter or React Native is often more cost-effective and faster to launch, while native android app development or ios app development can offer marginal performance advantages for highly specialized apps.',
  },
  {
    question: 'How much does mobile app development cost?',
    answer:
      'Cost depends on features, platform choice, and complexity, our free consultation includes a tailored estimate based on your specific app idea.',
  },
  {
    question: 'Do you offer app development for startups on a limited budget?',
    answer:
      'Yes, our app development for startups is designed around building a lean MVP first, so you can validate your idea before investing in full-scale development.',
  },
  {
    question: 'Can you build enterprise-grade mobile apps that integrate with our existing systems?',
    answer:
      'Yes, enterprise mobile app development is one of our core capabilities, including CRM integrations, custom dashboards, and secure internal tools.',
  },
  {
    question: 'How long does it take to build and launch a mobile app?',
    answer:
      'Timelines vary by scope, but our six-stage process and AI-assisted development typically ship apps significantly faster than traditional development timelines.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="mobile-faq">
      <div className="mobile-faq__inner">
        <div className="mobile-faq__row">
          <div className="mobile-faq__heading-col">
            <h2 className="mobile-faq__heading">Frequently Asked Questions</h2>
          </div>

          <div className="mobile-faq__list-col">
            {FAQS.map(({ question, answer }, index) => {
              const isOpen = openIndex === index
              return (
                <div className={`mobile-faq-item${isOpen ? ' is-open' : ''}`} key={question}>
                  <button
                    type="button"
                    className="mobile-faq-item__question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span className="mobile-faq-item__icon">
                      <svg role="presentation" aria-hidden="true">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#chevron-down-icon`}></use>
                      </svg>
                    </span>
                  </button>
                  <div className="mobile-faq-item__answer-wrap">
                    <div className="mobile-faq-item__answer-inner">
                      <p className="mobile-faq-item__answer">{answer}</p>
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
