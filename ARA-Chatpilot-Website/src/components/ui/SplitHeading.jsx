import { motion } from 'framer-motion'

const group = { hidden: {}, show: { transition: { staggerChildren: 0.055 } } }
const word = {
  hidden: { opacity: 0, y: '0.45em', filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}

/** Heading whose words rise and sharpen one after another. */
export default function SplitHeading({ as = 'h2', children, className = '' }) {
  const Tag = motion[as]
  const words = String(children).split(' ')
  return (
    <Tag className={`display ${className}`} variants={group} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}>
      {words.map((w, i) => (
        <span key={i}>
          <motion.span variants={word} className="inline-block">
            {w}
          </motion.span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </Tag>
  )
}
