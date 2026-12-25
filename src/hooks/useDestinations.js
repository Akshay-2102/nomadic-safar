import { useEffect, useState } from 'react'
import { loadTravelData } from '../services/destinations.js'
export function useDestinations() {
  const [state, setState] = useState({ destinations: [], trips: [], reviews: [], travelInformation: [], loading: true, error: '' })
  useEffect(() => {
    let live = true
    loadTravelData().then(({ destinations, trips, reviews, travelInformation }) => { if (live) setState({ destinations, trips, reviews, travelInformation, loading: false, error: '' }) }).catch((error) => { if (live) setState({ destinations: [], trips: [], reviews: [], travelInformation: [], loading: false, error: error.message || 'Unable to load travel data.' }) })
    return () => { live = false }
  }, [])
  return state
}
