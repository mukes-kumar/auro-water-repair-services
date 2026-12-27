# Auro Water Purifier Services — Owner Setup, Local SEO, GBP & Search Console Guide

This project runs on **React + Vite + TypeScript + Express**. All editable business configuration lives inside `/src/config/siteConfig.ts`, and server-side SEO metadata + `sitemap.xml` are managed in `/serverSeo.ts`.

---

## 1. Missing Business Details to Fill In (`/src/config/siteConfig.ts`)

Currently **none** of your real-world location or contact details are configured. Replace these placeholders honestly before launch:

- **`productionDomain` & `isDomainConfigured: true`**: Your live HTTPS domain (e.g. `https://aurowaterpurifier.com`). Also set `APP_URL` in your hosting environment.
- **`contact`**:
  - `phoneDisplay` & `phoneE164` (e.g. `+91 98765 43210` / `+919876543210`)
  - `whatsappNumber` (digits only with country code, e.g. `919876543210`)
  - `email` (verified business email)
  - `primaryCity` & `primaryState` (your real city/state served)
  - `serviceAreaMode`: `'service-area-only'`, `'storefront'`, or `'hybrid'`
  - `addressLine` & `cityStatePin` (**only** if you have a verified physical office/shop; leave blank if service-area-only)
  - `serviceHours` (e.g. `Mo-Su 09:00-20:00`)
  - `googleMapsEmbedUrl` (official Google Maps embed URL only after verifying your address)
  - Set `contact.isConfigured: true` to unlock consistent NAP display and `LocalBusiness` JSON-LD (which automatically includes `areaServed` strictly from configured service areas).
- **`serviceAreas`**:
  - Replace the three template entries (`primary-city-central`, `primary-city-north`, `primary-city-south`) with **only** real neighbourhoods and pin codes you genuinely serve.
  - Give each real locality unique `waterNotes`, `commonPurifierSetups`, `recommendedServiceIds`, and `travelNote` (avoid duplicate copy or doorway pages).
  - Set `isConfigured: true` on real entries, then add those verified slugs to `ROUTE_SEO_MANIFEST` inside `/serverSeo.ts` (and remove them from `UNCONFIGURED_TEMPLATE_AREAS`) so they become `index, follow` and enter `/sitemap.xml`.
- **`maintenancePlans`, `testimonials`, `teamMembers`, `verifiedStats`, `socialLinks`, `legal`**: Populate with verified, real data only. Never claim official manufacturer authorization unless proven.

---

## 2. Live Booking Backend Configuration

`/server.ts` handles `/api/bookings` and `/api/contact` with Zod validation, rate limiting, and honeypot protection.

- Set `BOOKING_WEBHOOK_URL` to a verified HTTPS webhook endpoint (CRM, Make, Zapier, or Google Apps Script Web App).
- Optionally set `BOOKING_WEBHOOK_SECRET` (sent via `Authorization: Bearer <secret>`).
- Restart the server. Until configured, forms stay transparently in **Demo Mode** with a pre-filled WhatsApp fallback.

---

## 3. Google Business Profile (GBP) Setup Checklist — *Manual Steps*

Complete these directly inside [Google Business Profile](https://business.google.com):

1. **Create or claim the listing** using your exact business name (`Auro Water Purifier Services` — do not stuff keywords or imply official manufacturer affiliation).
2. **Choose the right business type**:
   - If technicians travel to customers' homes and you do **not** receive walk-ins at your address, hide your street address and list yourself as a **Service-Area Business** using only real cities/PIN codes you actually serve (within Google's reasonable driving distance).
   - Only show a street address if staff are present during stated hours with permanent signage.
3. **Select an accurate primary category**: Choose the closest match available in GBP (e.g., *Water purification company*, *Water filter supplier*, or *Appliance repair service* — pick the single most accurate category reflecting your core revenue). Add relevant secondary categories only if truly offered.
4. **Verify your business**: Complete Google's assigned verification method (video verification of tools/vehicle/signage/work area, phone, or postcard). Do not submit fake offices or virtual mailboxes.
5. **Match NAP exactly**: Ensure your Business Name, Phone Number, Website URL, and Service Hours match `/src/config/siteConfig.ts` word-for-word.
6. **Add your real services**: List RO water purifier repair, RO servicing, RO filter replacement, RO membrane replacement, RO installation & uninstallation, RO water leakage repair, RO pump & electrical repair, and maintenance plans. Avoid fabricated prices or brand-authorized claims.
7. **Upload authentic photographs**: Add real, clear photos of:
   - Your technician servicing a wall-mounted or under-sink RO purifier (with customer permission)
   - Genuine service tools, new sealed cartridges, and tidy completed installations
   - Clean logo & cover image (never stock/AI images pretending to be your team or storefront)
8. **Request genuine customer reviews**:
   - After completing a real service visit, share your direct GBP review link via WhatsApp/SMS.
   - Ask customers to mention the actual service performed and their general locality naturally.
   - Never buy reviews, write fake reviews, use employee accounts, or offer discounts/incentives for positive ratings.
   - Reply politely and concisely to every real review.

---

## 4. Google Search Console (GSC) & Local Indexing Checks — *Manual Steps*

Complete these directly inside [Google Search Console](https://search.google.com/search-console):

1. **Add & verify your property**: Add your live domain (prefer a **Domain property** via DNS TXT verification, or **URL-prefix** via HTML meta tag / `analytics.googleSearchConsoleMeta`).
2. **Submit your sitemap**: Go to *Sitemaps* and submit `https://yourdomain.com/sitemap.xml`. Confirm status shows **Success** and matches your real canonical indexable URL count.
3. **Check `robots.txt` & redirects**:
   - Confirm `https://yourdomain.com/robots.txt` is reachable and does not block `/`, `/assets/`, or `/src/assets/`.
   - Confirm legacy paths (`/services/ac-repair`, etc.) return HTTP `301` to the matching water purifier page.
4. **Inspect key URLs**: Use the **URL Inspection Tool** on:
   - `/`
   - Each of the 8 `/services/*` pages
   - `/service-areas` and any **configured** real locality pages
   - Verify *Page is indexed* and canonical matches your live HTTPS domain.
   - Verify parameterized booking URLs (e.g. `/book-service?service=ro-repair`) and unconfigured template pages stay `noindex`.
5. **Validate Structured Data**: Run the live site URLs through Google's **Rich Results Test** to verify `BreadcrumbList`, `FAQPage`, `Article`, and (once configured) `LocalBusiness` JSON-LD parse cleanly with zero errors.
6. **Monitor Local Performance**: Track *Search Results* filtered by local queries (`RO repair in <City>`, `water purifier service in <Locality>`) and *Core Web Vitals* on mobile.

---

## 5. Adding Permanent Blog Articles

- Click **Add Article Draft** on `/blog` to preview drafts locally in your browser (with optional author name and related service).
- Click **Export** on any saved local draft card to copy its formatted JSON entry.
- Paste it into `BLOG_CATALOG` inside `/src/data/blogCatalog.ts` and rebuild/restart — the `/blog/<slug>` route, `<head>` metadata, `Article` JSON-LD, and `/sitemap.xml` all update automatically from that single file.
