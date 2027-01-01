# PKC Timbers & Hardwares — Technical SEO & Code Audit Report

**Website:** https://pkctimbersandhardwares.netlify.app/  
**Audit Date:** 2027-01-01  
**Backup Location:** `..\pkc_timbers_hardwares_backup_20270101_180221`

---

## A. Executive Summary

The **PKC Timbers & Hardwares** static website (12 HTML pages, 1 main stylesheet, 6 JavaScript modules, WebP + fallback image assets, and Netlify configuration files) is well-structured, clean, and free of broken internal links or missing local assets.

**Key Findings:**
- **HTML & Technical SEO:** All 12 pages have unique `<title>` tags (49–59 chars), `<meta name="description">` tags (147–161 chars), canonical URLs, 5 Open Graph tags, JSON-LD structured data, a single `<h1>` per page, and 100% `alt`, `width`, `height`, and `.webp` usage on `<img>` elements.
- **JavaScript & UX:** Several genuine logic, accessibility, and performance issues were identified and fixed across all 6 JS files (`estimator.js`, `catalog-filter.js`, `contact.js`, `gallery.js`, `include.js`, `main.js`), including missing units in WhatsApp estimator messages, overlapping `setTimeout` animations on rapid tab switching, missing phone validation and duplicate-submit protection, missing keyboard/arrow-key navigation in the gallery lightbox, unthrottled scroll listeners, and `prefers-reduced-motion` handling in JS.

---

## B. Before vs After

| Area | Before | After |
| :--- | :--- | :--- |
| **Estimator WhatsApp Message** | Sent raw slider numbers (`50`, `10`) without units | Sends formatted values with units (`50 ft`, `10 ft`, `4 openings`) |
| **Estimator Input Handling** | `parseInt` without NaN/range clamping | Clamps inputs within `min`/`max` with fallback defaults |
| **Catalog Filter** | Overlapping `setTimeout` calls on rapid clicks | Per-item timer tracking (`WeakMap`) cancels stale timers + `aria-pressed` |
| **Contact Form** | No phone-number validation or submit lock | Validates 10–15 digit phone numbers, non-empty fields, and 1s submit lock |
| **Gallery Lightbox** | Click-only open; no arrow keys or focus return | `Enter`/`Space` open, `ArrowLeft`/`ArrowRight` navigation, focus restoration |
| **Navbar Scroll Listener** | Mutated DOM classes on every scroll event | `requestAnimationFrame`-throttled, mutates DOM only on state change |
| **Scroll Animations** | Ignored `prefers-reduced-motion` in JS | Respects `prefers-reduced-motion: reduce` and reveals immediately |
| **External `window.open`** | Opened `_blank` without `noopener,noreferrer` | Added `'noopener,noreferrer'` to all WhatsApp `window.open` calls |

---

## C. File-by-File Changes

### 1. `js/estimator.js`
- **Original Problem:** WhatsApp quote message used raw `slider1.value` and `slider2.value` without units; no `Number.isFinite` / range clamping; `window.open` lacked `noopener,noreferrer`.
- **Modification Made:** Added `clampValue()`, guarded `specs[selected]`, used `slider1Bubble.textContent` and `slider2Bubble.textContent` in the WhatsApp message, and added `'noopener,noreferrer'`.
- **Why Necessary:** Ensures commercial quote messages sent to WhatsApp are unambiguous and prevents `NaN` calculations.

### 2. `js/catalog-filter.js`
- **Original Problem:** Rapidly clicking category tabs caused overlapping `setTimeout` callbacks, leaving cards in inconsistent opacity/display states.
- **Modification Made:** Added a `WeakMap` (`itemTimers`) to clear pending timeouts per card before starting a new transition, and updated `aria-pressed` on tab buttons.
- **Why Necessary:** Prevents visual glitches during fast user interaction and improves screen-reader state reporting.

### 3. `js/contact.js`
- **Original Problem:** Form relied solely on basic HTML5 attributes without phone-digit validation or duplicate-submission protection.
- **Modification Made:** Added digit-count validation (10–15 digits), empty-field checks using `setCustomValidity()` / `reportValidity()`, a 1-second `isSubmitting` lock, and `'noopener,noreferrer'`.
- **Why Necessary:** Prevents invalid or duplicate WhatsApp inquiry submissions.

### 4. `js/gallery.js`
- **Original Problem:** `.gallery-item` elements were not keyboard-focusable, had no `ArrowLeft`/`ArrowRight` navigation, and did not restore focus on close.
- **Modification Made:** Added `tabindex="0"` and `role="button"`, `Enter`/`Space` open handlers, `ArrowLeft`/`ArrowRight` cycling, focus movement to `#lightbox-close` on open, and focus restoration on close.
- **Why Necessary:** Ensures full keyboard accessibility for the image gallery.

### 5. `js/include.js`
- **Original Problem:** `handleScroll` ran `classList.add`/`remove` on every scroll event.
- **Modification Made:** Wrapped scroll updates in `requestAnimationFrame` with a `ticking` flag and `wasScrolled` state check.
- **Why Necessary:** Reduces unnecessary main-thread style/DOM work during scrolling.

