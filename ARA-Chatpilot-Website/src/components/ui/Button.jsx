import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const VARIANTS = {
  primary:
    'bg-ink text-white hover:bg-brand-700 shadow-soft hover:shadow-lift',
  brand:
    'bg-brand-500 text-white hover:bg-brand-600 shadow-soft hover:shadow-lift',
  outline:
    'border border-line text-ink bg-white hover:border-ink/30 hover:bg-mist',
  ghost: 'text-ink hover:bg-mist',
}

const SIZES = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-base',
}

const Button = forwardRef(function Button(
  { as, to, href, variant = 'primary', size = 'md', icon = true, className = '', children, ...props },
  ref
) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 ease-out active:scale-[0.97] ${VARIANTS[variant]} ${SIZES[size]} ${className}`

  const content = (
    <>
      {children}
      {icon && (
        <ArrowRight
          className="size-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button ref={ref} className={classes} {...props}>
      {content}
    </button>
  )
})

export default Button
