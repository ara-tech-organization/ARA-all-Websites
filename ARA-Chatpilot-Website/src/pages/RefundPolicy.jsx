import LegalPage from '../components/ui/LegalPage'

const SECTIONS = [
  {
    title: 'Subscription Fees',
    body: 'Except where required by law or described below, fees already paid for a monthly or yearly plan are non-refundable. This includes unused time, unused AI replies, and unused campaigns in the current billing period.',
  },
  {
    title: 'When We Will Refund You',
    body: 'We will refund the amount affected if:',
    points: [
      'You were charged more than once for the same invoice.',
      'You were charged an incorrect amount because of a billing or technical error.',
      'Your payment went through but your plan was not activated and we are unable to activate it.',
    ],
  },
  {
    title: 'What We Cannot Refund',
    points: [
      'Message charges billed by Meta for WhatsApp conversations and campaigns.',
      'Accounts suspended or terminated for breaking our Terms and Conditions or WhatsApp\'s policies.',
      'Interruptions or message delivery issues caused by WhatsApp or Meta outside our control.',
    ],
  },
  {
    title: 'How to Request a Refund',
    body: 'Contact us with your business name, registered email address, invoice number or payment reference, and the reason for your request. We will review it and let you know the outcome.',
  },
  {
    title: 'How Refunds Are Paid',
    body: 'Approved refunds for online payments are returned to the original payment method, usually within 5–7 working days of being processed, depending on your bank. Payments made by bank transfer, UPI, cash, or cheque are returned by a method we agree with you. We issue a GST credit note for every refund.',
  },
  {
    title: 'Changes to This Policy',
    body: 'We may update this Refund Policy from time to time. When we make material changes, we will update the date above and, where appropriate, notify account holders directly.',
  },
]

export default function RefundPolicy() {
  return (
    <LegalPage
      title="Refund Policy"
      description="When ARA ChatPilot subscription payments can be refunded, how to request a refund, and how refunds are paid."
      path="/refund-policy"
      intro="This Refund Policy explains when payments for ARA ChatPilot, a product of ARA Technologies, can be refunded and how to ask for a refund."
      sections={SECTIONS}
      related={{ label: 'Cancellation Policy', to: '/cancellation-policy' }}
      whatsappMessage="Hi, I have a question about an ARA ChatPilot refund."
    />
  )
}
