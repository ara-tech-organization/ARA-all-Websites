import { useState } from 'react'
import './FAQ.css'

const FAQS = [
  {
    question: 'What does an AI consulting company in Thanjavur actually do?',
    answer:
      'An AI consulting company in Thanjavur assesses your business processes, identifies automation opportunities, and designs, builds, and implements AI and automation systems tailored to your operations.',
  },
  {
    question: "What's the difference between AI automation and traditional automation (RPA)?",
    answer:
      'Robotic process automation (RPA) handles rule-based, repetitive tasks, while AI automation adds intelligence, allowing systems to learn, predict, and make decisions rather than just follow fixed rules.',
  },
  {
    question: 'Can you build an AI chatbot for my business?',
    answer:
      'Yes, AI chatbot development is one of our core services, covering customer support, lead qualification, and appointment booking, available 24/7.',
  },
  {
    question: 'Do you offer custom AI solutions or only templates?',
    answer:
      'Every solution we build is a custom ai solution, designed around your specific workflows and data rather than a generic, one-size-fits-all template.',
  },
  {
    question: 'How much manual work can automation actually save my business?',
    answer:
      'Most of our clients see a 40–70% reduction in manual effort across automated workflows, depending on the complexity and number of processes automated.',
  },
  {
    question: 'How long does it take to implement AI automation?',
    answer:
      'Our structured six-stage process typically deploys AI systems in weeks rather than months, without disrupting your day-to-day operations.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="ai-faq">
      <div className="ai-faq__inner">
        <div className="ai-faq__row">
          <div className="ai-faq__heading-col">
            <h2 className="ai-faq__heading">Frequently Asked Questions</h2>
          </div>

          <div className="ai-faq__list-col">
            {FAQS.map(({ question, answer }, index) => {
              const isOpen = openIndex === index
              return (
                <div className={`ai-faq-item${isOpen ? ' is-open' : ''}`} key={question}>
                  <button
                    type="button"
                    className="ai-faq-item__question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span className="ai-faq-item__icon">
                      <svg role="presentation" aria-hidden="true">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#${isOpen ? 'minus-icon' : 'plus-icon'}`}></use>
                      </svg>
                    </span>
                  </button>
                  <div className="ai-faq-item__answer-wrap">
                    <div className="ai-faq-item__answer-inner">
                      <p className="ai-faq-item__answer">{answer}</p>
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
