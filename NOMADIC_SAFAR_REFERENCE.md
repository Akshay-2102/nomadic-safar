# Nomadic Safar Website Reference

Last updated: 18 December 2026

This file is a practical reference for the current Nomadic Safar travel website. Keep it with the project so future website or content changes are easier to manage.

## Website summary

- Built with React, Vite, JavaScript, Tailwind CSS, React Router DOM, SheetJS, Lucide icons, and Framer Motion.
- Static website: no backend or database is required.
- All destinations, trips, package costs, reviews, and common trip rules come from one Excel workbook.
- Website content is loaded from `public/data/india_destinations.xlsx`.
- The site is designed for desktop and mobile screens.

## Current business details

| Item | Current value |
| --- | --- |
| Brand | Nomadic Safar |
| Phone / WhatsApp | +91 96199 62579 |
| Email | thenomadicsafar@gmail.com |
| Instagram | https://www.instagram.com/nomadicsafar/ |
| Facebook | https://www.facebook.com/p/Nomadic-Safar-100094477710248/ |
| Address | Majas Rd, Samarth Nagar, Jogeshwari East, Mumbai, Maharashtra 400060 |

Business settings are stored in `src/config/business.js`.

## Main pages

| Route | Purpose |
| --- | --- |
| `/` | Homepage with hero video, upcoming trips, all trip plans, filters, about, Why Travel With Us, feedback, policy preview, and social links. |
| `/trips` | Full trip directory with search and travel-style filters. |
| `/trips/:slug` | Reusable trip-detail page. Example: `/trips/udupi-escape`. |
| `/destinations` | Destination directory. |
| `/destinations/:slug` | Reusable destination detail page. |
| `/trip-information` | Booking, cancellation, stays, children, ticket, and travel-note information. |

## Trip-detail page order

Every trip uses the same reusable page structure:

1. Image hero with trip title and location.
2. About the trip, duration, departing city, upcoming batches, and package price.
3. What’s in Store activity highlights.
4. Perfect For and Why Travel With Us cards.
5. Day-by-day itinerary.
6. Trip inclusions and exclusions.
7. Before You Book cards: cancellation, stays, child concessions, ticket details, and important notes.
8. Scrollable gallery.
9. Customer feedback.
10. WhatsApp enquiry CTA and related trips.

## Homepage changes already implemented

- Cinematic homepage hero with video and still-image fallback.
- Search field for trips and destinations.
- Animated trust row: 200+ happy customers, Google rating, full itineraries, and budget-friendly trips.
- Upcoming trips appear automatically only when future batch dates exist in Excel.
- All trip plans section with category filters.
- Trip cards show:
  - destination and trip name;
  - short duration such as `5D / 4N`;
  - next upcoming batch;
  - departure city;
  - preferred Mumbai-to-Mumbai 3AC price when that option exists.
- About Nomadic Safar section with a dedicated image and logo badge.
- Why Travel With Us section.
- Feedback carousel with automatic highlighted-card movement.
- Helpful trip-information preview.
- WhatsApp, Instagram, and Facebook quick links.
- Expanded footer with contact details, address, and social links.

## Current trip-detail UI changes

- Package-cost options are displayed as separate highlighted cards.
- Udupi currently displays:
  - Udupi to Udupi: ₹8,499
  - Mumbai to Mumbai (SL): ₹9,799
  - Mumbai to Mumbai (3AC): ₹11,499
- Hampi package options are also available in the workbook.
- Gallery supports multiple photos, horizontal scrolling, gallery buttons, lazy loading, and lightbox view.
- Shared Before You Book content uses visible bullet points rather than plain paragraphs.
- Perfect For is a dark highlighted travel card.
- Why Travel With Us uses a warm brochure-style benefit board with icon cards, dotted dividers, hover effects, and responsive layouts.
- Detail pages include subtle animated backgrounds and respect reduced-motion preferences.

## Master Excel workbook

Workbook path:

`public/data/india_destinations.xlsx`

Do not rename required columns or worksheet names unless the website code is also updated.

### `START HERE`

This is the first sheet to read before editing the workbook. It explains where each content type is managed.

### `Destinations`

One row per destination. It manages destination-level information such as name, state, category, descriptions, destination image data, and active status.

Important columns:

- `id` — unique destination ID.
- `slug` — unique lowercase URL text, for example `udupi`.
- `name`, `state`, `category`.
- `shortDescription`, `description`, `duration`.
- `imageUrl`, `thumbnailUrl`, `galleryImages`, `imageAlt`.
- `featured`, `isActive`.

### `Trips`

One row per saleable trip. This is the main sheet for the trip-detail page.

Important columns:

- `id`, `slug`, `destinationSlug`, `title`.
- `shortDescription`, `tagline`, `about`, `duration`, `departureFrom`.
- `upcomingBatches` — separate multiple dates with `|`.
- `activities` — separate multiple highlights with `|`.
- `perfectFor` — separate items with `|`.
- `whyTravelWithUs` — separate items with `|`. Use `Title — description` to show a heading plus supporting text on the benefit card.
- `leaderName`, `leaderRole`, `leaderBio`, `leaderImageUrl` — optional real trip-leader profile. Leave blank until the leader and photo are confirmed.
- `faqs` — optional trip-specific FAQs. Separate entries with `|`; use `Question :: Answer` for each entry.
- `itinerary` — separate days with `|`. Example: `Day 1: Depart from Mumbai — Day details`.
- `inclusions` and `exclusions` — separate bullet points with `|`.
- `galleryImages` — separate public/local image paths with `|`.
- `imageUrl`, `thumbnailUrl`, `thumbnailFocus`, `imageAlt`.
- `bookingMessage`, `isActive`, `isSample`.

