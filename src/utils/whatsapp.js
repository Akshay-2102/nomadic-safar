import { business } from '../config/business.js'
export function whatsappUrl(destinationName = '', bookingMessage = '') {
  const phone = business.whatsappPhone.replace(/\D/g, '')
  if (!phone) return null
  const subject = destinationName ? `booking a trip to ${destinationName}` : 'planning a trip'
  const message = bookingMessage || `Hello NomadicSafr! I am interested in ${subject}. Please share the available packages and details.`
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
