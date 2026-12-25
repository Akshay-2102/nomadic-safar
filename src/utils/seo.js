import { business } from '../config/business.js'

export function setPageMetadata({ title, description, image, path = '/' }) {
  document.title = title
  const siteUrl = business.siteUrl || window.location.origin
  const canonicalUrl = `${siteUrl}${path}`
  const socialImage = image ? new URL(image, siteUrl).href : undefined
  setMeta('name', 'description', description)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  setMeta('property', 'og:type', 'website')
  setMeta('property', 'og:url', canonicalUrl)
  setMeta('name', 'twitter:card', socialImage ? 'summary_large_image' : 'summary')
  setMeta('name', 'twitter:title', title)
  setMeta('name', 'twitter:description', description)
  if (socialImage) {
    setMeta('property', 'og:image', socialImage)
    setMeta('name', 'twitter:image', socialImage)
  }
  const canonical = document.querySelector('link[rel="canonical"]') || document.createElement('link')
  canonical.rel = 'canonical'
  canonical.href = canonicalUrl
  document.head.appendChild(canonical)
}

export function setJsonLd(id, data) {
  let script = document.querySelector(`script[data-json-ld="${id}"]`)
  if (!script) {
    script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.jsonLd = id
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(data)
}

function setMeta(kind, key, value) {
  let tag = document.querySelector(`meta[${kind}="${key}"]`)
  if (!tag) { tag = document.createElement('meta'); tag.setAttribute(kind, key); document.head.appendChild(tag) }
  tag.content = value || ''
}
