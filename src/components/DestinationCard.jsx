import { ArrowUpRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { fallbackImage } from '../config/business.js'
export default function DestinationCard({ destination, index = 0 }) {
  return <Link to={`/destinations/${destination.slug}`} className="destination-card" style={{ '--card-order': index }}><div className="card-image-wrap"><img src={destination.thumbnailUrl || fallbackImage} alt={destination.imageAlt} loading="lazy" onError={(event) => { event.currentTarget.src = fallbackImage }} />{destination.featured && <span className="card-badge">Editor’s pick</span>}<span className="card-arrow"><ArrowUpRight size={18} /></span></div><div className="card-copy"><div className="card-location"><MapPin size={12} /> {destination.state}</div><h3>{destination.name}</h3><p>{destination.shortDescription}</p><div className="card-meta"><span>{destination.category}</span><span>{destination.duration || 'A few days'}</span></div></div></Link>
}
