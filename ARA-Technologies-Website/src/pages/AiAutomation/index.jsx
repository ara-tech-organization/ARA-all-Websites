import Header from '../../components/Header'
import Footer from '../../components/Footer'
import FloatingContactActions from '../../components/FloatingContactActions'
import CTA from '../../components/CTA'
import Hero from './Hero'
import Advantage from './Advantage'
import Capabilities from './Capabilities'
import TextSplit from './TextSplit'
import Technologies from './Technologies'
import Process from './Process'
import WhyChoose from './WhyChoose'
import UseCases from './UseCases'
import FAQ from './FAQ'

function AiAutomation() {
  return (
    <>
      <Header />
      <Hero />
      <Advantage />
      <Capabilities />
      <TextSplit
        heading="AI-Powered Automation & Intelligent Agents for Business"
        body="Beyond one-off automations, we help businesses implement robotic process automation (RPA) for rule-based, repetitive back-office tasks, alongside intelligent AI agents for business that handle more complex, decision-based workflows autonomously, freeing your team to focus on strategic work."
      />
      <Technologies />
      <Process />
      <WhyChoose />
      <UseCases />
      <FAQ />
      <CTA
        heading="Ready to Automate Your Business?"
        subheading="Let's bring intelligence into your operations, book a free AI consultation with our Thanjavur-based team."
        primaryLabel="Get Started"
        primaryHref="/contact"
        secondaryLabel="Start Today"
        secondaryHref="/contact"
      />
      <Footer />
      <FloatingContactActions />
    </>
  )
}

export default AiAutomation
