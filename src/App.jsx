import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import SiteLayout from './components/SiteLayout.jsx'
const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const TripsPage = lazy(() => import('./pages/TripsPage.jsx'))
const TripPage = lazy(() => import('./pages/TripPage.jsx'))
const DestinationsPage = lazy(() => import('./pages/DestinationsPage.jsx'))
const DestinationPage = lazy(() => import('./pages/DestinationPage.jsx'))
const TripInformationPage = lazy(() => import('./pages/TripInformationPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))
export default function App() { return <Suspense fallback={<div className="app-loading"><span className="loader" />Preparing your journey…</div>}><Routes><Route element={<SiteLayout />}><Route index element={<HomePage />} /><Route path="trips" element={<TripsPage />} /><Route path="trips/:slug" element={<TripPage />} /><Route path="trip-information" element={<TripInformationPage />} /><Route path="destinations" element={<DestinationsPage />} /><Route path="destinations/:slug" element={<DestinationPage />} /><Route path="*" element={<NotFoundPage />} /></Route></Routes></Suspense> }
