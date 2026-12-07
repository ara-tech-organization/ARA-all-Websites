import { SITE } from './site'

export const BOOKING_MESSAGE = "Hi, I'd like to book a free demo of ARA ChatPilot."

/** WhatsApp chat link with a ready-typed message, or null until SITE.whatsapp is set. */
export function whatsappLink(message = BOOKING_MESSAGE) {
  return SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}` : null
}
