export function formatTripPrice(price) {
  return price == null ? 'Price on request' : new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price)
}

export function formatTripDuration(duration) {
  const match = String(duration || '').match(/(\d+)\s*(?:days?|d)\s*\/\s*(\d+)\s*(?:nights?|n)/i)
  return match ? `${match[1]}D / ${match[2]}N` : duration || 'Duration on request'
}
