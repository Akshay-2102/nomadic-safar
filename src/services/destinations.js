import { dataPath } from '../config/business.js'

const destinationColumns = ['id','slug','name','state','category','shortDescription','description','imageUrl','isActive']
const tripColumns = ['id','slug','destinationSlug','title','shortDescription','duration','imageUrl','isActive']
const reviewColumns = ['id','tripSlug','name','feedback','rating','isActive']
const informationColumns = ['id','section','title','content','sortOrder','isActive']
const tripCostColumns = ['id','tripSlug','label','subLabel','amount','sortOrder','isActive']

export async function loadTravelData() {
  const response = await fetch(dataPath, { cache: 'no-store' })
  if (!response.ok) throw new Error(`Could not load the travel workbook (HTTP ${response.status}).`)
  const XLSX = await import('xlsx')
  let workbook
  try { workbook = XLSX.read(await response.arrayBuffer(), { type: 'array', cellDates: true }) }
  catch { throw new Error('The travel file is not a valid Excel workbook. Replace it with the supplied master file.') }
  for (const sheet of ['Destinations', 'Trips', 'Reviews']) {
    if (!workbook.SheetNames.includes(sheet)) throw new Error(`The workbook must contain a sheet named “${sheet}”.`)
  }
  const destinations = parseDestinations(XLSX.utils.sheet_to_json(workbook.Sheets.Destinations, { defval: '' }))
  const activeDestinations = new Map(destinations.map((destination) => [destination.slug, destination]))
  const trips = parseTrips(XLSX.utils.sheet_to_json(workbook.Sheets.Trips, { defval: '' }), activeDestinations, XLSX)
  const reviews = parseReviews(XLSX.utils.sheet_to_json(workbook.Sheets.Reviews, { defval: '' }), trips)
  const travelInformation = workbook.SheetNames.includes('Trip Information')
    ? parseTravelInformation(XLSX.utils.sheet_to_json(workbook.Sheets['Trip Information'], { defval: '' }))
    : []
  const tripCosts = workbook.SheetNames.includes('Trip Costs')
    ? parseTripCosts(XLSX.utils.sheet_to_json(workbook.Sheets['Trip Costs'], { defval: '' }), trips)
    : []
  const costsByTrip = new Map()
  for (const cost of tripCosts) costsByTrip.set(cost.tripSlug, [...(costsByTrip.get(cost.tripSlug) || []), cost])
  const reviewsByTrip = new Map()
  for (const review of reviews) reviewsByTrip.set(review.tripSlug, [...(reviewsByTrip.get(review.tripSlug) || []), review])
  for (const trip of trips) {
    trip.reviews = reviewsByTrip.get(trip.slug) || []
    trip.costOptions = costsByTrip.get(trip.slug) || []
  }
  return { destinations, trips, reviews, travelInformation }
}

function parseTripCosts(rows, activeTrips) {
  if (!rows.length) return []
  validateColumns(rows, tripCostColumns, 'Trip Costs')
  const tripSlugs = new Set(activeTrips.map((trip) => trip.slug)), ids = new Set()
  return rows.map((row, index) => {
    if (!bool(row.isActive)) return null
    const id = value(row.id), tripSlug = value(row.tripSlug).toLowerCase(), label = value(row.label), amount = Number(row.amount)
    if (!id || !tripSlug || !label || !Number.isFinite(amount) || amount <= 0) throw new Error(`Trip Costs row ${index + 2} needs an id, tripSlug, label and a positive amount.`)
    if (ids.has(id)) throw new Error(`Duplicate Trip Costs id “${id}” in row ${index + 2}.`)
    if (!tripSlugs.has(tripSlug)) throw new Error(`Trip Costs row ${index + 2} points to an unknown or inactive trip “${tripSlug}”.`)
    ids.add(id)
    return { id, tripSlug, label, subLabel: value(row.subLabel), amount, sortOrder: Number(row.sortOrder) || index + 1 }
  }).filter(Boolean).sort((a, b) => a.sortOrder - b.sortOrder)
}

