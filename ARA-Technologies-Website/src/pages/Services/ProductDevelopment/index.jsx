import Header from '../../../components/Header'
import Footer from '../../../components/Footer'
import FloatingContactActions from '../../../components/FloatingContactActions'
import CTA from '../../../components/CTA'
import Hero from './Hero'
import Usp from './Usp'
import Capabilities from './Capabilities'
import Technologies from './Technologies'
import Process from './Process'
import WhyChoose from './WhyChoose'
import FAQ from './FAQ'

function ProductDevelopment() {
  return (
    <>
      <Header />
      <Hero />
      <Usp />
      <Capabilities />
      <Technologies />
      <Process />
      <WhyChoose />
      <FAQ />
      <CTA
        heading="Ready to Build Your Product?"
        subheading="Let's turn your idea into a successful digital product — scalable, AI-integrated, and built to grow."
        primaryLabel="Start Today"
        primaryHref="/contact"
        secondaryLabel="Book Now"
        secondaryHref="/contact"
      />
      <Footer />
      <FloatingContactActions />
    </>
  )
}

export default ProductDevelopment
