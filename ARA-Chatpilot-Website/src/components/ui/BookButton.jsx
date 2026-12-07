import Button from './Button'
import { whatsappLink } from '../../lib/whatsapp'

/** Opens a WhatsApp chat; falls back to the contact page while no number is set. */
export default function BookButton({ message, ...props }) {
  const href = whatsappLink(message)
  return href ? <Button href={href} target="_blank" rel="noopener noreferrer" {...props} /> : <Button to="/contact" {...props} />
}
