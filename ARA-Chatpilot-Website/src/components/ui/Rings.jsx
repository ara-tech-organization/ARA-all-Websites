/** Line-art rings with travelling lights around the ChatPilot face, for dark sections. */
export default function Rings({ className = '', face = true }) {
  return (
    <svg data-visual aria-hidden="true" viewBox="0 0 700 600" fill="none" className={`pointer-events-none ${className}`}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const ring = { cx: 430, cy: 300, rx: 110 + i * 70, ry: 64 + i * 46, transform: 'rotate(-18 430 300)' }
        return (
          <g key={i}>
            <ellipse {...ring} stroke="rgba(255,255,255,.14)" />
            <ellipse {...ring} stroke={i % 2 ? '#fa8f0c' : '#ffd05a'} strokeWidth="2" strokeLinecap="round" className="flow-pulse" style={{ animationDuration: `${5 + i}s` }} />
          </g>
        )
      })}
      {face && <><path d="M370 250h120a26 26 0 0 1 26 26v52a26 26 0 0 1-26 26h-78l-34 34v-34h-8a26 26 0 0 1-26-26v-52a26 26 0 0 1 26-26Z" fill="#161e33" stroke="#ffd05a" strokeWidth="2" />
      <path d="M385 306q13-22 26 0M448 306q13-22 26 0" stroke="#fa8f0c" strokeWidth="6" strokeLinecap="round" /></>}
    </svg>
  )
}
