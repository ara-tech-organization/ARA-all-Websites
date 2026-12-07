import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import PageHero from '../components/ui/PageHero'
import PricingPlans from '../components/ui/PricingPlans'
import CtaBanner from '../components/ui/CtaBanner'

export default function Pricing() {
  return (
    <>
      <Seo
        title="Pricing"
        description="ARA ChatPilot pricing — Starter, Growth, and Business plans for WhatsApp AI replies, campaigns, and contacts, from ₹1,499 a month plus GST."
        path="/pricing"
        breadcrumbLabel="Pricing"
      />
      <PageHero eyebrow="Pricing" title="Plans for Every Stage of Your Business" />
      <section className="pb-28">
        <Container size="7xl">
          <PricingPlans heading="h2" />
        </Container>
      </section>
      <CtaBanner
        title="Ready to Put WhatsApp to Work for Your Business?"
        description="Stop manually replying to the same questions and manually tracking who opened your last promotion. See how ARA ChatPilot turns WhatsApp into a real engagement channel."
        secondaryLabel="Chat With Us"
      />
    </>
  )
}
