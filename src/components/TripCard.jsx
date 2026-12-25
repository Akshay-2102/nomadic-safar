import { ArrowUpRight, CalendarDays, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { fallbackImage } from '../config/business.js'
import { formatTripDuration, formatTripPrice } from '../utils/trips.js'

export default function TripCard({ trip, index = 0 }) {
  const preferredCost = trip.costOptions?.find((cost) => /mumbai\s+to\s+mumbai.*3\s*ac/i.test(cost.label))
    || trip.costOptions?.find((cost) => /mumbai\s+to\s+mumbai/i.test(cost.label))
    || trip.costOptions?.[0]
  const cardPrice = preferredCost?.amount ?? trip.price
  const nextBatch = trip.upcomingBatches?.[0]
  const openTripFromTop = () => {
    const root = document.documentElement
    const previousScrollBehavior = root.style.scrollBehavior
    root.style.scrollBehavior = 'auto'
    window.history.scrollRestoration = 'manual'
    root.scrollTop = 0
    document.body.scrollTop = 0
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    root.style.scrollBehavior = previousScrollBehavior
  }
  return <Link to={`/trips/${trip.slug}`} onClick={openTripFromTop} className="trip-card" style={{ '--card-order': index }}>
    <div className={`trip-card-image ${trip.thumbnailUrl?.includes('-user-card.webp') ? 'trip-card-poster' : ''}`}><img src={trip.thumbnailUrl || trip.imageUrl || fallbackImage} alt={trip.imageAlt} loading="lazy" style={{ objectPosition: trip.thumbnailFocus }} onError={(event) => { event.currentTarget.src = fallbackImage }} />{trip.featured && <span className="trip-card-badge">Featured trip</span>}<span className="trip-card-arrow"><ArrowUpRight size={18} /></span></div>
    <div className="trip-card-body"><h3>{trip.destination.name}</h3><div className="trip-card-facts"><span><Clock3 size={14} /> {formatTripDuration(trip.duration)}</span></div><div className="trip-card-next-batch"><CalendarDays size={17} /><span><small>NEXT BATCH</small><strong>{nextBatch || 'Batch dates to be announced'}</strong></span></div><div className="trip-card-footer"><div><small>{preferredCost?.label || 'PRICE PER PERSON'}</small><strong>{formatTripPrice(cardPrice)}</strong></div><span className="trip-card-link">View trip <ArrowUpRight size={15} /></span></div>{trip.isSample && <small className="sample-tag">Sample itinerary — update before publishing</small>}</div>
  </Link>
}
