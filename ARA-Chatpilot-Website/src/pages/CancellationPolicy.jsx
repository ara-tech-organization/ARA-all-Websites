import LegalPage from '../components/ui/LegalPage'

const SECTIONS = [
  {
    title: 'Cancelling Your Subscription',
    body: 'You can cancel your ARA ChatPilot subscription at any time. There is no cancellation fee.',
  },
  {
    title: 'How to Cancel',
    body: 'Contact us by email or WhatsApp with your business name and registered email address. Please do this before your next billing date. We may ask you to confirm the request so that nobody else can cancel your account.',
  },
  {
    title: 'What Happens After You Cancel',
    points: [
      'You keep access to your plan until the end of the period you have already paid for.',
      'You will not be billed for later periods.',
      'When the paid period ends, access to the Platform stops, including AI replies and campaigns.',
    ],
  },
  {
    title: 'Fees Already Paid',
    body: 'Cancelling stops future billing but does not refund the current monthly or yearly period, except as described in our Refund Policy.',
  },
  {
    title: 'Your Data',
    body: 'We recommend asking for an export of any data you need before your access ends. After you close your account, we keep data only as described in our Privacy Policy.',
  },
  {
    title: 'Cancellation by Us',
    body: 'We may suspend or terminate accounts with unpaid invoices, or that violate our Terms and Conditions, WhatsApp\'s policies, or applicable law.',
  },
  {
    title: 'Changes to This Policy',
    body: 'We may update this Cancellation Policy from time to time. When we make material changes, we will update the date above and, where appropriate, notify account holders directly.',
  },
]

export default function CancellationPolicy() {
  return (
    <LegalPage
      title="Cancellation Policy"
      description="How to cancel your ARA ChatPilot subscription and what happens to your access, billing, and data afterwards."
      path="/cancellation-policy"
      intro="This Cancellation Policy explains how to cancel your subscription to ARA ChatPilot, a product of ARA Technologies, and what happens afterwards."
      sections={SECTIONS}
      related={{ label: 'Refund Policy', to: '/refund-policy' }}
      whatsappMessage="Hi, I have a question about cancelling my ARA ChatPilot subscription."
    />
  )
}
