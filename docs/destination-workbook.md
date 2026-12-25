# Destination workbook guide

Master file: `public/data/india_destinations.xlsx`  
Worksheets: `Destinations`, `Trips`, and `Reviews`

Keep a single header row in row 1. Do not rename required columns. Add one destination per row. Slugs are lowercase URL fragments such as `kashmir`; each ID and slug must be unique.

## Columns

| Column | Meaning | Format |
| --- | --- | --- |
| `id` | Stable unique record ID | Text, e.g. `NS008` |
| `slug` | Detail page URL | Lowercase letters and hyphens, e.g. `rann-of-kutch` |
| `name` | Display name | Text |
| `state` | State or union territory | Text |
| `category` | Browse category | Text; use consistent values such as `Mountains`, `Culture`, `Coastal`, `Nature` |
| `shortDescription` | Card and SEO summary | One concise sentence |
| `description` | Destination overview | A few sentences |
| `bestTime` | Seasonal guidance | Text; avoid guarantees and verify current conditions |
| `duration` | Suggested time | Text, e.g. `3–4 days` |
| `highlights` | Main attractions | Separate items with `|` |
| `activities` | Things to do | Separate items with `|` |
| `howToReach` | Transport overview | Text |
| `localFood` | Regional food context | Text |
| `travelTips` | Practical tips | Separate items with `|` |
| `imageUrl` | Main destination image | Absolute `https://` URL |
| `thumbnailUrl` | Card crop | Absolute `https://` URL; falls back to `imageUrl` |
| `galleryImages` | Gallery images | Absolute URLs separated with `|` |
| `imageAlt` | Meaningful image description | Text describing the actual image |
| `featured` | Show on homepage / featured filter | `TRUE` or `FALSE` |
| `isActive` | Include on the site | `TRUE` or `FALSE` |
| `bookingMessage` | Optional row-specific message | Text; reserved for future use |

## Trips worksheet

Add one row per bookable trip concept. A destination can have multiple trip rows. Keep the `destinationSlug` matched to an active destination slug in the Destinations sheet. The site builds a reusable detail page at `/trips/<slug>` for every active row.

| Column | Meaning | Format |
| --- | --- | --- |
| `id` | Stable unique trip ID | Text, unique within Trips |
| `slug` | Trip URL fragment | Lowercase letters and hyphens, unique within Trips |
| `destinationSlug` | Parent destination | Must match an active Destinations `slug` |
| `title` | Trip name shown on cards and detail page | Text |
| `shortDescription` | Trip summary | One or two sentences |
| `tagline` | Optional trip headline | Short editorial phrase |
| `about` | Longer destination / trip overview | Paragraphs; separate paragraphs with a blank line |
| `activityIntro` | Short line above the activities list | Text |
| `duration` | Trip length | e.g. `5 Days / 4 Nights` |
| `departureFrom` | Starting city shown in trip facts | Text, e.g. `Mumbai` |
| `closingNote` | Optional final trip CTA headline | Text |
| `bookingPrompt` | Optional trip CTA supporting text | Text |
| `upcomingBatches` | Confirmed departure date ranges or a status such as `Dates to be announced` | Separate entries with `|`; include the year (e.g. `20th–24th December 2026`) so expired ranges are automatically hidden. Leave blank to keep the trip out of the Upcoming Trips section |
| `price` | Per-person price in INR | Number only; leave blank to show `Price on request` |
| `imageUrl` | Main trip photo | Absolute `https://` URL; can be blank to use destination photo |
| `galleryImages` | Gallery photos | Absolute URLs separated with `|` |
| `imageAlt` | Main image description | Text describing the actual image |
| `itinerary` | Day-by-day schedule | Separate days with `|`; use `Day 1: Title — description` |
| `activities` | Trip highlights / things to do | Separate entries with `|` |
| `perfectFor` | Audience fit | Separate entries with `|` |
| `whyTravelIntro` | Intro line for the “Why travel with us?” section | Text |
| `whyTravelWithUs` | Brand / service reasons | Separate entries with `|` |
| `leaderName` | Confirmed trip leader name | Optional text; leave blank until confirmed |
| `leaderRole` | Leader role, e.g. `Trip Leader` | Optional text |
| `leaderBio` | Short approved leader introduction | Optional text; do not invent qualifications or claims |
| `leaderImageUrl` | Leader photo | Optional absolute `https://` URL; use only with the person's permission |
| `faqs` | Trip-specific questions and answers | Separate entries with `|`; format each as `Question :: Answer` |
| `inclusions` | Included items | Separate entries with `|` |
| `exclusions` | Not included | Separate entries with `|` |
| `bookingMessage` | Optional custom enquiry message | Text |
| `isSample` | Marks the starter/example itinerary | `TRUE` or `FALSE`; set FALSE for verified real details |
| `isActive` | Show this trip on the site | `TRUE` or `FALSE` |

The starter workbook contains example itinerary structures only. It intentionally has no invented prices, batch dates, inclusions or exclusions. Replace sample details and change `isSample` to `FALSE` once you have verified the trip information.

Date ranges in `upcomingBatches` are checked against the current date when the workbook loads. Expired ranges are hidden on trip details, and the homepage shows a trip only while it has at least one parseable future batch date. Undated status labels remain available on trip details. Always include the year for reliable expiry filtering.

## Reviews worksheet

Add one row for each real guest review. Reviews are shown on the matching trip page with the guest’s photo (when supplied), name, feedback and 1–5 star rating. The starter sheet has headers only: add reviews only after receiving permission to publish them.

| Column | Meaning | Format |
| --- | --- | --- |
| `id` | Unique review ID | Text, e.g. `REV001` |
| `tripSlug` | Trip this feedback is about | Must match an active Trips `slug` |
| `name` | Guest name as approved for publication | Text |
| `photoUrl` | Guest profile photo | Optional absolute `https://` URL; otherwise initials are shown |
| `feedback` | Guest's review | Use approved wording |
| `rating` | Guest's rating | Whole number from `1` to `5` |
| `isActive` | Show or hide the review | `TRUE` or `FALSE` |

The photo gallery uses the trip's `galleryImages` cell in the Trips sheet. Add as many image URLs as needed, separated by `|`; visitors can swipe or scroll horizontally and select a photo to enlarge it. Excel stores image references, not the image files themselves. Upload photos to a stable image host (or add optimized files under `public/images/`) and paste their URLs into the workbook.

## Update workflow

1. Download or open the master workbook in Excel or a compatible spreadsheet app.
2. Add or edit destination rows in `Destinations`, trip rows in `Trips`, and real approved guest reviews in `Reviews`. Use unique IDs/slugs. A trip's `destinationSlug` must refer to an active destination; a review's `tripSlug` must refer to an active trip. Set `isActive` to `FALSE` to hide a row without deleting it.
3. Save as `.xlsx`, preserving all worksheet names and headers.
4. Replace the project file at `public/data/india_destinations.xlsx` and refresh the local site to review it.
5. Commit and push the updated workbook to the connected repository; Vercel redeploys the static site.

The site reports a helpful error for a missing workbook, wrong sheet, missing required columns, blank IDs/slugs/names, duplicate IDs or slugs, and active trips linked to missing/inactive destinations. Invalid image URLs resolve to the local visual fallback. Lists accept `|`, newline or semicolon separators.
