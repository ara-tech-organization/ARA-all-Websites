import { Link } from 'react-router-dom'
import styles from './ClosingCTA.module.css'

export default function ClosingCTA() {
  return (
    <section className={styles.closing}>
      <div className={styles.aurora} aria-hidden="true">
        <svg width="0" height="0" className={styles.filterDefs}>
          <filter id="closing-silk" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.003 0.008" numOctaves="2" seed="9" result="noise">
              <animate
                attributeName="baseFrequency"
                dur="34s"
                values="0.003 0.008;0.006 0.005;0.003 0.008"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="240" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <div className={styles.silk} />
      </div>
      <span className={styles.glowLarge} />
      <span className={styles.glowSmallRight} />
      <span className={styles.glowSmallLeft} />
      <div className={`${styles.inner} reveal-stagger`}>
        <h2 className={styles.heading}>Share the access. Keep the secrets.</h2>
        <p className={styles.body}>
          Give every secret a locked home and every person exactly the access they need.
        </p>
        <div className={styles.actions}>
          <Link to="/pricing" className={styles.cta}>
            Create your workspace
          </Link>
        </div>
      </div>
    </section>
  )
}
