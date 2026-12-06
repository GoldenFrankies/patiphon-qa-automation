# QA Bug Reports & Defect Log

Real defects discovered, investigated, resolved, and locked with automated regression tests during development and UAT of the portfolio and demo applications.

---

## BUG-001: Employee Login Incorrectly Redirects to Restricted Route
- **Severity:** High | **Priority:** High | **Status:** Fixed & Verified
- **Environment:** Asset Management Demo (Desktop Chrome & Mobile Chrome)
- **Steps to Reproduce:**
  1. Open `/demos/asset-management/index.html`.
  2. Click the Employee quick-login button (`user@demo.local` / `333333`).
- **Expected Result:** User lands on `/dashboard` showing asset overview.
- **Actual Result:** User was redirected to `/maintenance` route outside the demo's intended scope.
- **Root Cause:** Conditional redirect in `Login.jsx` routed non-admin roles to a legacy path.
- **Resolution:** Unified post-login redirect to `navigate("/dashboard", { replace: true })` for both Admin and Employee roles.
- **Regression Test:** `TC-ASSET-03` in `tests/asset-demo.spec.js`

---

## BUG-002: Admin Session Silently Resets After Login
- **Severity:** High | **Priority:** High | **Status:** Fixed & Verified
- **Environment:** Asset Management Demo (React SPA)
- **Steps to Reproduce:**
  1. Open `/demos/asset-management/index.html`.
  2. Sign in as Admin (`admin@demo.local` / `111111`).
  3. Wait ~1 second on `/dashboard`.
- **Expected Result:** Admin session persists on `/dashboard`.
- **Actual Result:** Auth context `useEffect` overwrote the newly signed-in admin state back to the default state on re-render.
- **Root Cause:** Unchecked initialization effect in `AuthContext.jsx` re-seeded session state without checking an active login session.
- **Resolution:** Guarded initialization logic to preserve active user session in `localStorage` / state.
- **Regression Test:** `TC-ASSET-02` in `tests/asset-demo.spec.js`

---

## BUG-003: Mobile Hero CTA Buttons Cause Horizontal Overflow
- **Severity:** Medium | **Priority:** Medium | **Status:** Fixed & Verified
- **Environment:** Portfolio Website (`390×844` Mobile Viewport)
- **Steps to Reproduce:**
  1. Open `https://patiphon-portfolio.vercel.app` on a mobile viewport (`Pixel 5` / `iPhone 13`).
  2. Observe the Hero CTA button row and horizontal scrollbar.
- **Expected Result:** All CTA buttons wrap cleanly within viewport width with zero horizontal overflow (`scrollWidth <= clientWidth`).
- **Actual Result:** Primary/secondary CTA row exceeded viewport width, creating unwanted horizontal scroll.
- **Root Cause:** Missing responsive `flex-wrap` and tight min-width constraints on `.hero-bottom-row` at narrow breakpoints.
- **Resolution:** Added responsive flex-wrap rules and full-width mobile button sizing in `styles.css`.
- **Regression Test:** `TC-PORT-05` in `tests/portfolio.spec.js`

---

## BUG-004: Mobile Browser Refresh Jumps to Bottom of Page
- **Severity:** Medium | **Priority:** High | **Status:** Fixed & Verified
- **Environment:** Portfolio Website (Mobile Safari / Mobile Chrome)
- **Steps to Reproduce:**
  1. Scroll down to `#contact` or click a section anchor link (`/#contact`).
  2. Refresh the page on mobile.
- **Expected Result:** Page reloads cleanly at the top Hero section (`window.scrollY === 0`).
- **Actual Result:** Browser restored previous scroll position / jumped to bottom after dynamic JS content rendered.
- **Root Cause:** Default browser `history.scrollRestoration = "auto"` combined with stale URL `#hash` and dynamic DOM rendering height shift.
- **Resolution:** Set `history.scrollRestoration = "manual"`, cleared stale hash via `history.replaceState`, and enforced `window.scrollTo(0, 0)` on init and `window.load` in `app.js`.
- **Regression Test:** `TC-PORT-04` in `tests/portfolio.spec.js`

---

## BUG-005: Mobile Approval Table Overflows Card Container Blocking Approve Button
- **Severity:** Medium | **Priority:** High | **Status:** Fixed & Verified (Caught by Playwright!)
- **Environment:** IT Requisition Demo (`approve-requisition.html`, Mobile Chrome `Pixel 5`)
- **Steps to Reproduce:**
  1. Open `/demos/it-requisition/approve-requisition.html` on a mobile viewport (`393×851`).
  2. Attempt to tap the `อนุมัติ` (Approve) button on the first pending row.
- **Expected Result:** Table scrolls cleanly inside `.panel` and the Approve button is tappable on mobile.
- **Actual Result:** `.data-table` overflowed outside `.panel` past the right viewport edge, making the Approve button unreachable during automated mobile E2E testing (`TC-IT-04`).
- **Root Cause:** `.main-content` lacked `min-width: 0` in flex layout and `.panel` lacked `overflow-x: auto`.
- **Resolution:** Added `min-width: 0` to `.main-content` and `overflow-x: auto; -webkit-overflow-scrolling: touch;` to `.panel` in `demos/it-requisition/css/styles.css`.
- **Regression Test:** `TC-IT-04` (`mobile-chrome`) in `tests/it-requisition.spec.js`

---

## BUG-006: Asset Management Demo TopHeader Overlaps Title & Dashboard Overflows on Mobile
- **Severity:** Medium | **Priority:** High | **Status:** Fixed & Verified
- **Environment:** Asset Management Demo (`#/dashboard`, `#/assets`, `#/transfers`, Mobile `390×844`)
- **Steps to Reproduce:**
  1. Open `/demos/asset-management/index.html#/dashboard` on a `390×844` mobile viewport.
  2. Inspect the top header bar and scroll horizontally.
- **Expected Result:** Header fits in a single clean row without overlapping page titles; page has zero horizontal overflow (`scrollWidth <= clientWidth`), and tables scroll horizontally within their container.
- **Actual Result:** Role badge wrapped vertically and overlapped the page heading (`ภาพรวมระบบครุภัณฑ์`), budget-year badge clipped off-screen (`scrollWidth: 434px`), and Dashboard table pushed page width to `620px`.
- **Root Cause:** `.top-header` lacked mobile compaction rules (hiding secondary breadcrumb/budget badge and shortening role badge), and `.dash-panel` grid items lacked `min-width: 0` allowing inner `.table-responsive` to expand the viewport.
- **Resolution:** Updated `TopHeader.jsx` with responsive role label classes and added `@media (max-width: 768px)` layout & table scroll rules in `styles.css`.
- **Regression Test:** `TC-ASSET-05` in `tests/asset-demo.spec.js`
