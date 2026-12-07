import { useLayoutEffect, useRef, useState } from 'react'
import messageIcon from '../../assets/icons/tile-message.svg'
import bellIcon from '../../assets/icons/fn-bell.svg'
import calendarIcon from '../../assets/icons/fn-calendar.svg'
import checkCircleIcon from '../../assets/icons/check-circle.svg'
import usersIcon from '../../assets/icons/role-users.svg'
import styles from './ContactWorkflowCard.module.css'

const BUBBLES = [
  { key: 'message', icon: messageIcon, size: 72, place: 'brand', invert: true },
  { key: 'bell', icon: bellIcon, size: 64, place: 'mid' },
  { key: 'parent', icon: usersIcon, size: 60, place: 'bottom' },
]

function ContactWorkflowCard() {
  const wrapRef = useRef(null)
  const cardRef = useRef(null)
  const bubbleRefs = useRef({})
  const [viewBox, setViewBox] = useState('0 0 1 1')
  const [paths, setPaths] = useState([])

  useLayoutEffect(() => {
    function measure() {
      const wrapEl = wrapRef.current
      const cardEl = cardRef.current
      if (!wrapEl || !cardEl) return

      const wrapRect = wrapEl.getBoundingClientRect()
      if (wrapRect.width === 0 || wrapRect.height === 0) return
      setViewBox(`0 0 ${wrapRect.width} ${wrapRect.height}`)

      const cardRect = cardEl.getBoundingClientRect()
      const targetX = cardRect.left - wrapRect.left
      const targetYBase = cardRect.top - wrapRect.top + cardRect.height * 0.2
      const targetYStep = (cardRect.height * 0.16) / (BUBBLES.length - 1)

      const nextPaths = BUBBLES.map((bubble, index) => {
        const el = bubbleRefs.current[bubble.key]
        if (!el) return null
        const rect = el.getBoundingClientRect()
        const x1 = rect.left - wrapRect.left + rect.width / 2
        const y1 = rect.top - wrapRect.top + rect.height / 2
        const x2 = targetX
        const y2 = targetYBase + index * targetYStep
        const midX = x1 + (x2 - x1) * 0.6
        return `M${x1},${y1} Q${midX},${y1} ${x2},${y2}`
      }).filter(Boolean)

      setPaths(nextPaths)
    }

    measure()

    const resizeObserver = new ResizeObserver(measure)
    if (wrapRef.current) resizeObserver.observe(wrapRef.current)
    window.addEventListener('resize', measure)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  return (
    <div className={styles.wrap} ref={wrapRef} aria-hidden="true">
      <svg className={styles.lines} viewBox={viewBox}>
        {paths.map((d, index) => (
          <path key={index} className={styles.line} d={d} />
        ))}
      </svg>

      <div className={styles.spacer}>
        {BUBBLES.map((b) => (
          <span
            key={b.key}
            ref={(el) => {
              bubbleRefs.current[b.key] = el
            }}
            className={`${styles.bubble} ${styles[b.place]}`}
            style={{ '--bubble-size': `${b.size}px` }}
          >
            <img
              src={b.icon}
              alt=""
              width={Math.round(b.size * 0.36)}
              height={Math.round(b.size * 0.36)}
              className={b.invert ? styles.iconInvert : undefined}
            />
          </span>
        ))}
      </div>

      <div className={styles.card} ref={cardRef}>
        <div className={styles.cardHeader}>
          <span className={styles.avatar}>
            <img src={usersIcon} alt="" width={16} height={16} />
          </span>
          <div className={styles.headerBars}>
            <span className={styles.barWide} />
            <span className={styles.barNarrow} />
          </div>
          <span className={styles.statusDot} />
        </div>

        <span className={styles.chatBubbleThem} />
        <span className={styles.chatBubbleUs} />

        <div className={styles.confirmChip}>
          <span className={styles.chipIcon}>
            <img src={calendarIcon} alt="" width={16} height={16} className={styles.iconInvert} />
          </span>
          <span className={styles.chipBar} />
          <img src={checkCircleIcon} alt="" width={16} height={16} className={styles.chipCheck} />
        </div>

        <div className={styles.typingRow}>
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>

        <div className={styles.inputRow}>
          <span className={styles.inputBar} />
          <span className={styles.sendButton} />
        </div>
      </div>
    </div>
  )
}

export default ContactWorkflowCard
