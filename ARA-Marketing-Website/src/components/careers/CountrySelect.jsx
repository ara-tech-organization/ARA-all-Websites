import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check } from 'lucide-react'
import { inputBase, inputErr, inputFocus, inputBlur } from './formStyles'

/* Custom dial-code dropdown. Flags are images (not emoji) because Windows browsers
   render flag emoji as plain letters like "IN". */
export const COUNTRIES = [
  { code: '+91',  iso: 'in', name: 'India' },
  { code: '+971', iso: 'ae', name: 'United Arab Emirates' },
  { code: '+65',  iso: 'sg', name: 'Singapore' },
  { code: '+60',  iso: 'my', name: 'Malaysia' },
  { code: '+94',  iso: 'lk', name: 'Sri Lanka' },
  { code: '+966', iso: 'sa', name: 'Saudi Arabia' },
  { code: '+974', iso: 'qa', name: 'Qatar' },
  { code: '+44',  iso: 'gb', name: 'United Kingdom' },
  { code: '+1',   iso: 'us', name: 'United States' },
  { code: '+61',  iso: 'au', name: 'Australia' },
]

const Flag = ({ iso, name }) => (
  <img src={`https://flagcdn.com/w40/${iso}.png`} srcSet={`https://flagcdn.com/w80/${iso}.png 2x`}
    width="22" height="16" alt="" aria-hidden="true" title={name}
    className="rounded-[3px] object-cover flex-shrink-0" style={{ width: 22, height: 16, boxShadow: '0 0 0 1px rgba(15,23,42,0.12)' }} />
)

export default function CountrySelect({ value, onChange, error }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const current = COUNTRIES.find(c => c.code === value) || COUNTRIES[0]

  useEffect(() => {
    if (!open) return
    const away = e => { if (!ref.current?.contains(e.target)) setOpen(false) }
    const esc  = e => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc) }
  }, [open])

  return (
    <div ref={ref} className="relative flex-shrink-0">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={`Country code ${current.code}, ${current.name}`}
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 h-full px-3.5 py-3.5 text-[13.5px] font-semibold text-slate-700 cursor-pointer"
        style={{ ...inputBase, ...(error ? inputErr : open ? inputFocus : {}) }}
        onFocus={e => Object.assign(e.currentTarget.style, inputFocus)}
        onBlur={e => Object.assign(e.currentTarget.style, error ? inputErr : inputBlur)}>
        <Flag iso={current.iso} name={current.name} />
        {current.code}
        <ChevronDown size={14} className={`text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <ul role="listbox" className="absolute left-0 top-[calc(100%+6px)] z-30 w-[270px] max-h-[300px] overflow-y-auto py-1.5 scrollbar-light rounded-[14px] bg-white animate-fade-in"
          style={{ border: '1px solid #dbeafe', boxShadow: '0 18px 50px rgba(37,99,235,0.18)' }}>
          {COUNTRIES.map(c => {
            const selected = c.code === current.code
            return (
              <li key={c.code} role="option" aria-selected={selected}>
                <button type="button" onClick={() => { onChange(c.code); setOpen(false) }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 text-left text-[13px] transition-colors duration-150
                    ${selected ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}>
                  <Flag iso={c.iso} name={c.name} />
                  <span className="flex-1 truncate font-medium">{c.name}</span>
                  <span className="text-slate-400 font-semibold">{c.code}</span>
                  {selected && <Check size={13} className="text-blue-600" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
