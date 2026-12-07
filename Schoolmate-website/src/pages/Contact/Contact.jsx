import Seo from '../../components/seo/Seo'
import Hero from './Hero'
import ContactDetails from './ContactDetails'
import ProductVisual from './ProductVisual'

function Contact() {
  return (
    <>
      <Seo
        title="Contact Us | ARA SchoolMate"
        description="Contact ARA SchoolMate to simplify attendance, ERP, communication and school management with smart, efficient and connected solutions for modern schools."
        keywords="school management software, school ERP software, student management system, school management system, school ERP, attendance management software, student attendance system, school communication software, smart school management system, school software India"
        path="/contact"
      />
      <Hero />
      <ContactDetails />
      <ProductVisual />
    </>
  )
}

export default Contact
