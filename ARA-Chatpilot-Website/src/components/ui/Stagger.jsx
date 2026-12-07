import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
}

export function StaggerGroup({ as = 'div', className = '', once = true, amount = 0.15, children }) {
  const MotionTag = motion[as] ?? motion.div
  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
    >
      {children}
    </MotionTag>
  )
}

export function StaggerItem({ as = 'div', className = '', children }) {
  const MotionTag = motion[as] ?? motion.div
  return (
    <MotionTag className={className} variants={item}>
      {children}
    </MotionTag>
  )
}
