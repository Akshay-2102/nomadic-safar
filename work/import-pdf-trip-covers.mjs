import * as XLSX from 'xlsx'
import { readFile, writeFile } from 'node:fs/promises'

const file = 'public/data/india_destinations.xlsx'
const workbook = XLSX.read(await readFile(file))
const destinations = XLSX.utils.sheet_to_json(workbook.Sheets.Destinations, { defval: '' })
const trips = XLSX.utils.sheet_to_json(workbook.Sheets.Trips, { defval: '' })

const cover = (slug) => `/images/trips/${slug === 'spiti-valley' ? 'spiti' : slug}-cover.jpg`
const itineraryNote = 'Detailed day-by-day itinerary is shared on enquiry and will be updated from the official brochure.'
const additions = [
  { id: 'NS009', slug: 'chikmagalur', name: 'Chikmagalur', state: 'Karnataka', category: 'Nature', duration: '5 Days / 4 Nights', departure: 'Mumbai', tagline: 'Coffee land of India', short: 'Coffee country, green hills and waterfall trails in the Western Ghats.' },
  { id: 'NS010', slug: 'kerala', name: 'Kerala', state: 'Kerala', category: 'Nature', duration: '9 Days / 8 Nights', departure: 'Mumbai', tagline: "God's own country", short: 'A long, slow journey through Kerala’s landscapes and coastal culture.' },
  { id: 'NS011', slug: 'ladakh', name: 'Ladakh', state: 'Ladakh', category: 'Mountains', duration: '6 Days / 5 Nights', departure: 'Leh', tagline: 'Land of high passes', short: 'High passes, monasteries, Pangong Lake and a Himalayan bike adventure.' },
  { id: 'NS012', slug: 'madhya-pradesh', name: 'Madhya Pradesh', state: 'Madhya Pradesh', category: 'Wildlife', duration: '7 Days / 6 Nights', departure: 'Mumbai', tagline: 'Heart of India', short: 'A wildlife-focused journey through the heart of India.' },
  { id: 'NS013', slug: 'coorg', name: 'Coorg', state: 'Karnataka', category: 'Nature', duration: '5 Days / 4 Nights', departure: 'Mumbai', tagline: 'Where mist meets mountains', short: 'Coffee estates, waterfalls, misty hills and Western Ghats landscapes.' },
  { id: 'NS014', slug: 'spiti-valley', name: 'Spiti Valley', state: 'Himachal Pradesh', category: 'Mountains', duration: 'Duration on enquiry', departure: 'Mumbai', tagline: 'A Himalayan road journey', short: 'A high-altitude Himalayan journey with Chandratal Lake.' },
]

for (const item of additions) {
  if (!destinations.some((row) => row.slug === item.slug)) {
    destinations.push({
      id: item.id, slug: item.slug, name: item.name, state: item.state, category: item.category,
      shortDescription: item.short, description: `${item.short} ${itineraryNote}`, bestTime: '', duration: item.duration,
      highlights: '', activities: '', howToReach: '', localFood: '', travelTips: '',
      imageUrl: cover(item.slug), thumbnailUrl: cover(item.slug), galleryImages: cover(item.slug), imageAlt: `${item.name} trip cover from Nomadic Safar`, featured: false, isActive: true, bookingMessage: '',
    })
  }
  if (!trips.some((row) => row.slug === `${item.slug}-escape`)) {
    trips.push({
      id: `NS-TRIP-${item.id.slice(-3)}`, slug: `${item.slug}-escape`, destinationSlug: item.slug, title: `${item.name} Escape`, shortDescription: item.short,
      duration: item.duration, upcomingBatches: '', price: '', imageUrl: cover(item.slug), galleryImages: cover(item.slug), imageAlt: `${item.name} trip cover from Nomadic Safar`,
      itinerary: `Day 1: Journey begins — ${itineraryNote}`, inclusions: '', exclusions: '', bookingMessage: '', isSample: false, isActive: true,
      tagline: item.tagline, about: item.short, departureFrom: item.departure, activities: '', perfectFor: '', whyTravelWithUs: '', activityIntro: '', whyTravelIntro: '', closingNote: '', bookingPrompt: '',
    })
  }
}

