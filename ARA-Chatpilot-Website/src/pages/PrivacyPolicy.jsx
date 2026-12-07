import { Link } from 'react-router-dom'
import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import PageHero from '../components/ui/PageHero'

const COLLECTION_SECTIONS = [
  {
    title: 'Business Account Information',
    body: 'When you create an account, we collect information such as your name, business name, email address, phone number, and billing details.',
  },
  {
    title: 'WhatsApp Business Number and Messaging Data',
    body: 'To provide our services, we access and process data connected to the WhatsApp Business API number you connect to the Platform, including message content sent and received, delivery and read status, template messages, and campaign performance data.',
  },
  {
    title: 'Customer Contact Data',
    body: 'Information about the customers who message your connected WhatsApp number is stored within the Platform, including phone numbers, names (where provided), conversation history, and engagement status (such as New, Engaged, Hot, or Lost).',
  },
  {
    title: 'Knowledge Base Content',
    body: 'Business information, FAQs, and other details you provide to train your AI assistant are stored and used solely to generate responses on your behalf.',
  },
  {
    title: 'Usage Data',
    body: 'We automatically collect information about how you interact with the Platform, including login activity, feature usage, device type, browser type, and IP address, primarily for security and product improvement purposes.',
  },
  {
    title: 'Communication Data',
    body: 'If you contact us through the contact form, WhatsApp, email, or phone, we collect the information you provide in that communication, including your name, contact details, and the content of your message, so we can respond to your enquiry and keep a record of our support history with you.',
  },
]

const POLICY_SECTIONS = [
  {
    title: 'How We Use Your Information',
    body: 'We use the information described above to operate and improve ARA ChatPilot: to provide the AI chatbot, campaign, contact management, and analytics features you rely on; to connect and maintain your WhatsApp Business API integration; to respond to support requests; to send you service-related communications; to monitor for misuse, fraud, or violations of WhatsApp\'s own policies; and to understand how the Platform is used so we can improve it over time.',
  },
  {
    title: 'How We Share Information',
    body: "We do not sell your data. We share information only where necessary to run the service: with Meta/WhatsApp as required to operate the WhatsApp Business API connection; with infrastructure and hosting providers who process data on our behalf under confidentiality obligations; and where required to comply with a legal obligation, court order, or valid governmental request. Any third party that processes data on our behalf is contractually required to protect it and use it only for the purpose we specify.",
  },
  {
    title: 'Data Storage and Security',
    body: 'Business, customer, and messaging data is stored on secured infrastructure with access controls limiting who inside ARA Technologies can view it. We use industry-standard safeguards, including encryption in transit, to protect data against unauthorized access, alteration, or loss, and we continually review our practices as the Platform grows.',
  },
  {
    title: 'Data Retention',
    body: 'We retain account, messaging, and contact data for as long as your account is active and as needed to provide the service. If you close your account, we retain data only as long as necessary to meet legal, accounting, or reporting obligations, after which it is deleted or anonymized.',
  },
  {
    title: 'Your Rights and Choices',
    body: 'You can access, correct, export, or request deletion of your business account information and the customer data stored on your behalf by contacting our support team. Where applicable law grants additional rights, such as objecting to certain processing or restricting how your data is used, we will honor those requests in accordance with the law that applies to you.',
  },
  {
    title: 'Cookies and Tracking',
    body: 'Our website and dashboard use essential cookies to keep you signed in and remember your preferences, along with limited analytics cookies to help us understand how the Platform is used. You can control cookies through your browser settings, though disabling essential cookies may affect how the Platform functions.',
  },
  {
    title: "Children's Privacy",
    body: 'ARA ChatPilot is a business tool intended for use by adults acting on behalf of a business. It is not directed at children, and we do not knowingly collect personal information from anyone under the age of 18.',
  },
  {
    title: 'Changes to This Policy',
    body: 'We may update this Privacy Policy from time to time as our services or legal obligations change. When we make material changes, we will update the effective date below and, where appropriate, notify account holders directly.',
  },
]

export default function PrivacyPolicy() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="How ARA ChatPilot collects, uses, and protects business, customer, and WhatsApp messaging data."
        path="/privacy-policy"
      />

      <PageHero title="Privacy Policy" />

      <section className="pb-24">
        <Container size="3xl">
          <Reveal>
            <p className="text-sm text-ink-soft">Last updated: 7 December 2026.</p>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-ink-soft">
              This Privacy Policy explains what information ARA ChatPilot, a product of ARA
              Technologies, collects when you use our Platform, how we use it, and the choices you
              have.
            </p>
          </Reveal>

          <div className="mt-12">
            <Reveal>
              <h2 className="text-2xl font-semibold text-ink">Information We Collect</h2>
            </Reveal>
            <div className="mt-6 space-y-8">
              {COLLECTION_SECTIONS.map((section, index) => (
                <Reveal key={section.title} delay={index * 0.04}>
                  <h3 className="font-semibold text-ink">{section.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{section.body}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14 space-y-10">
            {POLICY_SECTIONS.map((section, index) => (
              <Reveal key={section.title} delay={index * 0.03}>
                <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">{section.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 rounded-2xl border border-line bg-mist p-7">
            <h2 className="text-xl font-semibold text-ink">Contact Us</h2>
            <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
              If you have questions about this Privacy Policy or how your data is handled, contact ARA
              Technologies through the{' '}
              <Link to="/contact" className="text-brand-700 underline underline-offset-2">
                contact page
              </Link>{' '}
              or by emailing our support team. This Privacy Policy should be read alongside our{' '}
              <Link to="/terms-and-conditions" className="text-brand-700 underline underline-offset-2">
                Terms and Conditions
              </Link>
              .
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
