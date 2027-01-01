# PKC Timbers & Hardwares — Complete SEO Verification Audit

**Website:** https://pkctimbersandhardwares.netlify.app/  
**Business Location:** Sembanarkoil, Mayiladuthurai District, Tamil Nadu, India  
**Audit Type:** Audit-Only (No project files were modified)  
**Audit Date:** 2027-01-01

---

## A. Executive Summary

The **PKC Timbers & Hardwares** website has a solid technical SEO foundation across all 12 HTML pages:
- **What is already correct:** Every page has a unique `<title>` (49–59 chars), unique `<meta name="description">` (147–161 chars), exact `<link rel="canonical">`, 5 Open Graph tags, valid JSON-LD structured data, a single `<h1>`, 100% `.webp` images with `alt`, `width`, and `height` attributes, `defer` on all `<script>` tags, `preconnect` for Google Fonts, `fetchpriority="high"` preload for the hero image on `index.html`, and clean `robots.txt`, `sitemap.xml`, `_headers`, and `_redirects`.
- **Key gaps identified:** No `@id` linking in JSON-LD schemas; missing `Product` schema on the 5 product detail pages; missing `WebSite` schema on `index.html`; missing `ContactPage` schema on `contact.html`; and `sitemap.xml` `lastmod` dates are static (`2026-10-18`).
- **External verification note:** Live Google Search Console indexing, Rich Results eligibility, and Core Web Vitals (LCP, INP, CLS) were not measured in this local source-code audit and require external testing.

---

## B. Page-by-Page Audit (All 12 HTML Pages)

| Page | Title (len) | Meta Desc (len) | Canonical | Robots Meta | H1 | H2 / H3 | Missing `alt` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `index.html` | 55 chars | 153 chars | ✅ `/` | None (indexable) | 1 | 6 / 5 | 0 |
| `woodworks.html` | 59 chars | 161 chars | ✅ `/woodworks.html` | None (indexable) | 1 | 5 / 4 | 0 |
| `products.html` | 49 chars | 149 chars | ✅ `/products.html` | None (indexable) | 1 | 1 / 0 | 0 |
| `about.html` | 53 chars | 147 chars | ✅ `/about.html` | None (indexable) | 1 | 1 / 4 | 0 |
| `gallery.html` | 54 chars | 150 chars | ✅ `/gallery.html` | None (indexable) | 1 | 1 / 0 | 0 |
| `estimator.html` | 57 chars | 148 chars | ✅ `/estimator.html` | None (indexable) | 1 | 1 / 0 | 0 |
| `contact.html` | 54 chars | 150 chars | ✅ `/contact.html` | None (indexable) | 1 | 1 / 1 | 0 |
| `products/timber-doors.html` | 49 chars | 152 chars | ✅ `/products/timber-doors.html` | None (indexable) | 1 | 1 / 3 | 0 |
| `products/aac-blocks.html` | 54 chars | 155 chars | ✅ `/products/aac-blocks.html` | None (indexable) | 1 | 1 / 1 | 0 |
| `products/roofing-sheets.html` | 58 chars | 149 chars | ✅ `/products/roofing-sheets.html` | None (indexable) | 1 | 1 / 3 | 0 |
| `products/hardware-fittings.html` | 59 chars | 148 chars | ✅ `/products/hardware-fittings.html` | None (indexable) | 1 | 1 / 1 | 0 |
| `products/plumbing-sanitary.html` | 50 chars | 153 chars | ✅ `/products/plumbing-sanitary.html` | None (indexable) | 1 | 1 / 1 | 0 |

All 12 pages target distinct search intents (brand/home, custom woodworks, catalog, 5 product categories, estimator tool, gallery, about, contact).

---

## C. Technical SEO

