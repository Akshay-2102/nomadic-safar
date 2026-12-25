# NomadicSafr

A static React + Vite travel discovery site. Destination content is loaded in the browser from `public/data/india_destinations.xlsx`; adding or editing a destination does not require React changes.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local URL (usually `http://localhost:5173`). To create and preview the production build:

```bash
npm run build
npm run preview
```

## Manage destination and trip content in Excel

Edit `public/data/india_destinations.xlsx`, keeping the **Destinations**, **Trips**, and **Reviews** worksheets and their header rows unchanged. See [docs/destination-workbook.md](docs/destination-workbook.md) for sheet formats and the add/edit/deactivate guide. The supplied workbook contains seven destinations, seven sample trip plans, and an empty Reviews sheet ready for real guest feedback.

Save the edited workbook in the project at the same path. A local file edit updates local development after refresh. It does **not** update a deployed site by itself: commit and push the changed workbook so Vercel can redeploy it. Vercel sends the workbook with no-store cache headers and the browser fetch also bypasses cache.

## Business settings

Update the real business details in `src/config/business.js` before launch:

- `whatsappPhone`: international digits only, without `+` or spaces.
- `instagramUrl`: the brand’s real Instagram profile URL.
- `siteUrl`: set the `VITE_SITE_URL` environment variable to the production origin, such as `https://your-real-domain`.

These are intentionally blank until supplied. Booking and Instagram links stay inactive when not configured. Set `SITE_URL` in Vercel’s production environment; the build generates the sitemap and robots sitemap URL from the workbook and this domain. Without it, the sitemap uses an explicit placeholder domain. No packages, reviews, prices or contact details are fabricated.

## Images

Starter photography uses remote Unsplash image URLs stored in the workbook and is supplied as sample content. External URLs can change or become unavailable. For a durable launch, replace them with images the business owns or has permission to use, ideally optimized WebP/AVIF images. Keep destination card images near 3:4, hero images near 16:9, and gallery images near 16:9. Broken images fall back to `public/images/landscape-fallback.svg`.

The homepage hero uses a muted, 8.5-second destination montage at `public/videos/india-travel-hero.mp4`, with a still poster at `public/images/home-video-poster.jpg`. It cycles through Kashmir, Udupi, Varanasi, Wayanad, Meghalaya, Spiti Valley and Ladakh, with a matching location label in the lower-right corner of each scene. Udupi and Wayanad use gently animated Pexels photos; the other locations use video clips. Media sources: [Kashmir](https://www.pexels.com/video/35417036/), [Udupi photo](https://www.pexels.com/photo/aerial-view-of-scenic-udupi-tropical-beach-31566902/), [Varanasi](https://www.pexels.com/video/vibrant-life-along-varanasi-ghats-a-scenic-view-37129767/), [Wayanad photo](https://www.pexels.com/photo/irupu-falls-27728559/), [Meghalaya](https://www.pexels.com/video/breathtaking-waterfall-in-meghalaya-india-34199061/), [Spiti Valley](https://www.pexels.com/video/exploring-spiti-valley-s-rugged-terrain-35693753/) and [Ladakh](https://www.pexels.com/video/serene-walk-along-pangong-lake-in-ladakh-35118365/). They are listed as free to use under the [Pexels license](https://www.pexels.com/license/). Pexels media may be replaced with business-owned/licensed assets at any time. The video is not loaded when reduced motion is enabled.

## Deploy on Vercel

Import the project repository in Vercel. The default Vite settings are sufficient: build command `npm run build`, output directory `dist`, install command `npm install`. Set `SITE_URL` and `VITE_SITE_URL` to the real production origin. `vercel.json` contains the React Router fallback and workbook cache headers. The build regenerates the sitemap using active Excel slugs. After adding a custom domain, update the environment values, redeploy, then check the home page and a nested destination URL directly.

## Architecture

- `src/services/destinations.js`: downloads, parses and validates the master workbook with SheetJS.
- `src/pages/`: trip-led home, searchable trip and destination indexes, reusable trip and destination detail routes, and not-found page.
- `src/config/business.js`: business links and workbook/fallback locations.
- `public/data/india_destinations.xlsx`: editable master content.
- `work/create-workbook.mjs`: recreates the initial sample workbook; it is not needed for normal content updates.

This is a static site. Excel content is public client-side data, not a private database. The example trip itineraries in the starter workbook are clearly labelled as samples. Replace them, and fill in current batches, prices, inclusions and exclusions before publishing real offers. Gallery and reviewer images are supplied as image URLs in Excel; upload images to a host or add optimized files to the project, then enter their URLs.
