/* Shared input styles for the careers forms (same look as CareersForm). */

export const inputBase = {
  background: 'white',
  border: '1.5px solid #e6ecf4',
  borderRadius: '13px',
  color: '#0f172a',
  outline: 'none',
  transition: 'border-color 0.22s, box-shadow 0.22s',
  fontFamily: 'inherit',
}
export const inputErr   = { borderColor: 'rgba(248,113,113,0.7)', boxShadow: '0 0 0 3px rgba(248,113,113,0.1)' }
export const inputFocus = { borderColor: '#2563eb', boxShadow: '0 0 0 3px rgba(37,99,235,0.10)' }
export const inputBlur  = { borderColor: '#e6ecf4', boxShadow: 'none' }

export const formatSize = bytes =>
  bytes < 1024 * 1024
    ? `${Math.round(bytes / 1024)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`
