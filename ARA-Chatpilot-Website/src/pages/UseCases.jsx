import { ShoppingCart, Headset, Target, Store, Building2, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/seo/Seo'
import BentoCard from '../components/ui/BentoCard'
import Rings from '../components/ui/Rings'
import Container from '../components/ui/Container'
import BookButton from '../components/ui/BookButton'
import Reveal from '../components/ui/Reveal'
import PageHero from '../components/ui/PageHero'
import FaqSection from '../components/ui/FaqSection'
import CtaBanner from '../components/ui/CtaBanner'
import { faqSchema } from '../lib/schema'

const USE_CASES = [
  {
    icon: ShoppingCart, visual: 'template',
    tone: 'brand',
    title: 'WhatsApp Automation for E-Commerce',
    body: "Online stores lose sales every day to abandoned carts and unanswered product questions. With WhatsApp automation for e-commerce, ARA ChatPilot's AI assistant can answer product and shipping questions instantly, send order confirmations and delivery updates automatically, and follow up on abandoned carts with a friendly nudge rather than losing the sale entirely.",
    practice:
      'A customer asks about sizing at 11 PM, gets an instant AI-generated response pulled from your product Knowledge Base, and completes their purchase without ever waiting for a human reply.',
  },
  {
    icon: Headset, visual: 'inbox',
    tone: 'accent',
    title: 'WhatsApp Tool for Customer Support Teams',
    body: "Support teams juggling high message volume need more than just a shared inbox. As a dedicated WhatsApp tool for customer support teams, ARA ChatPilot's AI customer support WhatsApp assistant deflects repetitive questions like order status or business hours, while a unified inbox keeps every open conversation visible and organized for the team to handle together.",
    practice:
      "Routine questions get resolved by AI automatically, while your team's attention goes to complaints, escalations, and conversations that genuinely need a human response.",
  },
  {
    icon: Target, visual: 'segments',
    tone: 'brand',
    title: 'WhatsApp Software for Lead Generation',
    body: "Every enquiry through WhatsApp is a potential customer, but not every enquiry deserves the same follow-up. Used as WhatsApp software for lead generation, ARA ChatPilot's AI assistant can qualify a new contact by asking a few automated questions, then WhatsApp customer segmentation groups them as Hot, Engaged, or New, so your sales team knows exactly who to follow up with first.",
    practice:
      'A new enquiry comes in, gets tagged as a Hot Contact based on their responses, and your sales team follows up the same day instead of digging through a generic contact list.',
  },
  {
    icon: Store, visual: 'broadcast',
    tone: 'accent',
    title: 'WhatsApp Marketing for Small Business',
    body: 'Running promotions shouldn\'t require a marketing department. With WhatsApp marketing for small business, a local shop or service provider can create a simple campaign using an approved WhatsApp template message, send it to their full contact list or a specific segment, and see delivery and read rates without needing any technical setup.',
    practice:
      'A festival offer goes out to your entire customer list in one campaign, with real-time tracking showing exactly how many people opened it and replied.',
  },
  {
    icon: Building2, visual: 'orbit',
    tone: 'brand',
    title: 'WhatsApp Platform for Businesses With Multiple Teams',
    body: "Larger businesses often need support, sales, and marketing teams working from the same WhatsApp number without stepping on each other. As a complete WhatsApp platform for businesses, ARA ChatPilot's centralized dashboard, contact management, and unified inbox let multiple teams manage conversations and campaigns from one connected system rather than juggling separate tools.",
  },
  {
    icon: Users, visual: 'bars',
    tone: 'accent',
    title: 'WhatsApp CRM for Customer Relationship Management',
    body: 'Beyond individual conversations, businesses need to understand their audience over time. Acting as a practical WhatsApp CRM, ARA ChatPilot tracks full customer profiles, purchase-relevant activity, and engagement history, helping you build longer-term customer relationships instead of one-off message exchanges.',
  },
]

const FAQ_ITEMS = [
  {
    question: 'Can ARA ChatPilot handle both customer support and marketing on the same WhatsApp number?',
    answer:
      "Yes, conversations, campaigns, and contact management all run from the same connected number and dashboard, so support and marketing don't need separate tools.",
  },
  {
    question: 'Is ARA ChatPilot suitable for a small business with a small customer list?',
    answer:
      'Yes, it scales down just as well as it scales up, a small business can use the same AI automation and campaign tools as a larger team, just at a smaller volume.',
  },
  {
    question: 'How does WhatsApp automation help with abandoned carts?',
    answer:
      "The AI assistant can be trained to send automated follow-up messages to customers who show interest but don't complete a purchase, encouraging them to return and check out.",
  },
  {
    question: 'Can I use ARA ChatPilot just for lead qualification without running campaigns?',
    answer:
      "Yes, you can use the AI chatbot and segmentation features on their own, and add campaign messaging later whenever you're ready.",
  },
  {
    question: 'What kind of businesses benefit most from ARA ChatPilot?',
    answer:
      'E-commerce stores, service businesses, support-heavy teams, and any business that gets a meaningful volume of WhatsApp enquiries and wants faster, more organized responses.',
  },
]

export default function UseCases() {
  return (
    <>
      <Seo
        title="Use Cases"
        description="How businesses use ARA ChatPilot to grow on WhatsApp — e-commerce, customer support, lead generation, and small business marketing."
        path="/use-cases"
        breadcrumbLabel="Use Cases"
        schemas={[faqSchema(FAQ_ITEMS)]}
      />

      <PageHero
        eyebrow="Use Cases"
        title="How Businesses Use ARA ChatPilot to Grow on WhatsApp"
        description={
          <>
            See the{' '}
            <Link to="/" className="text-brand-700 underline underline-offset-2">
              WhatsApp Business API platform
            </Link>{' '}
            in action, or check{' '}
            <Link to="/how-it-works" className="text-brand-700 underline underline-offset-2">
              How It Works
            </Link>{' '}
            for the step-by-step setup.
          </>
        }
      />

      <section className="pb-24">
        <Container size="7xl">
          <div className="space-y-4">
            {USE_CASES.map((useCase, i) => (
              <BentoCard
                key={useCase.title}
                as="h2"
                {...useCase}
                horizontal
                tone={['sky', 'gold', 'blush', 'sand', 'fog', 'mint'][i]}
                className={i % 2 ? 'lg:flex-row-reverse' : ''}
              >
                {useCase.practice && (
                  <div className="mt-6 rounded-2xl bg-white/70 px-5 py-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-800">In practice</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/75">{useCase.practice}</p>
                  </div>
                )}
              </BentoCard>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-night py-28">
        <Rings face={false} className="absolute -left-40 top-1/2 w-[1500px] max-w-none -translate-y-1/2 opacity-40" />
        <Container className="relative text-center">
          <Reveal>
            <h2 className="display mx-auto max-w-2xl text-white">
              Not Sure Which Use Case Fits Your Business?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/80">
              Most businesses end up using a combination of these, automated support, targeted
              campaigns, and lead qualification, working together on the same WhatsApp number. The
              best way to see which combination fits your business is a short walkthrough with our
              team.
            </p>
            <BookButton variant="brand" className="mt-7">
              Book a Free Demo
            </BookButton>
          </Reveal>
        </Container>
      </section>

      <FaqSection items={FAQ_ITEMS} />

      <CtaBanner
        title="See Your Use Case in Action"
        description="Whatever your business looks like, we'll show you exactly how ARA ChatPilot fits your WhatsApp workflow."
        secondaryLabel="Chat With Us"
      />
    </>
  )
}
