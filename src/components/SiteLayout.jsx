import { useLayoutEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Instagram, Menu, X, ArrowUpRight, Phone, Mail, Facebook, MapPin, MessageCircle } from 'lucide-react'
import { business } from '../config/business.js'
import { whatsappUrl } from '../utils/whatsapp.js'

function scrollToPageTop() {
  const root = document.documentElement
  const previousScrollBehavior = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'
  root.scrollTop = 0
  document.body.scrollTop = 0
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  root.style.scrollBehavior = previousScrollBehavior
}

export default function SiteLayout() {
  const [open, setOpen] = useState(false), booking = whatsappUrl(), close = () => setOpen(false)
  const location = useLocation(), reduceMotion = useReducedMotion()
  useLayoutEffect(() => {
    const scrollToRoutePosition = () => {
      const root = document.documentElement
      const previousScrollBehavior = root.style.scrollBehavior
      root.style.scrollBehavior = 'auto'
      const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null
      if (target) target.scrollIntoView()
      else scrollToPageTop()
      root.style.scrollBehavior = previousScrollBehavior
    }
    window.history.scrollRestoration = 'manual'
    scrollToRoutePosition()
    const frame = window.requestAnimationFrame(scrollToRoutePosition)
    return () => {
      window.cancelAnimationFrame(frame)
    }
  }, [location.key, location.pathname, location.hash])
  const whatsapp = business.whatsappPhone ? `https://wa.me/${business.whatsappPhone.replace(/\D/g, '')}` : ''
  return <>
    <header className="site-header"><div className="brand-area"><Link to="/" className="brand" aria-label="Nomadic Safar home" onClick={close}><img src="/images/nomadic-safr-logo.jpeg" alt="" className="brand-logo" /><span className="brand-wordmark"><span>Nomadic</span><span>Safar</span></span></Link><div className="header-contacts"><a className="header-phone" href={`tel:${business.phoneNumber}`}><Phone size={14} /><span>{business.phoneDisplay}</span></a><a className="header-email" href={`mailto:${business.email}`}><Mail size={14} /><span>{business.email}</span></a></div></div><nav className={`main-nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation"><NavLink to="/" end onClick={close}>Home</NavLink><a href="/#about" onClick={close}>About us</a><NavLink to="/trips" onClick={close}>Trips</NavLink><a href="/#upcoming-trips" onClick={close}>Upcoming trips</a><NavLink to="/trip-information" onClick={close}>Trip info</NavLink><a className="nav-cta" href={booking || whatsapp || '/#contact'} target={booking || whatsapp ? '_blank' : undefined} rel={booking || whatsapp ? 'noreferrer' : undefined}>Plan your trip <ArrowUpRight size={15} /></a></nav><button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></header>
    <AnimatePresence mode="wait" initial={false}><motion.div key={location.pathname} initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }} transition={{ duration: reduceMotion ? 0 : .25 }} onAnimationComplete={() => { if (!location.hash) scrollToPageTop() }}><Outlet /></motion.div></AnimatePresence>
    <footer className="site-footer" id="contact"><div className="footer-top footer-top-expanded"><div className="footer-brand-block"><Link to="/" className="brand footer-brand" aria-label="Nomadic Safar home"><img src="/images/nomadic-safr-logo.jpeg" alt="" className="brand-logo" /><span className="brand-wordmark"><span>Nomadic</span><span>Safar</span></span></Link><p>For the places that stay with you.</p></div><div className="footer-column"><span className="eyebrow">EXPLORE</span><Link to="/">Home</Link><a href="/#about">About us</a><Link to="/trips">Trips</Link><Link to="/trip-information">Trip information</Link></div><div className="footer-column"><span className="eyebrow">CONTACT</span><a href={`tel:${business.phoneNumber}`}><Phone size={15} /> {business.phoneDisplay}</a><a href={`mailto:${business.email}`}><Mail size={15} /> {business.email}</a><span className="footer-address"><MapPin size={15} /> {business.address || 'Address details coming soon'}</span></div><div className="footer-column footer-socials"><span className="eyebrow">CONNECT WITH US</span>{whatsapp && <a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp</a>}{business.instagramUrl && <a href={business.instagramUrl} target="_blank" rel="noreferrer"><Instagram size={15} /> Instagram</a>}{business.facebookUrl && <a href={business.facebookUrl} target="_blank" rel="noreferrer"><Facebook size={15} /> Facebook</a>}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Nomadic Safar</span><span>Made for the long way round.</span><a href="#top">Back to top ↑</a></div></footer>
    {whatsapp && <a className="mobile-whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={19} /> WhatsApp</a>}
  </>
}
