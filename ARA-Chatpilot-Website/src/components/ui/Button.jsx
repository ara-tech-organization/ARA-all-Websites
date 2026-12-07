import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

const SOLID = 'bg-night text-white shadow-[inset_0_-10px_18px_-8px_rgba(255,208,90,.35)] hover:shadow-[inset_0_-16px_24px_-8px_rgba(255,208,90,.6)]'
const VARIANTS = {
  primary: SOLID,
  brand: 'bg-gold text-night hover:bg-brand-400',
  outline: 'border border-ink/70 bg-white text-ink hover:bg-fog',
  ghost: 'text-ink hover:bg-fog',
}

const SIZES = {
  md: 'min-h-11 px-5 py-2 text-sm',
  lg: 'min-h-13 px-6 py-2.5 text-base',
}

const Button = forwardRef(function Button(
  { as, to, href, variant = 'primary', size = 'md', icon = true, className = '', children, ...props },
  ref
) {
  const solid = variant === 'primary' || variant === 'brand'
  const classes = `group inline-flex cursor-pointer items-center justify-center gap-3 rounded-[14px] font-medium transition-all duration-300 ease-out active:scale-[0.97] ${VARIANTS[variant]} ${SIZES[size]} ${icon && solid ? '!pr-2.5' : ''} ${className}`

  const content = (
    <>
      {children}
      {icon && solid && (
        <span className={`flex size-7 items-center justify-center rounded-lg ${variant === 'brand' ? 'bg-night text-gold' : 'bg-gold text-night'}`} aria-hidden="true">
          <ArrowUpRight className="size-4 transition-transform duration-300 ease-out group-hover:rotate-45" />
        </span>
      )}
    </>
  )

  if (to) return <Link ref={ref} to={to} className={classes} {...props}>{content}</Link>
  if (href) return <a ref={ref} href={href} className={classes} {...props}>{content}</a>
  return <button ref={ref} className={classes} {...props}>{content}</button>
})

export default Button