function parseDestinations(rows) {
  validateColumns(rows, destinationColumns, 'Destinations')
  const ids = new Set(), slugs = new Set()
  return rows.map((row, index) => {
    const id = value(row.id), slug = value(row.slug).toLowerCase(), name = value(row.name)
    requireIdentity({ id, slug, name }, index, ids, slugs, 'destination')
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Destinations row ${index + 2} has an invalid slug. Use lowercase letters, numbers and single hyphens.`)
    return { ...row, id, slug, name, state: value(row.state), category: value(row.category), shortDescription: value(row.shortDescription), description: value(row.description), imageUrl: safeImage(value(row.imageUrl)), thumbnailUrl: safeImage(value(row.thumbnailUrl)) || safeImage(value(row.imageUrl)), imageAlt: value(row.imageAlt) || `${name} landscape`, bestTime: value(row.bestTime), duration: value(row.duration), howToReach: value(row.howToReach), localFood: value(row.localFood), highlights: list(row.highlights), activities: list(row.activities), travelTips: list(row.travelTips), galleryImages: list(row.galleryImages).map(safeImage).filter(Boolean), featured: bool(row.featured), isActive: bool(row.isActive), bookingMessage: value(row.bookingMessage) }
  }).filter((destination) => destination.isActive)
}

function parseTrips(rows, activeDestinations, XLSX) {
  validateColumns(rows, tripColumns, 'Trips')
  const ids = new Set(), slugs = new Set()
  return rows.map((row, index) => {
    const id = value(row.id), slug = value(row.slug).toLowerCase(), title = value(row.title), destinationSlug = value(row.destinationSlug).toLowerCase()
    requireIdentity({ id, slug, name: title }, index, ids, slugs, 'trip')
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Trips row ${index + 2} has an invalid slug. Use lowercase letters, numbers and single hyphens.`)
    const destination = activeDestinations.get(destinationSlug)
    if (!destination) {
      if (bool(row.isActive)) throw new Error(`Trips row ${index + 2} points to an unknown or inactive destination “${destinationSlug}”.`)
      return null
    }
    const imageUrl = safeImage(value(row.imageUrl)) || destination.imageUrl
    const priceValue = Number(row.price)
    const upcomingBatches = splitList(row.upcomingBatches).map((batch) => formatBatch(batch, XLSX)).filter((batch) => batch && isUpcomingBatch(batch))
    return {
      ...row, id, slug, title, destinationSlug, destination,
      shortDescription: value(row.shortDescription) || destination.shortDescription,
      duration: value(row.duration) || destination.duration,
      tagline: value(row.tagline), about: value(row.about), activityIntro: value(row.activityIntro), activities: list(row.activities), perfectFor: list(row.perfectFor), whyTravelIntro: value(row.whyTravelIntro), whyTravelWithUs: list(row.whyTravelWithUs), departureFrom: value(row.departureFrom), closingNote: value(row.closingNote), bookingPrompt: value(row.bookingPrompt),
      leaderName: value(row.leaderName), leaderRole: value(row.leaderRole), leaderBio: value(row.leaderBio), leaderImageUrl: safeImage(value(row.leaderImageUrl)), faqs: parseFaqs(row.faqs),
      upcomingBatches, hasUpcomingBatchDates: upcomingBatches.some((batch) => Boolean(parseBatchEndDate(batch))),
      price: Number.isFinite(priceValue) && priceValue > 0 ? priceValue : null, priceDetails: list(row.priceDetails),
      imageUrl, thumbnailUrl: safeImage(value(row.thumbnailUrl)) || imageUrl, thumbnailFocus: value(row.thumbnailFocus) || 'center 72%', imageAlt: value(row.imageAlt) || destination.imageAlt,
      galleryImages: (list(row.galleryImages).length ? list(row.galleryImages) : destination.galleryImages).map(safeImage).filter(Boolean),
      itinerary: parseItinerary(row.itinerary), inclusions: list(row.inclusions), exclusions: list(row.exclusions),
      isSample: bool(row.isSample), isActive: bool(row.isActive), bookingMessage: value(row.bookingMessage),
    }
  }).filter((trip) => trip && trip.isActive)
}

function parseTravelInformation(rows) {
  if (!rows.length) return []
  validateColumns(rows, informationColumns, 'Trip Information')
  const ids = new Set()
  return rows.map((row, index) => {
    if (!bool(row.isActive)) return null
    const id = value(row.id), title = value(row.title), section = value(row.section)
    if (!id || !title || !section || !value(row.content)) throw new Error(`Trip Information row ${index + 2} needs an id, section, title and content.`)
    if (ids.has(id)) throw new Error(`Duplicate Trip Information id “${id}” in row ${index + 2}.`)
    ids.add(id)
    return { id, section, title, content: list(row.content), sortOrder: Number(row.sortOrder) || index + 1 }
  }).filter(Boolean).sort((a, b) => a.sortOrder - b.sortOrder)
}

