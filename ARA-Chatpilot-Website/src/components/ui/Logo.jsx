import { Link } from 'react-router-dom'
import lightBgLogo from '../../assets/Footer.png'
import darkBgLogo from '../../assets/Header.png'

export default function Logo({ dark = false, className = '' }) {
  const src = dark ? darkBgLogo : lightBgLogo

  return (
    <Link to="/" className={`inline-flex shrink-0 items-center ${className}`}>
      <img
        src={src}
        alt="ARA ChatPilot"
        className={`w-auto object-contain ${dark ? 'h-16 sm:h-20' : 'h-12 sm:h-14'}`}
      />
    </Link>
  )
}