- **`robots.txt`:** `User-agent: *`, `Allow: /`, `Sitemap: https://pkctimbersandhardwares.netlify.app/sitemap.xml` — **Valid**.
- **`sitemap.xml`:** Contains all 12 canonical URLs with `lastmod` (`2026-10-18`), `changefreq`, and `priority` — **Valid** (update `lastmod` when content changes).
- **`_redirects`:** `/index.html    /    301!` — **Valid**, prevents duplicate root indexing.
- **`_headers`:** Sets `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `Cache-Control` for `/images/*`, `/css/*`, `/js/*`, `/favicon.svg` — **Valid**, no SEO-blocking headers.
- **Accidental `noindex` / `nofollow`:** None found on any page.
- **Broken internal links & assets:** 0 broken internal links or missing local files found across all 12 pages.
- **HTTPS / WWW / HTTP status:** Enforced by Netlify hosting; live HTTP status codes require external verification.

---

## D. Structured Data Audit

All 14 JSON-LD blocks across the 12 pages passed `ConvertFrom-Json` syntax validation:

| Page | Schema `@type` | `@id` Present? | Status |
| :--- | :--- | :---: | :--- |
| `index.html` | `HomeAndConstructionBusiness` | ❌ | Valid, but missing `@id` and `WebSite` schema |
| `contact.html` | `HomeAndConstructionBusiness`, `BreadcrumbList` | ❌ | Valid, but missing `@id` and `ContactPage` schema |
| `woodworks.html` | `Service`, `BreadcrumbList` | ❌ | Valid |
| `about.html`, `gallery.html`, `estimator.html`, `products.html` | `BreadcrumbList` | ❌ | Valid |
| `products/*.html` (5 pages) | `BreadcrumbList` | ❌ | Valid, but missing `Product` schema |

---

## E. Local SEO (Sembanarkoil & Mayiladuthurai)

- **NAP Consistency:** Consistent across `index.html` schema, `contact.html` schema, and `partials/footer.html`:
  - **Name:** `PKC Timbers & Hardwares`
  - **Address:** `1/188 Thiruvalluvar Street, Sembanarkoil, Mayiladuthurai District, Tamil Nadu`
  - **Phone:** `+91 97873 11442` / `+919787311442`
- **Location Targeting:** "Sembanarkoil" and/or "Mayiladuthurai" appear naturally in titles, meta descriptions, `woodworks.html` (including Tamil `நிலை` keyword), `about.html`, `contact.html`, and footer. No keyword stuffing detected.

---

## F. On-Page SEO & Content Quality

- Every page has a clear `<h1>`, relevant product/service details, and WhatsApp/phone CTAs.
- No duplicate content or thin-page issues observed; each product category has its own dedicated page under `/products/`.

---

## G. Image SEO

- **Format:** 100% of `<img>` tags across all 12 pages use `.webp` (with `.png`/`.jpg` originals also present in `images/`).
- **Alt Text:** 0 images missing `alt` attributes.
- **CLS Prevention:** 0 images missing explicit `width` and `height` attributes.
- **Loading:** Hero images omit `loading="lazy"` (and `index.html` preloads `images/woodworks-hero.webp` with `fetchpriority="high"`), while below-the-fold images use `loading="lazy"`.

---

## H. Performance

- **Render-blocking & JS:** All `<script>` tags in `index.html` (`bootstrap.bundle.min.js`, `include.js`, `main.js`, `estimator.js`) use `defer`.
- **Fonts:** Uses `preconnect` to `fonts.googleapis.com` and `fonts.gstatic.com` with `display=swap`.
- **Live Metrics (LCP, INP, CLS):** Not measured in this local source-code audit; run PageSpeed Insights / Lighthouse against `https://pkctimbersandhardwares.netlify.app/`.

---

## I. Critical Issues

**None.** No issues were found that would block crawling, indexing, or rendering.

---

## J. Recommended Improvements (Prioritized)

1. **Add `@id` to `HomeAndConstructionBusiness` schema**
   - **Files:** `index.html`, `contact.html`
   - **Problem:** `HomeAndConstructionBusiness` lacks `@id` (e.g., `"https://pkctimbersandhardwares.netlify.app/#business"`).
   - **Why it matters:** Allows Google to unify the business entity across pages.
   - **Priority:** Medium

2. **Add `Product` schema to the 5 product detail pages**
   - **Files:** `products/timber-doors.html`, `products/aac-blocks.html`, `products/roofing-sheets.html`, `products/hardware-fittings.html`, `products/plumbing-sanitary.html`
   - **Problem:** Only `BreadcrumbList` is present.
   - **Why it matters:** Improves product entity understanding in Google Search.
   - **Priority:** Medium

3. **Add `WebSite` schema to `index.html` and `ContactPage` schema to `contact.html`**
   - **Files:** `index.html`, `contact.html`
   - **Problem:** Missing page-type/site-level schema.
   - **Why it matters:** Completes structured data coverage.
   - **Priority:** Low

4. **Update `sitemap.xml` `lastmod` dates when pages are edited**
   - **File:** `sitemap.xml`
   - **Problem:** All entries currently show `2026-10-18`.
   - **Why it matters:** Signals fresh updates to crawlers.
   - **Priority:** Low

---

## K. Final Scorecard (Based on Verified Source-Code Evidence)

| Category | Score | Notes |
| :--- | :---: | :--- |
| **Technical SEO** | **9.5 / 10** | Clean canonicals, robots.txt, sitemap.xml, 301 redirect, security headers |
| **On-Page SEO** | **9.0 / 10** | Unique titles/descriptions, single H1, clear search intent per page |
| **Local SEO** | **9.5 / 10** | Consistent NAP, Sembanarkoil & Mayiladuthurai targeting, Tamil `நிலை` |
| **Structured Data** | **8.0 / 10** | Valid JSON-LD everywhere; missing `@id` and `Product` schemas |
| **Image SEO** | **9.5 / 10** | 100% WebP, 100% `alt` + `width`/`height`, hero preload |
| **Performance** | **9.0 / 10** | `defer` scripts, font `preconnect`, lazy loading (live CWV unmeasured) |
| **Content Quality** | **9.0 / 10** | Clear, non-repetitive, customer-focused copy with direct CTAs |
| **Overall SEO Readiness** | **9.1 / 10** | Production-ready; minor schema enhancements recommended |
