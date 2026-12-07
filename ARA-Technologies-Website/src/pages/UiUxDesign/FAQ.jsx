import { useState } from 'react'
import './FAQ.css'

const FAQS = [
  {
    question: 'What does a UI UX design company in Thanjavur actually do?',
    answer:
      'A UI UX design company researches user behavior and business goals, then designs interfaces and user journeys that are both visually appealing and optimized for conversions.',
  },
  {
    question: "What's the difference between UI design and UX design?",
    answer:
      'UI design focuses on the visual interface, colors, layouts, and components, while UX design focuses on the overall user journey, flow, and how intuitive the experience feels.',
  },
  {
    question: 'Do you design for both mobile apps and websites?',
    answer:
      'Yes, we offer both mobile app UI design in Thanjavur and website UI/UX design in Thanjavur, tailored to how users interact with each platform.',
  },
  {
    question: 'Can you redesign our existing app or website?',
    answer:
      'Yes, our website and app redesign service includes a full UX audit followed by modern UI upgrades focused on improving usability and conversions.',
  },
  {
    question: 'How is AI used in your design process?',
    answer:
      'We use AI-driven insights and tools like Galileo AI and Wizard to analyze user behavior and accelerate design delivery without compromising quality.',
  },
  {
    question: 'How long does a typical design project take?',
    answer:
      'Timelines vary by project scope, but our six-stage process and AI-assisted design tools typically deliver faster than traditional design agencies.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="uiux-faq">
      <div className="uiux-faq__inner">
        <div className="uiux-faq__row">
          <div className="uiux-faq__heading-col">
            <h2 className="uiux-faq__heading">Frequently Asked Questions</h2>
          </div>

          <div className="uiux-faq__list-col">
            {FAQS.map(({ question, answer }, index) => {
              const isOpen = openIndex === index
              return (
                <div className={`uiux-faq-item${isOpen ? ' is-open' : ''}`} key={question}>
                  <button
                    type="button"
                    className="uiux-faq-item__question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span>{question}</span>
                    <span className="uiux-faq-item__icon">
                      <svg role="presentation" aria-hidden="true">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#${isOpen ? 'minus-icon' : 'plus-icon'}`}></use>
                      </svg>
                    </span>
                  </button>
                  <div className="uiux-faq-item__answer-wrap">
                    <div className="uiux-faq-item__answer-inner">
                      <p className="uiux-faq-item__answer">{answer}</p>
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