// Keep the pre-existing Spiti rows aligned with the actual local cover filename.
for (const row of destinations) {
  if (row.slug === 'spiti-valley') {
    row.imageUrl = cover('spiti-valley')
    row.thumbnailUrl = cover('spiti-valley')
    row.galleryImages = cover('spiti-valley')
  }
}
for (const row of trips) {
  if (row.destinationSlug === 'spiti-valley') {
    row.imageUrl = cover('spiti-valley')
    row.thumbnailUrl = cover('spiti-valley')
    row.galleryImages = cover('spiti-valley')
  }
}

const updates = {
  'varanasi-escape': { image: 'varanasi', duration: '6 Days / 5 Nights', departure: 'Mumbai', tagline: "A glimpse into India's soul" },
  'hampi-heritage-trail': { image: 'hampi', duration: '5 Days / 4 Nights', departure: 'Mumbai and Pune', tagline: 'Ancient ruins, golden sunsets and riverside vibes' },
  'kashmir-escape': { image: 'kashmir', duration: '6 Days / 5 Nights', departure: 'Delhi', tagline: 'Land of timeless beauty' },
  'meghalaya-escape': { image: 'meghalaya', duration: '6 Days / 5 Nights', departure: 'Guwahati', tagline: 'Abode of clouds' },
  'udaipur-escape': { image: 'udaipur', duration: '5 Days / 4 Nights', departure: 'Mumbai', tagline: 'Unfold romance and royalty' },
  'udupi-escape': { image: 'udupi', duration: '5 Days / 4 Nights', departure: 'Mumbai', tagline: 'Golden shores, sacred temples and island escapes' },
}
const sharedWhyTravelWithUs = '5+ years of experience — Curating unforgettable trips to offbeat destinations across India.|Expert trip leaders — Friendly, experienced leaders who keep the journey safe and fun.|Handpicked stays — Comfortable, aesthetic stays that enrich the travel experience.|Small group departures — More connection, less chaos.|24×7 on-trip support — Help before, during and after the trip.|Transparent pricing — No hidden charges; know what you pay for.'
for (const row of trips) {
  const update = updates[row.slug]
  if (!row.whyTravelWithUs) row.whyTravelWithUs = sharedWhyTravelWithUs
  if (!row.whyTravelIntro) row.whyTravelIntro = 'Small groups, thoughtful planning and support from departure to return.'
  if (!update) continue
  row.imageUrl = cover(update.image)
  row.galleryImages = cover(update.image)
  row.imageAlt = `${row.destinationSlug} trip cover from Nomadic Safar`
  row.duration = update.duration
  row.departureFrom = update.departure
  row.tagline = update.tagline
  row.upcomingBatches = ''
}

for (const row of destinations) {
  const trip = trips.find((item) => item.destinationSlug === row.slug)
  if (trip?.imageUrl) {
    row.imageUrl = trip.imageUrl
    row.thumbnailUrl = trip.imageUrl
    row.galleryImages = trip.imageUrl
    row.duration = trip.duration
  }
}