function parseReviews(rows, activeTrips) {
  validateColumns(rows, reviewColumns, 'Reviews')
  const tripsBySlug = new Map(activeTrips.map((trip) => [trip.slug, trip]))
  const ids = new Set()
  return rows.map((row, index) => {
    const id = value(row.id), tripSlug = value(row.tripSlug).toLowerCase()
    if (!bool(row.isActive)) return null
    if (!id || !tripSlug || !value(row.name) || !value(row.feedback)) throw new Error(`The active review in Reviews row ${index + 2} needs an id, tripSlug, name, and feedback.`)
    if (ids.has(id)) throw new Error(`Duplicate review id “${id}” in row ${index + 2}.`)
    ids.add(id)
    if (!tripsBySlug.has(tripSlug)) throw new Error(`Reviews row ${index + 2} points to an unknown or inactive trip “${tripSlug}”.`)
    const rating = Number(row.rating)
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw new Error(`Reviews row ${index + 2} needs a whole-number rating from 1 to 5.`)
    return { id, tripSlug, name: value(row.name), feedback: value(row.feedback), rating, photoUrl: safeImage(value(row.photoUrl)), isActive: true }
  }).filter(Boolean)
}

function validateColumns(rows, required, sheetName) {
  if (!rows.length) return
  const columns = Object.keys(rows[0]), missing = required.filter((column) => !columns.includes(column))
  if (missing.length) throw new Error(`The ${sheetName} sheet is missing required columns: ${missing.join(', ')}.`)
}
function requireIdentity({ id, slug, name }, index, ids, slugs, kind) {
  if (!id || !slug || !name) throw new Error(`The ${kind} row ${index + 2} needs an id, slug, and name.`)
  if (ids.has(id)) throw new Error(`Duplicate ${kind} id “${id}” in row ${index + 2}.`)
  if (slugs.has(slug)) throw new Error(`Duplicate ${kind} slug “${slug}” in row ${index + 2}.`)
  ids.add(id); slugs.add(slug)
}
function parseItinerary(input) {
  return list(input).map((entry, index) => {
    const match = entry.match(/^(?:Day\s*)?(\d+)\s*[:\-–|]\s*(.+)$/i)
    const day = match ? Number(match[1]) : index + 1
    const rest = match ? match[2] : entry
    const [title, ...description] = rest.split(/\s+[—–]\s+/)
    return { day, label: `Day ${day}`, title: title.trim(), description: description.join(' — ').trim() }
  })
}
function parseFaqs(input) {
  return list(input).map((entry) => {
    const [question, ...answer] = entry.split(/\s*::\s*/)
    return { question: question.trim(), answer: answer.join('::').trim() }
  }).filter((item) => item.question && item.answer)
}
function value(input) { return String(input ?? '').trim() }
function bool(input) { return input === true || ['true','yes','1','y'].includes(value(input).toLowerCase()) }
function list(input) { return (Array.isArray(input) ? input : value(input).split(/[|\n;]/)).map(value).filter(Boolean) }
function splitList(input) { return (Array.isArray(input) ? input : value(input).split(/[|\n;]/)).filter((entry) => entry !== '' && entry != null) }
function formatBatch(input, XLSX) {
  let date = input
  if (typeof input === 'number' && input > 20000 && input < 80000) {
    const parts = XLSX.SSF.parse_date_code(input)
    if (parts) date = new Date(Date.UTC(parts.y, parts.m - 1, parts.d))
  }
  if (date instanceof Date && !Number.isNaN(date.valueOf())) return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date)
  return expandMonthNames(value(input))
}
function expandMonthNames(input) {
  return input.replace(/\b(Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\b/gi, (month) => ({ jan:'January',feb:'February',mar:'March',apr:'April',jun:'June',jul:'July',aug:'August',sep:'September',sept:'September',oct:'October',nov:'November',dec:'December' })[month.toLowerCase()])
}
function isUpcomingBatch(batch) {
  const endDate = parseBatchEndDate(batch)
  if (!endDate) return true
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  endDate.setHours(23, 59, 59, 999)
  return endDate >= today
}
function parseBatchEndDate(batch) {
  const match = batch.match(/\b(?:\d{1,2}(?:st|nd|rd|th)?\s*[-–—]\s*)?(\d{1,2})(?:st|nd|rd|th)?\s*(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\b(?:[\s,]+(\d{4}))?/i)
  if (!match) return null
  const months = { jan:0,january:0,feb:1,february:1,mar:2,march:2,apr:3,april:3,may:4,jun:5,june:5,jul:6,july:6,aug:7,august:7,sep:8,sept:8,september:8,oct:9,october:9,nov:10,november:10,dec:11,december:11 }
  const day = Number(match[1]), month = months[match[2].toLowerCase()], year = Number(match[3] || new Date().getFullYear())
  const endDate = new Date(year, month, day), today = new Date()
  if (endDate.getFullYear() !== year || endDate.getMonth() !== month || endDate.getDate() !== day) return null
  return endDate
}
function safeImage(input) {
  if (!input) return ''
  try { const url = new URL(input, window.location.origin); return ['http:','https:'].includes(url.protocol) ? input : '' }
  catch { return '' }
}
