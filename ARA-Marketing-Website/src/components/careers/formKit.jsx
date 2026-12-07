/* Small form building blocks shared by the apply form and the track page.
   Kept at module scope so inputs keep focus while typing. */

import { inputBase, inputErr, inputFocus, inputBlur } from './formStyles'

export function Label({ children, htmlFor }) {
  return (
    <label htmlFor={htmlFor} className="block text-[11px] font-bold mb-2 uppercase tracking-[0.13em] text-slate-500">
      {children}
    </label>
  )
}

export function Hint({ children }) {
  return <p className="text-[11px] mt-1.5 text-slate-400 leading-[1.6]">{children}</p>
}

export function Err({ msg }) {
  return msg ? <p role="alert" className="text-[11.5px] mt-1.5" style={{ color: '#ef4444' }}>{msg}</p> : null
}

export function TextField({ id, icon: Icon, type = 'text', error, onBlur, ...rest }) {
  return (
    <div className="relative">
      <Icon size={14} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" />
      <input id={id} type={type} {...rest}
        aria-invalid={Boolean(error)}
        className="w-full pl-11 pr-4 py-3.5 text-[13.5px] placeholder:text-slate-400"
        style={{ ...inputBase, ...(error ? inputErr : {}) }}
        onFocus={e => Object.assign(e.target.style, inputFocus)}
        onBlur={e => { Object.assign(e.target.style, error ? inputErr : inputBlur); onBlur?.(e) }} />
    </div>
  )
}
