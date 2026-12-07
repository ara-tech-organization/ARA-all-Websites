import { Route, Routes } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import useScrollReveal from './hooks/useScrollReveal'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import SoftwareDevelopment from './pages/Services/SoftwareDevelopment'
import MobileAppDevelopment from './pages/MobileAppDevelopment'
import WebsiteDevelopment from './pages/Services/WebsiteDevelopment'
import AiAutomation from './pages/AiAutomation'
import Projects from './pages/Projects'
import Products from './pages/Products'
import UiUxDesign from './pages/UiUxDesign'
import ProductDevelopment from './pages/Services/ProductDevelopment'
import Contact from './pages/Contact'
import Careers from './pages/Careers'
import ThankYou from './pages/ThankYou'

function App() {
  useScrollReveal()

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/software-development" element={<SoftwareDevelopment />} />
        <Route path="/services/mobile-app-development" element={<MobileAppDevelopment />} />
        <Route path="/services/website-development" element={<WebsiteDevelopment />} />
        <Route path="/services/ai-automation" element={<AiAutomation />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/products" element={<Products />} />
        <Route path="/services/ui-ux-design" element={<UiUxDesign />} />
        <Route path="/services/product-development" element={<ProductDevelopment />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/thank-you" element={<ThankYou />} />
      </Routes>
    </>
  )
}

export default App
