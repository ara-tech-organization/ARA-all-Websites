import Header from '../../components/Header'
import Footer from '../../components/Footer'
import CTA from '../../components/CTA'
import FloatingContactActions from '../../components/FloatingContactActions'
import Hero from './Hero'
import About from './About'
import Services from './Services'
import WhyUs from './WhyUs'
import Industries from './Industries'
import TechStack from './TechStack'
import Process from './Process'
import FAQ from './FAQ'

function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services />
      <WhyUs />
      <Industries />
      <TechStack />
      <Process />
      <FAQ />
      <CTA />
      <Footer />
      <FloatingContactActions />
    </>
  )
}

export default Home
