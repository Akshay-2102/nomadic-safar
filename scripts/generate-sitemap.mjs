import { readFile, writeFile } from 'node:fs/promises'
import * as XLSX from 'xlsx'

const workbook = XLSX.read(await readFile('public/data/india_destinations.xlsx'))
if (!workbook.SheetNames.includes('Destinations')) throw new Error('Cannot build sitemap: the workbook has no Destinations worksheet.')
if (!workbook.SheetNames.includes('Trips')) throw new Error('Cannot build sitemap: the workbook has no Trips worksheet.')
const rows = XLSX.utils.sheet_to_json(workbook.Sheets.Destinations, { defval: '' })
const activeSlugs = rows.filter((row) => row.isActive === true || ['1', 'true', 'yes', 'y'].includes(String(row.isActive).trim().toLowerCase())).map((row) => String(row.slug || '').trim()).filter(Boolean)
const trips = XLSX.utils.sheet_to_json(workbook.Sheets.Trips, { defval: '' })
const activeTripSlugs = trips.filter((row) => row.isActive === true || ['1', 'true', 'yes', 'y'].includes(String(row.isActive).trim().toLowerCase())).map((row) => String(row.slug || '').trim()).filter(Boolean)
const configured = process.env.SITE_URL || process.env.VITE_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || 'your-domain.example'
const base = `https://${configured.replace(/^https?:\/\//, '').replace(/\/$/, '')}`
const urls = ['/', '/trips', '/destinations', ...activeSlugs.map((slug) => `/destinations/${encodeURIComponent(slug)}`), ...activeTripSlugs.map((slug) => `/trips/${encodeURIComponent(slug)}`)]
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((path) => `  <url><loc>${base}${path}</loc></url>`).join('\n')}\n</urlset>\n`
await writeFile('public/sitemap.xml', xml)
await writeFile('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`)
