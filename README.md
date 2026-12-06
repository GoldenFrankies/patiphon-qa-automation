# Playwright E2E Test Automation & QA Showcase

[![Playwright E2E Tests](https://github.com/GoldenFrankies/patiphon-qa-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/GoldenFrankies/patiphon-qa-automation/actions/workflows/playwright.yml)

End-to-End (E2E) Automated Test Suite, Test Plan, and Real Bug Reports built with **Playwright** to verify the live production [Patiphon Aobtom Portfolio](https://patiphon-portfolio.vercel.app) and its **3 Enterprise Web Demos** across both **Desktop Chrome** and **Mobile Chrome (Pixel 5)**.

---

## Latest Test Run (38/38 Passed)

![Playwright E2E HTML Report — 38/38 Passed](docs/report-preview.png)

---

## Coverage Summary

- **19 Automated Test Cases × 2 Viewports (Desktop + Mobile) = 38 E2E Test Runs (100% Passing)**
- Covers **Positive Flows**, **Negative Validation**, **RBAC Role Switching**, **Mobile Responsive Checks**, **Regression Guards**, and **Content Compliance Guardrails**.

| Spec File | System Under Test | Cases | Key Verification |
| :--- | :--- | :---: | :--- |
| `tests/portfolio.spec.js` | Portfolio Website | 5 | Hero & card order, TH/EN i18n, Modal, Reload scroll-top (`BUG-004`), Mobile overflow (`BUG-003`) |
| `tests/smart-welfare.spec.js` | Smart Welfare Booking Demo | 5 | Auto-login & dynamic date, Slot booking E2E, 1-click Staff/Admin switch, Negative auth, Anonymization |
| `tests/asset-demo.spec.js` | Asset Management Demo | 5 | 6-digit Passcode validation, Admin session (`BUG-002`), Employee routing (`BUG-001`), Scope guardrail, Mobile overflow (`BUG-006`) |
| `tests/it-requisition.spec.js` | IT Requisition & Time-Log Demo | 4 | Empty/invalid email validation, Role-based routing, Time-log submission, Admin approval (`BUG-005` mobile fix) |

---

## QA Documentation

- 📋 **[Test Plan & Test Case Matrix](docs/TEST_PLAN.md)** — Full scope, test strategy, and 19-case matrix.
- 🐛 **[Bug Reports & Defect Log](docs/BUG_REPORTS.md)** — 6 real bugs (`BUG-001` to `BUG-006`) documented with reproduction steps, root causes, fixes, and linked regression tests.

---

## Tech Stack

- **Automation:** Playwright (`@playwright/test`)
- **Language:** JavaScript (Node.js)
- **CI/CD:** GitHub Actions (auto-runs on push, PR, manual trigger, and weekly schedule with HTML report artifacts)
- **Viewports:** Desktop Chrome (`1280×720`) & Mobile Chrome (`Pixel 5`)

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Install Chromium browser binary
npx playwright install chromium

# 3. Run all tests (Desktop + Mobile) against production
npm test

# 4. Open interactive HTML test report
npm run report
```

To test against a local server instead of production:

```bash
BASE_URL=http://localhost:4173 npm test
```

---

**Author:** Patiphon Aobtom (ปฏิพล อบทม)  
Portfolio: [patiphon-portfolio.vercel.app](https://patiphon-portfolio.vercel.app) • LinkedIn: [patiphon-aobtom](https://www.linkedin.com/in/patiphon-aobtom/)
