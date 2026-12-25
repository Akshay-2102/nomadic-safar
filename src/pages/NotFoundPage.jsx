import { useEffect } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { setPageMetadata } from '../utils/seo.js'
export default function NotFoundPage() {
  useEffect(() => setPageMetadata({ title: 'Page not found — NomadicSafr', description: 'This page is off the map. Find your way back to NomadicSafr destinations.', path: '/404' }), [])
  return <main className="section-wrap not-found"><span className="eyebrow">A WRONG TURN, PERHAPS</span><h1>Off the<br /><em>well-worn path.</em></h1><p>We can’t find the page you’re looking for.</p><Link to="/" className="text-link"><ArrowLeft size={16} /> Return to the beginning</Link></main>
}