### 6. `js/main.js`
- **Original Problem:** `IntersectionObserver` ran even when `prefers-reduced-motion: reduce` was enabled; `window.open` lacked `noopener,noreferrer`.
- **Modification Made:** Added `prefers-reduced-motion` check to immediately reveal `.animate-on-scroll` elements, guarded `IntersectionObserver` support, and added `'noopener,noreferrer'`.
- **Why Necessary:** Aligns JS reveal behavior with CSS `prefers-reduced-motion` rules and hardens external links.

*(No HTML files were modified, so `sitemap.xml` `lastmod` dates were preserved as-is.)*

---

## D. SEO Audit (All 12 Pages)

| Page | Title (chars) | Meta Desc (chars) | Canonical | OG Tags | Schema Blocks | H1 Count | Missing `alt` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `index.html` | 55 | 153 | ✅ | 5 | 1 | 1 | 0 |
| `woodworks.html` | 59 | 161 | ✅ | 5 | 2 | 1 | 0 |
| `products.html` | 49 | 149 | ✅ | 5 | 1 | 1 | 0 |
| `about.html` | 53 | 147 | ✅ | 5 | 1 | 1 | 0 |
| `gallery.html` | 54 | 150 | ✅ | 5 | 1 | 1 | 0 |
| `estimator.html` | 57 | 148 | ✅ | 5 | 1 | 1 | 0 |
| `contact.html` | 54 | 150 | ✅ | 5 | 2 | 1 | 0 |
| `products/timber-doors.html` | 49 | 152 | ✅ | 5 | 1 | 1 | 0 |
| `products/aac-blocks.html` | 54 | 155 | ✅ | 5 | 1 | 1 | 0 |
| `products/roofing-sheets.html` | 58 | 149 | ✅ | 5 | 1 | 1 | 0 |
| `products/hardware-fittings.html` | 59 | 148 | ✅ | 5 | 1 | 1 | 0 |
| `products/plumbing-sanitary.html` | 50 | 153 | ✅ | 5 | 1 | 1 | 0 |

- **`robots.txt`:** Allows all crawlers (`Allow: /`) and references `https://pkctimbersandhardwares.netlify.app/sitemap.xml`.
- **`_redirects`:** `301!` redirect from `/index.html` to `/` prevents duplicate root indexing.
- **Internal Links & Assets:** Verified 0 broken internal links or missing local assets across all 12 pages.

---

## E. JavaScript Audit

All 6 JavaScript files (`catalog-filter.js`, `contact.js`, `estimator.js`, `gallery.js`, `include.js`, `main.js`) were validated with `node --check` after final edits and passed with exit code `0`.

---

## F. Performance Audit

- **Images:** 100% of `<img>` tags across all 12 pages use `.webp` format, include explicit `width` and `height` attributes (preventing CLS), and use `loading="lazy"` on below-the-fold images (only hero/above-the-fold images omit `loading="lazy"`).
- **Caching:** `_headers` configures `Cache-Control: public, max-age=604800, must-revalidate` for `/images/*` and `/favicon.svg`, and `max-age=86400` for `/css/*` and `/js/*`.
- **Note:** Live Lighthouse/Core Web Vitals (LCP, INP, CLS) require running against the deployed URL or a local browser session.

---

## G. Security and Accessibility

- **Security Headers (`_headers`):** `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: geolocation=(), microphone=(), camera=()`.
- **External Links:** All `window.open(..., '_blank')` calls in JS now include `'noopener,noreferrer'`.
- **Accessibility:**
  - `css/style.css` includes `@media (prefers-reduced-motion: reduce)` and `js/main.js` now honors it.
  - `js/gallery.js` supports full keyboard navigation (`Tab`, `Enter`/`Space`, `ArrowLeft`/`ArrowRight`, `Escape`) and focus restoration.
  - `js/catalog-filter.js` updates `aria-pressed` on filter buttons.

---

## H. Remaining Issues (Manual / External Verification)

1. **Live Lighthouse / PageSpeed Insights:** Run on `https://pkctimbersandhardwares.netlify.app/` after deploying to measure real-world LCP, INP, and CLS.
2. **Interactive Browser Testing:** Manually test WhatsApp deep-link handoff on mobile/desktop, Bootstrap mobile menu collapse, and visual layout across mobile/tablet/desktop viewports.
3. **Google Search Console:** Submit/re-verify `sitemap.xml` and inspect rich-result eligibility for `application/ld+json` schemas.

---

## I. Final Scorecard (Code & Configuration Inspection)

| Category | Rating | Notes |
| :--- | :---: | :--- |
| **Technical SEO** | **9.5 / 10** | Complete meta, canonical, OG, schema, sitemap, robots, and 301 redirect |
| **Code Quality** | **9.0 / 10** | Clean modular JS; all syntax-checked after fixes |
| **Performance** | **9.0 / 10** | WebP images, explicit dimensions, lazy loading, rAF scroll throttling |
| **Accessibility** | **9.0 / 10** | 100% alt tags, keyboard gallery navigation, reduced-motion support |
| **Security** | **9.0 / 10** | Strong `_headers` policy and `noopener,noreferrer` on `window.open` |
| **Mobile Responsiveness** | **9.0 / 10** | Bootstrap 5 grid & responsive collapse preserved (visual check recommended) |
