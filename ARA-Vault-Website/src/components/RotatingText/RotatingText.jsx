import { useEffect, useState } from 'react'
import styles from './RotatingText.module.css'

export default function RotatingText({ words, interval = 2400, className = '' }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words.length, interval])

  const prev = (index + words.length - 1) % words.length
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a))

  return (
    <span className={`${styles.window} ${className}`}>
      <span className={styles.srOnly}>{words.join(', ')}</span>
      <span className={styles.sizer} aria-hidden="true">
        {longest}
      </span>
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden="true"
          className={`${styles.word} ${i === index ? styles.active : i === prev ? styles.out : ''}`}
        >
          {word}
        </span>
      ))}
    </span>
  )
}