const udupi = trips.find((row) => row.slug === 'udupi-escape')
if (udupi) Object.assign(udupi, {
  duration: '5 Days / 4 Nights',
  upcomingBatches: '23–27 December 2026|14–18 January 2027',
  price: 8499,
  priceDetails: 'Udupi to Udupi (own travel): ₹8,499|Mumbai to Mumbai (Sleeper): ₹9,799|Mumbai to Mumbai (3AC): ₹11,499',
  thumbnailUrl: '/images/trips/udupi-cover.jpg',
  thumbnailFocus: 'center 78%',
  about: 'Nestled on the serene coastline of Karnataka, Udupi is more than just a destination; it is an experience waiting to unfold. Its vibrant culture, pristine beaches and spiritual heritage bring together tranquillity and adventure.\n\nFrom the sacred ambience of its ancient temples to sun-kissed shores, Udupi is a chance to slow down, explore hidden gems and enjoy coastal Karnataka at an easy pace.',
  itinerary: 'Day 1: Depart from Mumbai — Board the 11:30 AM sleeper-class train from Mumbai and travel to Udupi with the group. Overnight on the train.|Day 2: Lighthouse, sunset and temples — Arrive in Udupi; early check-in is subject to availability. After breakfast and time to rest, visit Kaup Beach and lighthouse, watch the Arabian Sea sunset, then visit Sri Krishna Matha and Ananteshwara Temple. Dinner, games and stories at the hotel.|Day 3: Island escapade and riverside serenity — Breakfast, then Malpe Beach and a ferry to St. Mary’s Island. Later visit Delta Point (Kodi Bengare), cross Kemmannu Hanging Bridge and finish with sunset kayaking in the Suvarna River backwaters. Dinner at the hotel.|Day 4: Heritage, serenity and departure — Breakfast, visit Hasta Shilpa Kala Heritage Village, have lunch, then explore Mattu Beach before collecting luggage and taking the return train to Mumbai.|Day 5: Back to reality — Arrive in Mumbai at approximately 4:00 PM with memories from the coast.',
  inclusions: 'Mumbai to Udupi travel by Sleeper/3AC train or bus, subject to availability|Udupi to Mumbai travel by Sleeper/3AC train or bus, subject to availability|2 nights accommodation on dual or triple sharing basis|Private transportation by bus throughout the tour|Kayaking charges|2 breakfasts and 2 dinners: Day 2 breakfast and dinner, Day 3 breakfast and dinner, Day 4 breakfast|Necessary permits and entry charges|Trip leader present throughout the tour',
  exclusions: 'Train meals and personal expenses|Early hotel check-in|Expenses of a personal nature|Additional costs due to train delays or cancellations, roadblocks, natural calamities or unforeseen circumstances|Additional accommodation or meal expenses|Anything not mentioned under Trip Inclusions',
  isSample: false,
})

const hampi = trips.find((row) => row.slug === 'hampi-heritage-trail')
if (hampi) Object.assign(hampi, {
  price: 8999,
  priceDetails: 'Hospete to Hospete: ₹8,999|Mumbai to Mumbai (Sleeper): ₹9,999|Mumbai to Mumbai (AC): ₹11,999',
  thumbnailUrl: '/images/trips/hampi-cover.jpg',
  thumbnailFocus: 'center 78%',
  about: 'Hampi is a UNESCO World Heritage Site on the banks of the Tungabhadra River in Karnataka. Once the capital of the Vijayanagara Empire, it brings together monumental temples, giant boulders, sacred hills and a living landscape of history and myth.',
  itinerary: 'Day 1: Journey to Hampi — Depart by train from Mumbai at 9:20 PM. Pune participants board the same train at 1:05 AM.|Day 2: Reach Hospete and Hampi sightseeing — Arrive in Hospet, meet the team and travel to Hampi. Check into the hotel or homestay, then visit Virupaksha Temple, Kadlekalu Ganesha, Krishna Temple, Lakshmi Narasimha, Badavilinga and Hampi Bazaar.|Day 3: Hampi heritage bicycle tour — Take a sunrise trek to Matanga Hill, cycle through the Royal Enclosure, Lotus Mahal, Elephant Stables, Pushkarani, Mahanavami Dibba and Queen’s Bath, then head to Hippie Island, Anjanadri Hill, a coracle ride and Sanapur Lake.|Day 4: Farewell to the coast — See sunrise from Malyavanta Hill, visit Vijaya Vittala Temple and begin the return journey from Hospet railway station.|Day 5: Back to reality — Early-morning arrival back in Mumbai. Scheduled drop-offs: Pune 1:24 AM, Kalyan 4:00 AM, Thane 4:22 AM, Dadar 4:50 AM and CSMT 5:08 AM.',
  isSample: false,
})

