import { Link } from 'react-router-dom'
<<<<<<< HEAD
import lightBgLogo from '../../assets/Footer.png'
import darkBgLogo from '../../assets/Header.png'

export default function Logo({ dark = false, className = '' }) {
  const src = dark ? darkBgLogo : lightBgLogo
=======
import logo from '../../assets/Footer.png'
>>>>>>> 093a10ef01d215d76242704db4d064943f73f7d1

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`inline-flex shrink-0 items-center ${className}`}>
<<<<<<< HEAD
      <img
        src={src}
        alt="ARA ChatPilot"
        className={`w-auto object-contain ${dark ? 'h-16 sm:h-20' : 'h-12 sm:h-14'}`}
      />
=======
      <img src={logo} alt="ARA ChatPilot" width="1492" height="603" className="h-14 w-auto sm:h-[68px]" />
>>>>>>> 093a10ef01d215d76242704db4d064943f73f7d1
    </Link>
  )
}
