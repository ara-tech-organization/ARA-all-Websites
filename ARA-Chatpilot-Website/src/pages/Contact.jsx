import { useState } from 'react'
import { CalendarCheck, MessageCircle, Send, MapPin, Mail, Phone, Clock, CircleCheck } from 'lucide-react'
import Seo from '../components/seo/Seo'
import Rings from '../components/ui/Rings'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Eyebrow from '../components/ui/Eyebrow'
import Reveal from '../components/ui/Reveal'
import PageHero from '../components/ui/PageHero'
import IconTile from '../components/ui/IconTile'
import FaqSection from '../components/ui/FaqSection'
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

// public/contact.php is hosted separately because GitHub Pages cannot run PHP.
const CONTACT_URL = import.meta.env.VITE_CONTACT_URL || 'https://discovertechnologies.co/api/contact.php'

export default function Contact() {
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (sending) return
    setSending(true)
    setError('')
    try {
      const response = await fetch(CONTACT_URL, { method: 'POST', body: new FormData(event.currentTarget) })
      const result = await response.json().catch(() => null)
      if (response.ok && result?.ok) setSubmitted(true)
      else setError(result?.error || 'Your message could not be sent. Please try again.')
    } catch {
      setError('Your message could not be sent. Please check your connection and try again.')
    } finally {
      setSending(false)
    }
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
        <Container size="7xl">
          <div className="grid gap-4 md:grid-cols-3">
            {CHANNELS.map((channel, index) => (
              <Reveal key={channel.title} delay={index * 0.08}>
                <div className={`h-full rounded-3xl bg-gradient-to-br p-8 ${['from-sky to-[#e6edf9]', 'from-[#ffe9ad] to-gold', 'from-[#fff7e6] to-sand'][index]}`}>
                  <IconTile icon={channel.icon} tone={channel.tone} />
                  <h2 className="mt-8 text-2xl font-medium tracking-[-0.03em] text-ink">{channel.title}</h2>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink/75">{channel.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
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
                  <h2 className="text-3xl font-medium tracking-[-0.035em] text-ink">Send Us a Message</h2>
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
                          className="mt-2 w-full rounded-xl border border-transparent bg-fog px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand-400"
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
                      className="mt-2 w-full rounded-xl border border-transparent bg-fog px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-brand-400"
                    />
                  </div>
                  {/* Spam trap: hidden from people, filled in by bots */}
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  {error && (
                    <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                      {error} You can also email{' '}
                      <a href={`mailto:${SITE.email}`} className="underline underline-offset-2">{SITE.email}</a>.
                    </p>
                  )}
                  <Button as="button" type="submit" variant="brand" size="lg" className="w-full sm:w-auto" disabled={sending}>
                    {sending ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </Reveal>

            <Reveal delay={0.1} className="relative overflow-hidden rounded-3xl bg-night p-8 text-white sm:p-10">
              <Rings className="absolute -bottom-32 -right-32 w-[640px] opacity-60" />
              <Eyebrow tone="dark">Direct Line</Eyebrow>
              <h2 className="mt-5 text-3xl font-medium tracking-[-0.035em]">Reach ARA Technologies Directly</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                ARA ChatPilot is built and supported by ARA Technologies, based in Thanjavur and
                available for calls, email, or in-person conversations for businesses across Tamil
                Nadu.
              </p>
              <ul className="relative mt-7 space-y-4 text-sm text-white/75">
                <li className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
                  Phone available on request
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
                  <a href={`mailto:${SITE.email}`} className="hover:text-white">
                    {SITE.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="size-4 shrink-0 text-gold" aria-hidden="true" />
                  {SITE.location}
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="size-4 shrink-0 text-gold" aria-hidden="true" />
                  Business hours available on request
                </li>
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <FaqSection items={FAQ_ITEMS} />

      <section className="py-20">
        <Container className="text-center">
          <Reveal>
            <h2 className="display text-ink">Prefer to See It First?</h2>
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