const travelInformation = [
  { id: 'INFO-01', section: 'Booking and cancellation', title: 'Booking payment', content: 'A 50% advance payment is required at registration to confirm a booking.|The remaining balance must be paid at least 15 days before the trip. Failure to do so can cancel the booking without refund or transfer.', sortOrder: 1, isActive: true },
  { id: 'INFO-02', section: 'Booking and cancellation', title: 'Cancellation policy', content: 'The initial registration amount is non-refundable.|Out of the second and final instalment paid: 25% cancellation fee for cancellation 45 to 30 days before the trip; 50% for cancellation 29 to 15 days before the trip; 75% for cancellation 14 to 7 days before the trip.|You are not eligible for a refund if you do not show up on the departure day within the provided timeline.|The balance payment must be cleared at least 15 days before the trip. Failure to do so will result in cancellation without refund or transfer.', sortOrder: 2, isActive: true },
  { id: 'INFO-03', section: 'Stays and children', title: 'Stay arrangements', content: 'Stays are provided on a double or triple-sharing basis.|When rooms are limited, triple or quad sharing may be provided. Please ask about availability.|A separate room carries an additional charge of 30% of the tour price.', sortOrder: 3, isActive: true },
  { id: 'INFO-04', section: 'Stays and children', title: 'Concession for children', content: 'Children below 2 years can travel free.|Children aged 2 to 4 years receive a 33% concession on the trip cost.|For children aged 5 to 10: trips priced ₹0–₹12,001 receive ₹2,001 off; ₹12,002–₹21,001 receive ₹4,001 off; trips above ₹21,001 receive ₹5,000 off.', sortOrder: 4, isActive: true },
  { id: 'INFO-05', section: 'Train tickets', title: 'Ticket availability', content: 'Train tickets are included only where the selected package says so and are booked when confirmed seats are available.|RAC or waiting-list tickets are booked only with the participant’s permission.|Train bookings usually open two months before departure. Late bookings can be RAC or waitlisted.|If confirmed seats are unavailable, an agent booking may be possible at an additional cost; confirm the total before proceeding.|No commission is charged on tickets Nomadic Safar books. Guests may also book their own tickets.', sortOrder: 5, isActive: true },
  { id: 'INFO-06', section: 'Important notes', title: 'Travel notes', content: 'This is a backpacking trip on a decent-comfort basis, not a luxury trip.|Follow the tour programme. Unused services, late joining or early leaving are not refundable.|The itinerary may change according to circumstances and the trip manager’s judgement.|Extra hotel or service-provider charges for special requests such as early check-in, late check-out or room views are the guest’s responsibility.|Train meals are not included in the package.|Do not carry or wear valuables, ornaments or jewellery. The organisers are not responsible for loss or theft of valuables.|Nomadic Safar is not responsible if a sightseeing plan or activity is cancelled because of natural calamities or man-made incidents.|Remote locations can sometimes limit available services. We request your understanding and cooperation in these situations.|Train ticket bookings usually start two months before departure. Late bookings may be RAC or waitlisted.|Check ticket status with us at the time of booking. If confirmed seats are unavailable, an extra amount may be required according to availability.|No payment is transferable to another trip or trek, and no credit notes are issued.|Costs arising from events beyond control, including transport cancellation, roadblocks, breakdowns or natural calamities, are borne by the guest.|Smoking, alcohol, drugs and intoxication are strictly prohibited.', sortOrder: 6, isActive: true },
]

// One row equals one booking option. Add three rows when a trip has Own Travel, Sleeper and 3AC prices.
// The website groups these rows automatically on the matching trip detail page.
const tripCosts = [
  { id: 'UDUPI-01', tripSlug: 'udupi-escape', label: 'Udupi to Udupi', subLabel: 'Own travel to Udupi', amount: 8499, sortOrder: 1, isActive: true },
  { id: 'UDUPI-02', tripSlug: 'udupi-escape', label: 'Mumbai to Mumbai (SL)', subLabel: 'Sleeper train package', amount: 9799, sortOrder: 2, isActive: true },
  { id: 'UDUPI-03', tripSlug: 'udupi-escape', label: 'Mumbai to Mumbai (3AC)', subLabel: '3AC train package', amount: 11499, sortOrder: 3, isActive: true },
  { id: 'HAMPI-01', tripSlug: 'hampi-heritage-trail', label: 'Hospete to Hospete', subLabel: 'Own travel to Hospete', amount: 8999, sortOrder: 1, isActive: true },
  { id: 'HAMPI-02', tripSlug: 'hampi-heritage-trail', label: 'Mumbai to Mumbai (SL)', subLabel: 'Sleeper train package', amount: 9999, sortOrder: 2, isActive: true },
  { id: 'HAMPI-03', tripSlug: 'hampi-heritage-trail', label: 'Mumbai to Mumbai (AC)', subLabel: 'AC train package', amount: 11999, sortOrder: 3, isActive: true },
]

