import { useState } from 'react'
import { CalendarCheck, MessageCircle, Send, MapPin, Mail, Phone, Clock, CircleCheck } from 'lucide-react'
import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Eyebrow from '../components/ui/Eyebrow'
import Reveal from '../components/ui/Reveal'
import PageHero from '../components/ui/PageHero'
import IconTile from '../components/ui/IconTile'
import Faq from '../components/ui/Faq'
import { SITE } from '../lib/site'
import { faqSchema } from '../lib/schema'

const CHANNELS = [
  {
    icon: CalendarCheck,
    tone: 'brand',
    title: 'Book a Demo',
    body: 'See ARA ChatPilot working with a real WhatsApp number, AI-powered replies, campaign creation, contact segmentation, and analytics, walked through based on how your business actually operates.',
  },
  {
    icon: MessageCircle,
    tone: 'accent',
    title: 'Chat With Us',
    body: "Have a quick question? Message us directly on WhatsApp for a fast reply, no forms required. It's also a good way to experience the kind of conversation your own customers could be having with your AI assistant.",
  },
  {
    icon: Send,
    tone: 'brand',
    title: 'Send Us a Message',
    body: 'Fill out the form below and our team will get back to you, usually within 24 hours.',
  },
]

const FAQ_ITEMS = [
  {
    question: 'How quickly will I hear back after submitting the form?',
    answer: 'Our team typically responds within 24 hours on business days.',
  },
  {
    question: 'Can I see a demo before setting up WhatsApp Business API?',
    answer:
      'Yes, we can walk you through the platform using a demo environment before you commit to connecting your own WhatsApp number.',
  },
  {
    question: 'I already use WhatsApp Business API elsewhere. Can I switch to ARA ChatPilot?',
    answer: 'Yes, our team can guide you through migrating your number and existing templates during onboarding.',
  },
  {
    question: 'Do you offer support for existing ARA ChatPilot users?',
    answer: 'Yes, existing users can reach out through the same contact form or WhatsApp for account, billing, or feature support.',
  },
]

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'phone', label: 'Phone Number', type: 'tel', required: true },
  { name: 'business', label: 'Business Name', type: 'text', required: true },
  { name: 'volume', label: 'Monthly WhatsApp Message Volume (approx.)', type: 'text', required: false },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <Seo
        title="Contact Us"
        description="Book a free demo of ARA ChatPilot or send us a message — talk to ARA Technologies about automating your WhatsApp."
        path="/contact"
        breadcrumbLabel="Contact"
        schemas={[faqSchema(FAQ_ITEMS)]}
      />

      <PageHero eyebrow="Contact" title="Let's Talk About Automating Your WhatsApp" />

      <section className="pb-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-3">
            {CHANNELS.map((channel, index) => (
              <Reveal key={channel.title} delay={index * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-white p-7">
                  <IconTile icon={channel.icon} tone={channel.tone} />
                  <h2 className="mt-5 font-semibold text-ink">{channel.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{channel.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <Reveal className="rounded-3xl border border-line bg-white p-8 sm:p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <IconTile icon={CircleCheck} tone="brand" size="lg" />
                  <h2 className="mt-5 text-xl font-semibold text-ink">Message sent</h2>
                  <p className="mt-2 max-w-sm text-sm text-ink-soft">
                    Thanks for reaching out — our team typically responds within 24 hours on business
                    days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-xl font-semibold text-ink">Send Us a Message</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    {FIELDS.map((field) => (
                      <div key={field.name} className={field.name === 'volume' ? 'sm:col-span-2' : ''}>
                        <label htmlFor={field.name} className="text-sm font-medium text-ink">
                          {field.label}
                          {field.required && <span className="text-brand-600"> *</span>}
                        </label>
                        <input
                          id={field.name}
                          name={field.name}
                          type={field.type}
                          required={field.required}
                          className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand-400"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label htmlFor="message" className="text-sm font-medium text-ink">
                      Message <span className="text-brand-600">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none transition-colors focus:border-brand-400"
                    />
                  </div>
                  <Button as="button" type="submit" variant="brand" size="lg" className="w-full sm:w-auto">
                    Send Message
                  </Button>
                </form>
              )}
            </Reveal>

            <Reveal delay={0.1} className="rounded-3xl bg-ink p-8 text-white sm:p-10">
              <Eyebrow tone="accent">Direct Line</Eyebrow>
              <h2 className="mt-5 text-xl font-semibold">Reach ARA Technologies Directly</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                ARA ChatPilot is built and supported by ARA Technologies, based in Thanjavur and
                available for calls, email, or in-person conversations for businesses across Tamil
                Nadu.
              </p>
              <ul className="mt-7 space-y-4 text-sm text-white/75">
                <li className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-white/50" aria-hidden="true" />
                  Phone available on request
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="size-4 shrink-0 text-white/50" aria-hidden="true" />
                  <a href={`mailto:${SITE.email}`} className="hover:text-white">
                    {SITE.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="size-4 shrink-0 text-white/50" aria-hidden="true" />
                  {SITE.location}
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="size-4 shrink-0 text-white/50" aria-hidden="true" />
                  Business hours available on request
                </li>
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-24">
        <Container size="3xl">
          <div className="text-center">
            <Reveal>
              <Eyebrow>FAQ</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </Reveal>
          </div>
          <div className="mt-12">
            <Faq items={FAQ_ITEMS} />
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container className="text-center">
          <Reveal>
            <h2 className="text-2xl font-semibold text-ink sm:text-3xl">Prefer to See It First?</h2>
            <p className="mx-auto mt-3 max-w-md text-ink-soft">
              Head back to explore what ARA ChatPilot can do before reaching out.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Button to="/features" variant="outline">
                Explore Features
              </Button>
              <Button to="/how-it-works" variant="outline">
                See How It Works
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
