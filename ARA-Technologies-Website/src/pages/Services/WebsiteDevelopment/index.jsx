import Header from '../../../components/Header'
import Footer from '../../../components/Footer'
import FloatingContactActions from '../../../components/FloatingContactActions'
import CTA from '../../../components/CTA'
import Hero from './Hero'
import Advantage from './Advantage'
import Capabilities from './Capabilities'
import SplitBand from './SplitBand'
import Technologies from './Technologies'
import Process from './Process'
import WhyChoose from './WhyChoose'
import Industries from './Industries'
import FAQ from './FAQ'

function WebsiteDevelopment() {
  return (
    <>
      <Header />
      <Hero />
      <Advantage />
      <Capabilities />
      <SplitBand
        heading="WordPress, Shopify & Custom Platforms"
        body="Whether you need wordpress/shopify website development in Thanjavur for quick, manageable control or a fully custom-built platform for unique business logic, our team builds on the right foundation for your goals, never a one-size-fits-all template."
      />
      <SplitBand
        heading="Responsive, Mobile-First Web Design"
        body="Every project includes responsive web design services in Thanjavur as standard, not an add-on, ensuring your website looks and performs flawlessly on phones, tablets, and desktops alike."
      />
      <Technologies />
      <Process />
      <SplitBand
        heading="Already Have a Website? Let's Make It Better"
        body="As a trusted website redesign company in Thanjavur, we help businesses replace outdated, slow, or underperforming websites with fast, modern platforms that better reflect their brand and convert more visitors."
      />
      <WhyChoose />
      <Industries />
      <FAQ />
      <CTA
        heading="Ready to Build Your Website?"
        subheading="Let's create a website that grows your business, one that performs, converts, and scales."
        primaryLabel="Let's Build"
        secondaryLabel="Start Building"
      />
      <Footer />
      <FloatingContactActions />
    </>
  )
}

export default WebsiteDevelopment
