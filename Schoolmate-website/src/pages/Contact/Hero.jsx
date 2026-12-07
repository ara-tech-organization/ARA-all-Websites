import Eyebrow from '../../components/ui/Eyebrow'
import Reveal from '../../components/ui/Reveal'
import ContactWorkflowCard from './ContactWorkflowCard'
import styles from './Hero.module.css'

function Hero() {
  return (
    <Reveal as="section" className={styles.hero}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.copy}>
            <Eyebrow>Get in touch</Eyebrow>
            <h1 className={styles.heading}>Get Started Today with SchoolMate</h1>
            <p className={styles.body}>
              SchoolMate has the tools your institution needs to grow, whether you need eschool software, student
              information management software, or a complete smartschool management system.
            </p>
          </div>

          <div className={styles.visual}>
            <ContactWorkflowCard />
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default Hero
