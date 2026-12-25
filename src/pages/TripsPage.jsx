import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, CalendarDays, MapPin, Search, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { useDestinations } from '../hooks/useDestinations.js'
import { setPageMetadata } from '../utils/seo.js'
import TripCard from '../components/TripCard.jsx'
import { EmptyState, ErrorState, LoadingState } from '../components/States.jsx'

export default function TripsPage() {
  const { trips, loading, error } = useDestinations()
  const [params] = useSearchParams()
  const [search, setSearch] = useState(params.get('q') || '')
  const [styleFilter, setStyleFilter] = useState(params.get('style') || '')
  useEffect(() => setPageMetadata({ title: 'India Trips — NomadicSafr', description: 'Browse trip ideas across India, compare duration and batch information, and open a full itinerary.', path: '/trips' }), [])
  const styles = [...new Set(trips.map((trip) => trip.destination.category).filter(Boolean))].sort()
  const filtered = useMemo(() => trips.filter((trip) => `${trip.title} ${trip.destination.name} ${trip.destination.state} ${trip.shortDescription}`.toLowerCase().includes(search.trim().toLowerCase()) && (!styleFilter || trip.destination.category === styleFilter)), [trips, search, styleFilter])
  return <main className="listing-page" id="top"><section className="listing-hero trips-listing-hero"><div className="trips-listing-backdrop" aria-hidden="true" /><div className="section-wrap trips-listing-inner"><div><span className="eyebrow">FIND A TRIP THAT FEELS LIKE YOURS</span><h1>India, one trip<br /><em>at a time.</em></h1><p>Browse trip ideas, open the itinerary and let the next story choose you.</p><div className="trips-hero-meta"><span><MapPin size={14} /> Across India</span><span><CalendarDays size={14} /> New batches added in Excel</span></div></div><div className="trips-hero-orbit" aria-hidden="true"><span>Nomadic<br />Safar</span><ArrowUpRight size={30} /></div></div></section><section className="listing-content section-wrap"><div className="listing-toolbar"><div className="results-count">{loading ? 'Gathering trips…' : <><span>{filtered.length.toString().padStart(2, '0')}</span> TRIPS TO EXPLORE</>}</div><label className="search-box trip-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search trips or destinations" aria-label="Search trips" />{search && <button onClick={() => setSearch('')} aria-label="Clear search"><X size={15} /></button>}</label></div><div className="trip-style-filters" aria-label="Filter trips by style"><button className={!styleFilter ? 'is-active' : ''} onClick={() => setStyleFilter('')}>All trips</button>{styles.map((style) => <button key={style} className={styleFilter === style ? 'is-active' : ''} onClick={() => setStyleFilter(style)}>{style}</button>)}</div>{loading ? <LoadingState /> : error ? <ErrorState message={error} /> : filtered.length ? <div className="trip-grid">{filtered.map((trip, index) => <TripCard key={trip.id} trip={trip} index={index} />)}</div> : <EmptyState />}</section></main>
}
