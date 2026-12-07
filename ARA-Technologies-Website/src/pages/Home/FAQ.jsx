import { useState } from 'react'
import './FAQ.css'

const FAQS = [
  {
    question: 'How quickly can ARA Discover Technologies start on my project?',
    answer:
      'We typically respond within 24 hours and can begin discovery on most projects within a few business days, depending on scope.',
  },
  {
    question: 'Do you work with startups, or only enterprises?',
    answer:
      'Both. We work with early-stage startups needing an MVP as well as established enterprises looking to modernize their systems, our process scales to fit your stage.',
  },
  {
    question: 'What makes ARA different from other IT companies in Thanjavur?',
    answer:
      'We use AI internally across our own development pipeline, not just for clients which means faster delivery, fewer errors, and lower costs without sacrificing quality.',
  },
  {
    question: 'Can you work within our existing tech stack?',
    answer:
      'Yes, our engineers are experienced across multiple frameworks and can integrate with your current systems rather than forcing a rebuild from scratch.',
  },
  {
    question: 'What does a typical project engagement look like?',
    answer:
      'Most engagements follow our five-stage process: Discover, Design, Develop, Deploy, and Scale, with clear check-ins at every stage.',
  },
  {
    question:
      'Is ARA Discover Technologies a good choice as a software development company in Thanjavur for small businesses?',
    answer:
      'Absolutely, we offer scaled AI automation solutions, from simple chatbots to full workflow automation, sized appropriately for small and growing businesses.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="faq" id="faq">
      <div className="faq__inner">
        <div className="faq__row">
          <div className="faq__heading-col">
            <h2 className="faq__heading">Frequently Asked Questions</h2>
          </div>

          <div className="faq__list-col">
            {FAQS.map(({ question, answer }, index) => {
              const isOpen = openIndex === index
              return (
                <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={question}>
                  <button
                    type="button"
                    className="faq-item__question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span className="faq-item__icon">
                      <svg role="presentation" aria-hidden="true">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#chevron-down-icon`}></use>
                      </svg>
                    </span>
                  </button>
                  <div className="faq-item__answer-wrap">
                    <div className="faq-item__answer-inner">
                      <p className="faq-item__answer">{answer}</p>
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
