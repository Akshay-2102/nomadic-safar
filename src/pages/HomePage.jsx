import { useEffect, useRef, useState } from 'react'
import { ArrowRight, CalendarDays, MessageCircle, Instagram, Facebook, Search, WalletCards, ClipboardList, Star, UserRound, UsersRound, Leaf, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { useDestinations } from '../hooks/useDestinations.js'
import { setJsonLd, setPageMetadata } from '../utils/seo.js'
import { whatsappUrl } from '../utils/whatsapp.js'
import { business, fallbackImage, homepageHeroPoster, homepageHeroVideo } from '../config/business.js'
import TripCard from '../components/TripCard.jsx'
import { ErrorState, LoadingState } from '../components/States.jsx'

export default function HomePage() {
  const { destinations, trips, reviews, loading, error } = useDestinations()
  const reduceMotion = useReducedMotion(), booking = whatsappUrl(), navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [activeReview, setActiveReview] = useState(0)
  const [homeStyleFilter, setHomeStyleFilter] = useState('')
  const feedbackTrackRef = useRef(null)
  const heroVideoRef = useRef(null)
  const customerCount = useMotionValue(0)
  const displayCustomerCount = useTransform(customerCount, (value) => `${Math.round(value)}+`)
  useEffect(() => {
    const siteUrl = business.siteUrl || window.location.origin
    setPageMetadata({ title: 'Nomadic Safar | Small-Group Backpacking Trips in India', description: 'Discover small-group backpacking trips across India with clear itineraries, handpicked stays and upcoming travel batches.' })
    setJsonLd('nomadic-safar-business', {
      '@context': 'https://schema.org',
      '@type': 'TravelAgency',
      name: 'Nomadic Safar',
      url: siteUrl,
      logo: `${siteUrl}/images/nomadic-safr-logo.jpeg`,
      image: `${siteUrl}${homepageHeroPoster}`,
      description: 'Small-group backpacking trips across India with clear itineraries, handpicked stays and memorable local experiences.',
      telephone: business.phoneNumber,
      email: business.email,
      address: { '@type': 'PostalAddress', streetAddress: 'Majas Rd, Samarth Nagar, Jogeshwari East', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', postalCode: '400060', addressCountry: 'IN' },
      sameAs: [business.instagramUrl, business.facebookUrl].filter(Boolean),
    })
  }, [])
  useEffect(() => {
    if (reduceMotion) {
      customerCount.set(200)
      return
    }
    const controls = animate(customerCount, 200, { duration: 1.8, delay: .2, ease: 'easeOut' })
    return () => controls.stop()
  }, [customerCount, reduceMotion])
  const categories = [...new Set(destinations.map((item) => item.category).filter(Boolean))].sort()
  const upcomingTrips = trips.filter((trip) => trip.hasUpcomingBatchDates)
  const homeFilteredTrips = trips.filter((trip) => !homeStyleFilter || trip.destination.category === homeStyleFilter)
  const displayedReviews = reviews || []
  const hasReviews = displayedReviews.length > 0
  useEffect(() => {
    setActiveReview(0)
    if (!hasReviews || reduceMotion || displayedReviews.length < 2) return undefined
    const timer = window.setInterval(() => setActiveReview((current) => (current + 1) % displayedReviews.length), 3000)
    return () => window.clearInterval(timer)
  }, [displayedReviews.length, hasReviews, reduceMotion])
  useEffect(() => {
    const track = feedbackTrackRef.current
    const card = track?.querySelector(`[data-review-index="${activeReview}"]`)
    if (!track || !card) return
    const frame = window.requestAnimationFrame(() => {
      const trackBounds = track.getBoundingClientRect()
      const cardBounds = card.getBoundingClientRect()
      const position = track.scrollLeft + cardBounds.left - trackBounds.left - (track.clientWidth - card.clientWidth) / 2
      track.scrollTo({ left: Math.max(0, position), behavior: reduceMotion ? 'auto' : 'smooth' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [activeReview, reduceMotion])
  useEffect(() => {
    const video = heroVideoRef.current
    if (!video || reduceMotion) return
    video.muted = true
    video.defaultMuted = true
    video.play().catch(() => {})
  }, [reduceMotion])
  const search = (event) => { event.preventDefault(); navigate(`/trips${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`) }
  return <main id="top">
    <section className="hero trip-home-hero" style={{ backgroundImage: `url('${homepageHeroPoster}'), url('/images/landscape-fallback.svg')` }}>
      {!reduceMotion && <video ref={heroVideoRef} className="trip-home-hero-video" autoPlay muted defaultMuted loop playsInline preload="auto" poster={homepageHeroPoster} aria-hidden="true"><source src={homepageHeroVideo} type="video/mp4" /></video>}
      <motion.div className="hero-content" initial={reduceMotion ? false : { opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, ease: [.22, 1, .36, 1] }}><span className="hero-kicker"><span /> SMALL-GROUP BACKPACKING TRIPS ACROSS INDIA</span><h1>Pick a place.<br /><em>Take the trip.</em></h1><p>Small-group backpacking journeys for people who want more than a checklist: real places, new friends, handpicked stays and stories worth taking home.</p><form className="hero-search" onSubmit={search}><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search trips" placeholder="Search trips or destinations" /><button type="submit">Find trips <ArrowRight size={16} /></button></form><div className="hero-trust-row" aria-label="Trip highlights"><div aria-label="200+ happy customers"><motion.span className="hero-trust-value" aria-hidden="true">{displayCustomerCount}</motion.span><span className="hero-trust-label">Happy customers</span></div><div className="hero-trust-rating"><Star size={17} fill="currentColor" /><span className="hero-trust-value">4.5/5</span><span className="hero-trust-label">Google rating</span></div><div><ClipboardList size={17} /><span className="hero-trust-label">Full itineraries</span></div><div><WalletCards size={17} /><span className="hero-trust-label">Budget-friendly trips</span></div></div><div className="backpacker-pill-row" aria-label="Backpacking travel promise"><span>Small groups</span><span>Handpicked stays</span><span>Trip leaders</span></div><Link className="hero-secondary-link" to="/trips">Browse all trips</Link></motion.div><div className="hero-index"><span>01</span><span className="hero-index-line" /><span>INDIA / EVERYWHERE</span></div>
    </section>
    <div className="promise-strip social-quick-links" aria-label="Connect with Nomadic Safar"><a href={booking} target="_blank" rel="noreferrer"><MessageCircle size={18} /><span>WhatsApp us</span></a><a href={business.instagramUrl} target="_blank" rel="noreferrer"><Instagram size={18} /><span>Follow on Instagram</span></a><a href={business.facebookUrl} target="_blank" rel="noreferrer"><Facebook size={18} /><span>Follow on Facebook</span></a></div>
    <section className="home-upcoming section-wrap" id="upcoming-trips"><div className="section-heading"><div><span className="eyebrow">NEXT DEPARTURES</span><h2>Upcoming <em>trips.</em></h2><p>Trips with confirmed batch dates, straight from the master workbook.</p></div><a href="#all-trips" className="text-link">Browse all trips <ArrowRight size={16} /></a></div>{loading ? <LoadingState /> : error ? <ErrorState message={error} /> : upcomingTrips.length ? <div className="trip-grid">{upcomingTrips.map((trip, index) => <TripCard key={trip.id} trip={trip} index={index} />)}</div> : <div className="upcoming-empty"><CalendarDays size={21} /><div><strong>New batch dates are being planned.</strong><span>For now, explore all trip plans below. We’ll show trips here as soon as dates are added in Excel.</span></div><a href="#all-trips">See all trips <ArrowRight size={15} /></a></div>}</section>
    <section className="home-trips section-wrap" id="all-trips"><div className="section-heading"><div><span className="eyebrow">EXPLORE THE COLLECTION</span><h2>All <em>trip plans.</em></h2><p>Choose a travel style to quickly find the kind of journey you want.</p></div><Link to="/trips" className="text-link">Trip directory <ArrowRight size={16} /></Link></div><div className="home-trip-filters" aria-label="Filter trips on the homepage"><button className={!homeStyleFilter ? 'is-active' : ''} onClick={() => setHomeStyleFilter('')}>All trips <span>{trips.length}</span></button>{categories.map((category) => <button key={category} className={homeStyleFilter === category ? 'is-active' : ''} onClick={() => setHomeStyleFilter(category)}>{category}<span>{trips.filter((trip) => trip.destination.category === category).length}</span></button>)}</div>{loading ? <LoadingState /> : error ? <ErrorState message={error} /> : homeFilteredTrips.length ? <div className="trip-grid">{homeFilteredTrips.map((trip, index) => <TripCard key={trip.id} trip={trip} index={index} />)}</div> : <div className="inline-empty">No trips in this style yet. Try another category.</div>}</section>
    <section className="home-about" id="about"><div className="section-wrap about-grid"><div className="about-mark"><img className="about-photo" src="/images/about-nomadic-safar-v2.webp" alt="Friends overlooking the Indian Himalayas at sunrise on a Nomadic Safar journey" loading="lazy" onError={(event) => { event.currentTarget.src = fallbackImage }} /><img className="about-logo-badge" src="/images/nomadic-safr-logo.jpeg" alt="Nomadic Safar hiking logo" /></div><div className="about-copy"><span className="eyebrow">ABOUT NOMADIC SAFAR</span><h2>For journeys that stay <em>with you.</em></h2><p>Nomadic Safar is a tour agency focused on responsible tourism and ecotourism. We create the coolest backpacking trips for people who want to explore, learn and travel more consciously—while staying budget-friendly.</p><p>Our journeys are built for the real Nomad experience: moving from life&apos;s “Suffer” to “Safar,” with memorable people, beautiful places and stories worth taking home.</p><a href="#contact" className="text-link">Plan a trip with us <ArrowRight size={16} /></a></div></div></section>
    <section className="home-leader"><div className="section-wrap home-leader-grid"><div className="home-leader-art" aria-hidden="true"><span>NS</span><UserRound size={76} strokeWidth={1.15} /></div><div className="home-leader-copy"><span className="eyebrow">A JOURNEY LED WITH A PERSONAL TOUCH</span><h2>Meet the founder <em>behind the Safar.</em></h2><h3>Prathmesh Dafale</h3><span className="home-leader-role">FOUNDER &amp; TOUR GUIDE, NOMADIC SAFAR</span><p>Prathmesh created Nomadic Safar for travellers who want more than a rushed checklist. Every journey is designed around shared experiences, local character and the freedom to explore India with a like-minded group.</p><div className="home-leader-proof"><span>Small-group journeys</span><span>Clear trip coordination</span><span>Backpacking with purpose</span></div>{booking && <a className="text-link" href={booking} target="_blank" rel="noreferrer">Ask about your next trip <MessageCircle size={16} /></a>}</div></div></section>
    <section className="why-nomadic"><div className="section-wrap"><div className="why-nomadic-heading"><span className="eyebrow">THE NOMADIC WAY</span><h2>Why travel <em>with us?</em></h2><p>The details that help a good trip become an unforgettable one.</p></div><div className="why-nomadic-grid"><article><UsersRound size={23} /><h3>Small Group Experience</h3><p>Travel with like-minded people and make more room for genuine connections.</p></article><article><ShieldCheck size={23} /><h3>Hassle-Free Planning</h3><p>Simple coordination, clear trip details and support from departure to return.</p></article><article><Leaf size={23} /><h3>Curated Itinerary</h3><p>Thoughtful routes that balance iconic moments, local culture and time to breathe.</p></article><article><WalletCards size={23} /><h3>Memories for a Lifetime</h3><p>More than a checklist—shared stories, new friendships and places that stay with you.</p></article></div></div></section>
    <section className="home-feedback section-wrap" aria-labelledby="feedback-title"><div className="section-heading"><div><span className="eyebrow">TRAVELLER STORIES</span><h2 id="feedback-title">Happy <em>memories.</em></h2><p>{hasReviews ? 'Real feedback from people who travelled with Nomadic Safar.' : 'We publish traveller feedback only after a real Nomadic Safar journey.'}</p></div></div>{hasReviews ? <div className="home-feedback-track" ref={feedbackTrackRef}>{displayedReviews.map((review, index) => <article data-review-index={index} className={`home-feedback-card ${index === activeReview ? 'is-featured' : ''}`} key={review.id}><div className="home-review-avatar">{review.photoUrl ? <img src={review.photoUrl} alt={`${review.name} profile`} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none' }} /> : <UserRound size={31} aria-hidden="true" />}</div><h3>{review.name}</h3><div className="home-review-stars" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, starIndex) => <Star key={starIndex} size={14} fill={starIndex < review.rating ? 'currentColor' : 'none'} />)}</div><p>“{review.feedback}”</p></article>)}</div> : <div className="home-feedback-empty"><div><span className="feedback-honesty-label">REAL STORIES, NEVER STOCK REVIEWS</span><h3>Real journeys deserve real words.</h3><p>Travelled with Nomadic Safar? Share your favourite moment with us on WhatsApp. With your permission, we will add it here for future travellers.</p>{booking && <a className="feedback-share-link" href={booking} target="_blank" rel="noreferrer">Share your story <MessageCircle size={16} /></a>}</div><div className="feedback-promise-list" aria-label="What Nomadic Safar travellers can expect"><span>Small-group journeys</span><span>Clear trip plans</span><span>Local experiences</span></div></div>}</section>
    <section className="trip-home-cta" id="contact"><div><span className="eyebrow">HAVE A PLACE IN MIND?</span><h2>Let’s talk <em>about your trip.</em></h2><p>Ask about the itinerary, current batches and price.</p></div>{booking ? <a className="button button-light" href={booking} target="_blank" rel="noreferrer">Message us on WhatsApp <ArrowRight size={16} /></a> : <span className="button button-light button-disabled">Message us on WhatsApp <ArrowRight size={16} /></span>}</section>
  </main>
}
