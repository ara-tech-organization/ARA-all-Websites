import { Link } from 'react-router-dom'
import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import PageHero from '../components/ui/PageHero'

const SECTIONS = [
  {
    title: 'Acceptance of Terms',
    body: 'By creating an account or using ARA ChatPilot, you agree to these Terms and Conditions on behalf of yourself and the business you represent. If you do not agree, do not use the Platform.',
  },
  {
    title: 'Description of Service',
    body: 'ARA ChatPilot is a WhatsApp Business API platform provided by ARA Technologies that combines an AI chatbot, bulk campaign messaging, contact management, and analytics into one dashboard. Access to WhatsApp itself is governed by Meta, and use of the Platform is also subject to WhatsApp\'s own Business Messaging Policy.',
  },
  {
    title: 'Account Registration and Responsibilities',
    body: 'You are responsible for the accuracy of the account and business information you provide, for keeping your login credentials secure, and for all activity that happens under your account, including messages sent through your connected WhatsApp Business API number.',
  },
  {
    title: 'Acceptable Use',
    body: 'You agree not to use ARA ChatPilot to send unsolicited or non-compliant messages, to misrepresent your business, to violate WhatsApp\'s or Meta\'s policies, or to use the AI assistant or campaign tools for any unlawful purpose. We may suspend accounts that put our WhatsApp Business API access, or that of other customers, at risk.',
  },
  {
    title: 'Subscription, Billing, and Cancellation',
    body: 'Paid plans are billed on the cycle you select at signup. You can manage or cancel your subscription from Billing & Settings inside the Platform. Except where required by law, fees already paid are non-refundable, and cancelling stops future billing without refunding the current period.',
  },
  {
    title: 'Intellectual Property',
    body: 'ARA Technologies owns ARA ChatPilot, including its software, design, and branding. You retain ownership of your business content, Knowledge Base entries, and customer data; you grant us only the rights needed to operate the Platform and provide the service to you.',
  },
  {
    title: 'Data and Privacy',
    body: 'Our collection and use of your data, and the data of the customers who message your connected WhatsApp number, is described in our Privacy Policy, which forms part of these Terms.',
    link: { label: 'Privacy Policy', to: '/privacy-policy' },
  },
  {
    title: 'Service Availability and Modifications',
    body: 'We work to keep ARA ChatPilot available and reliable, but we do not guarantee uninterrupted service, particularly where availability depends on WhatsApp\'s or Meta\'s own infrastructure. We may update, add, or remove features over time as the Platform evolves.',
  },
  {
    title: 'Limitation of Liability',
    body: 'To the extent permitted by law, ARA Technologies is not liable for indirect, incidental, or consequential damages arising from your use of the Platform, including message delivery issues caused by WhatsApp or Meta outside our control.',
  },
  {
    title: 'Termination',
    body: 'You may stop using ARA ChatPilot at any time by cancelling your subscription. We may suspend or terminate accounts that violate these Terms, WhatsApp\'s policies, or applicable law.',
  },
  {
    title: 'Governing Law',
    body: 'These Terms are governed by the laws of India, and any disputes will be handled in the courts having jurisdiction over Thanjavur, Tamil Nadu, unless otherwise required by applicable law.',
  },
  {
    title: 'Changes to These Terms',
    body: 'We may update these Terms as ARA ChatPilot evolves. When we make material changes, we will update the effective date below and, where appropriate, notify account holders directly.',
  },
]

export default function TermsAndConditions() {
  return (
    <>
      <Seo
        title="Terms and Conditions"
        description="The terms that govern your use of ARA ChatPilot, ARA Technologies' WhatsApp Business API platform."
        path="/terms-and-conditions"
      />

      <PageHero title="Terms and Conditions" />

      <section className="pb-24">
        <Container size="3xl">
          <Reveal>
            <p className="text-sm text-ink-soft">Last updated: 7 December 2026.</p>
            <p className="mt-6 text-[0.95rem] leading-relaxed text-ink-soft">
              These Terms and Conditions govern your use of ARA ChatPilot, a product of ARA
              Technologies. Please read them alongside our{' '}
              <Link to="/privacy-policy" className="text-brand-700 underline underline-offset-2">
                Privacy Policy
              </Link>
              .
            </p>
          </Reveal>

          <div className="mt-12 space-y-10">
            {SECTIONS.map((section, index) => (
              <Reveal key={section.title} delay={index * 0.03}>
                <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                  {section.body}
                  {section.link && (
                    <>
                      {' '}
                      <Link
                        to={section.link.to}
                        className="text-brand-700 underline underline-offset-2"
                      >
                        {section.link.label}
                      </Link>
                    </>
                  )}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 rounded-2xl border border-line bg-mist p-7">
            <h2 className="text-xl font-semibold text-ink">Contact Us</h2>
            <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
              Questions about these Terms? Reach ARA Technologies through the{' '}
              <Link to="/contact" className="text-brand-700 underline underline-offset-2">
                contact page
              </Link>
              .
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
