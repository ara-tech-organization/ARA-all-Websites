import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ScrollToTop from './components/layout/ScrollToTop'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import MobileApp from './pages/MobileApp/MobileApp'
import ThankYou from './pages/ThankYou/ThankYou'
import LegalPage from './pages/Legal/LegalPage'
import { POLICIES } from './pages/Legal/policies'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="mobile-app" element={<MobileApp />} />
          <Route path="contact" element={<Contact />} />
          <Route path="thank-you" element={<ThankYou />} />
          {POLICIES.map(({ slug }) => (
            <Route key={slug} path={slug} element={<LegalPage slug={slug} />} />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
