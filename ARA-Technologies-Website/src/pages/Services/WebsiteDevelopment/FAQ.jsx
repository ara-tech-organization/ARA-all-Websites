import { useState } from 'react'
import './FAQ.css'

const FAQS = [
  {
    question: 'What makes ARA Discover Technologies the best website development in Thanjavur for businesses?',
    answer:
      'We combine AI-assisted design, SEO-first structure, and transparent pricing to deliver professional websites that are affordable for small and growing businesses without compromising quality.',
  },
  {
    question: 'Do you offer ecommerce website development in Thanjavur?',
    answer:
      'Yes, our ecommerce website development in Thanjavur includes secure payment integration, inventory management, and AI-powered product recommendations.',
  },
  {
    question: 'Can you build my website on WordPress or Shopify?',
    answer:
      'Yes, wordpress/shopify website development in Thanjavur is available, or we can build a fully custom platform depending on your business needs.',
  },
  {
    question: 'My website is outdated, can you redesign it?',
    answer:
      'Absolutely, as a website redesign company in Thanjavur, we specialize in modernizing slow or outdated sites into fast, conversion-focused platforms.',
  },
  {
    question: 'Will my website be mobile-friendly?',
    answer:
      'Yes, every project includes responsive web design services in Thanjavur by default, ensuring flawless performance across all devices.',
  },
  {
    question: 'How long does website development take?',
    answer:
      'Timelines depend on scope and complexity, but our six-stage process and AI-assisted development ensure faster delivery than traditional website agencies.',
  },
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="wd-faq">
      <div className="wd-faq__inner">
        <div className="wd-faq__split">
          <h2 className="wd-faq__heading">Frequently Asked Questions (FAQs)</h2>

          <div className="wd-faq__accordion">
            {FAQS.map(({ question, answer }, index) => {
              const isOpen = openIndex === index
              return (
                <button
                  type="button"
                  className={`wd-faq-item${isOpen ? ' is-open' : ''}`}
                  key={question}
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="wd-faq-item__row">
                    <span className="wd-faq-item__question">{question}</span>
                    <span className="wd-faq-item__toggle">
                      <svg role="presentation" aria-hidden="true">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#${isOpen ? 'minus-icon' : 'plus-icon'}`}></use>
                      </svg>
                    </span>
                  </span>
                  <span className="wd-faq-item__answer-wrap">
                    <span className="wd-faq-item__answer-inner">
                      <span className="wd-faq-item__answer">{answer}</span>
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