### `Trip Costs`

One row per package-price option. This creates the highlighted price choices on the trip page.

| Column | Meaning |
| --- | --- |
| `id` | Unique price-option ID. |
| `tripSlug` | Must exactly match a trip `slug` from the Trips sheet. |
| `label` | Example: `Mumbai to Mumbai (3AC)`. |
| `subLabel` | Optional short description, such as `3AC train package`. |
| `amount` | Price number only, for example `11499`. Do not type ₹ or commas. |
| `sortOrder` | Display order, starting with 1. |
| `isActive` | Set `TRUE` to show or `FALSE` to hide. |

The home trip card prefers the `Mumbai to Mumbai (3AC)` cost. If it does not exist, it uses another Mumbai-to-Mumbai cost, then the first available option.

### `Trip Information`

This sheet controls information displayed on **every** trip-detail page and on the Trip Information page.

Current shared sections:

1. Booking payment
2. Cancellation policy
3. Stay arrangements
4. Concession for children
5. Ticket availability
6. Travel notes / Keep in Mind

Use `|` to separate every visible bullet point in `content`.

### `Reviews`

One row per approved customer review.

Required fields:

- `id`
- `tripSlug`
- `name`
- `feedback`
- `rating` from 1 to 5
- `isActive`

Optional field:

- `photoUrl` — only use a photo with permission from the customer.

## Adding a new trip

1. Add or confirm the destination in `Destinations`.
2. Add a new row in `Trips`.
3. Use a unique lowercase `slug`, for example `goa-coastal-escape`.
4. Set `destinationSlug` to the matching destination slug.
5. Add trip price options in `Trip Costs`.
6. Add new batch dates in `upcomingBatches` using `|` between dates.
7. Add the itinerary, inclusions, exclusions, gallery image paths, and booking message.
8. Set `isActive` to `TRUE`.
9. Refresh the local website and test `/trips/your-new-trip-slug`.

## Editing dates and expired batches

- Add each batch in the `upcomingBatches` cell separated by `|`.
- The website removes batches whose end date has already passed.
- Use clear month names such as `23–27 December 2026`.
- Remove or replace old date text in Excel when the batch is no longer being sold.

## Image guidance

- Homepage hero poster: approximately 1920 × 900.
- Trip card: approximately 900 × 1200.
- Trip-detail hero: approximately 1600 × 900.
- Gallery: approximately 1600 × 900.
- Use WebP or AVIF where possible.
- Keep images owned by Nomadic Safar or properly licensed.
- Local project images should use paths such as `/images/trips/udupi-cover.jpg`.
- Multiple gallery images must be separated with `|` in Excel.
- Broken images automatically use the fallback image.

## Local development

From the project folder, run:

```bash
npm install
npm run dev
```

Open the localhost URL shown in the terminal, normally `http://localhost:5173`.

For a production check:

```bash
npm run build
npm run preview
```

## Deployment workflow

1. Edit and save `public/data/india_destinations.xlsx`.
2. Test the website locally.
3. Commit the project changes to GitHub.
4. Push to GitHub.
5. Vercel redeploys the site automatically after it is connected to the repository.
6. Check the live homepage and one direct trip URL after deployment.

Important: replacing the Excel file only on your local computer does **not** update the public website. It must be committed and deployed.

## Important project files

| File | Purpose |
| --- | --- |
| `src/pages/HomePage.jsx` | Homepage sections, trip filters, feedback, and policy preview. |
| `src/pages/TripsPage.jsx` | Searchable trip directory. |
| `src/pages/TripPage.jsx` | Reusable detailed trip page. |
| `src/pages/TripInformationPage.jsx` | Shared booking and policy page. |
| `src/services/destinations.js` | Reads, validates, and converts Excel data into website objects. |
| `src/components/TripCard.jsx` | Trip cards used on the homepage and trip directory. |
| `src/components/SiteLayout.jsx` | Navigation, footer, contact information, and mobile WhatsApp button. |
| `src/config/business.js` | Phone, WhatsApp, email, address, and social URLs. |
| `src/styles.css` | Complete responsive UI styling and animations. |
| `public/data/india_destinations.xlsx` | The editable master content workbook. |
| `work/import-pdf-trip-covers.mjs` | Internal script used to create/import the current workbook data. Do not run it after manual Excel edits unless you intend to regenerate the workbook. |

## Notes before public launch

- Replace sample or incomplete trip content before advertising a trip.
- Verify batch dates, price options, inclusions, exclusions, and gallery photos for every trip.
- Add only real, approved customer feedback.
- Set `VITE_SITE_URL` to the final public domain for canonical URLs and sitemap generation.
- Confirm WhatsApp, Instagram, Facebook, email, phone, and direct trip URLs on a mobile phone.
