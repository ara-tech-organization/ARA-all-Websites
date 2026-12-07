import { useState } from 'react'
import './FAQ.css'

const FAQS = [
  {
    question: 'What does a software development company in Thanjavur actually do?',
    answer:
      "A software development company designs, builds, tests, and maintains custom applications and systems tailored to a business's specific operational needs, rather than generic off-the-shelf software.",
  },
  {
    question: 'How much does custom software development cost in Thanjavur?',
    answer:
      'Costs vary based on project scope, complexity, and features, our free consultation includes a tailored estimate specific to your requirements.',
  },
  {
    question: 'Do you offer AI software development services?',
    answer:
      'Yes, AI software development in Thanjavur is one of our core specialties, including chatbots, predictive analytics, and intelligent automation built directly into your software.',
  },
  {
    question: 'Can you build ERP or CRM software for my business?',
    answer: 'Yes, ERP/CRM software development in Thanjavur is one of our primary enterprise software development capabilities.',
  },
  {
    question: 'Do you provide offshore or outsourced software development?',
    answer:
      'Yes, we support offshore/outsourced software development in Thanjavur for clients across India and internationally, with the same dedicated process and support as our local projects.',
  },
  {
    question: 'How long does a typical software development project take?',
    answer:
      'Project timelines depend on scope and complexity, but our structured six-stage process and AI-powered development enable faster delivery than conventional methods.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="sd-faq">
      <div className="sd-faq__inner">
        <div className="sd-faq__row">
          <div className="sd-faq__heading-col">
            <h2 className="sd-faq__heading">Frequently Asked Questions</h2>
          </div>

          <div className="sd-faq__list-col">
            {FAQS.map(({ question, answer }, index) => {
              const isOpen = openIndex === index
              return (
                <div className={`sd-faq-item${isOpen ? ' is-open' : ''}`} key={question}>
                  <button
                    type="button"
                    className="sd-faq-item__question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span className="sd-faq-item__icon">
                      <svg role="presentation" aria-hidden="true">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#${isOpen ? 'minus-icon' : 'plus-icon'}`}></use>
                      </svg>
                    </span>
                  </button>
                  <div className="sd-faq-item__answer-wrap">
                    <div className="sd-faq-item__answer-inner">
                      <p className="sd-faq-item__answer">{answer}</p>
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