const startHere = [
  { Section: 'How to update trips', What_to_edit: 'Destinations', What_it_controls: 'Destination name, state, category and shared destination image data.', Format_and_example: 'One row per destination. Keep id and slug unique. Slug example: udupi.' },
  { Section: 'How to update trips', What_to_edit: 'Trips', What_it_controls: 'Trip title, about copy, duration, batches, itinerary, inclusions, exclusions, gallery and booking content.', Format_and_example: 'One row per trip. Use | to separate list items. Itinerary example: Day 1: Depart from Mumbai — Details for the day.' },
  { Section: 'How to update prices', What_to_edit: 'Trip Costs', What_it_controls: 'The highlighted package-cost cards on each trip page and the starting price on cards.', Format_and_example: 'One row per option. Example: tripSlug udupi-escape, label Mumbai to Mumbai (SL), amount 9799.' },
  { Section: 'How to update shared policies', What_to_edit: 'Trip Information', What_it_controls: 'Cancellation policy, stay, children, train-ticket and other notes shown on every trip page.', Format_and_example: 'One row per section. Use | to separate bullet points. Set isActive to FALSE to hide it.' },
  { Section: 'How to update reviews', What_to_edit: 'Reviews', What_it_controls: 'Customer feedback cards on the matching trip page.', Format_and_example: 'One row per approved review. Use a public photo URL only when you have permission to use it.' },
  { Section: 'Publish updates', What_to_edit: 'Website deployment', What_it_controls: 'The live website.', Format_and_example: 'Save this workbook, commit it to GitHub and deploy. Replacing the file only on your laptop does not update the live site.' },
]

const allHeaders = (rows) => [...new Set(rows.flatMap((row) => Object.keys(row)))]
workbook.Sheets.Destinations = XLSX.utils.json_to_sheet(destinations, { header: allHeaders(destinations) })
workbook.Sheets.Trips = XLSX.utils.json_to_sheet(trips, { header: allHeaders(trips) })
workbook.Sheets['Trip Information'] = XLSX.utils.json_to_sheet(travelInformation, { header: allHeaders(travelInformation) })
workbook.Sheets['Trip Costs'] = XLSX.utils.json_to_sheet(tripCosts, { header: allHeaders(tripCosts) })
workbook.Sheets['START HERE'] = XLSX.utils.json_to_sheet(startHere, { header: allHeaders(startHere) })
if (!workbook.SheetNames.includes('Trip Information')) workbook.SheetNames.push('Trip Information')
if (!workbook.SheetNames.includes('Trip Costs')) workbook.SheetNames.push('Trip Costs')
if (!workbook.SheetNames.includes('START HERE')) workbook.SheetNames.push('START HERE')
for (const sheet of ['Destinations', 'Trips']) {
  const headers = XLSX.utils.sheet_to_json(workbook.Sheets[sheet], { header: 1 })[0]
  workbook.Sheets[sheet]['!cols'] = headers.map((name) => ({ wch: Math.min(46, Math.max(14, String(name).length + 3)) }))
}
workbook.Sheets['Trip Information']['!cols'] = allHeaders(travelInformation).map((name) => ({ wch: Math.min(90, Math.max(14, String(name).length + 3)) }))
workbook.Sheets['Trip Costs']['!cols'] = [{ wch: 15 }, { wch: 26 }, { wch: 30 }, { wch: 30 }, { wch: 14 }, { wch: 12 }, { wch: 12 }]
workbook.Sheets['START HERE']['!cols'] = [{ wch: 25 }, { wch: 23 }, { wch: 52 }, { wch: 88 }]
await writeFile(file, XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' }))
