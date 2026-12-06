# Test Plan & Test Case Matrix

- **Author:** Patiphon Aobtom (ปฏิพล อบทม)
- **Target Application:** [patiphon-portfolio.vercel.app](https://patiphon-portfolio.vercel.app) & 3 Embedded Enterprise Live Demos
- **Automation Framework:** Playwright (`@playwright/test`)
- **Environments Tested:** Desktop Chrome (`1280×720`) & Mobile Chrome (`Pixel 5`)

---

## 1. Test Scope & Strategy

| Scope | What is Verified | Test Types |
| :--- | :--- | :--- |
| **Portfolio Core** | Rendering, Thai/English i18n, Project Modal, Mobile layout overflow, Mobile reload scroll reset, Content guardrails | Functional, UI/UX, Responsive, Regression |
| **Smart Welfare Demo** | Auto-login UX, Dynamic date initialization, Slot booking flow, 1-click Staff/Admin role switching, Logout & invalid credential rejection, Anonymization guardrail | E2E Functional, Negative, RBAC, Guardrail |
| **Asset Management Demo** | 6-digit Passcode keypad validation, Admin session persistence, Employee `/dashboard` routing, Restricted wording guardrail | E2E Functional, Negative, Regression, Guardrail |
| **IT Requisition Demo** | Email/password form validation, Role-based dashboard routing, Time-log entry submission, Admin requisition approval | E2E Functional, Negative, Workflow |

---

## 2. Test Case Matrix (19 Automated Cases × 2 Viewports = 38 Runs)

### Suite 1: Portfolio Website (`tests/portfolio.spec.js`)
| ID | Scenario | Type | Expected Result |
| :--- | :--- | :--- | :--- |
| `TC-PORT-01` | Load homepage & verify project ordering | Positive | Hero loads, 3 project cards render, Smart Welfare is Card #1 |
| `TC-PORT-02` | Toggle language TH ↔ EN | Positive | `<html lang>` and CTA labels switch accurately in both directions |
| `TC-PORT-03` | Open & close Project Detail Modal | Positive | Modal opens with correct project title & Live Demo href, closes cleanly |
| `TC-PORT-04` | Reload page with `#hash` in URL | Regression (`BUG-004`) | Scroll position resets to top (`window.scrollY <= 5`) |
| `TC-PORT-05` | Mobile overflow & content guardrail | Responsive / Regression (`BUG-003`) | Zero horizontal overflow (`<= 2px`) and zero restricted terms |

### Suite 2: Smart Welfare Demo (`tests/smart-welfare.spec.js`)
| ID | Scenario | Type | Expected Result |
| :--- | :--- | :--- | :--- |
| `TC-SW-01` | Auto-login to Staff Dashboard & dynamic date | Positive | Opens directly in Staff view; `#booking-date` uses today's date |
| `TC-SW-02` | Book an available facility time slot | Positive (E2E) | Selecting available slot + submit displays confirmation popup |
| `TC-SW-03` | Toggle Staff ↔ Admin via quick-switch button | RBAC / Positive | Navigation tabs and role labels switch cleanly in both directions |
| `TC-SW-04` | Logout & login with invalid credentials | Negative | Returns to Auth screen; invalid login shows `#auth-alert` and blocks entry |
| `TC-SW-05` | Anonymization check | Guardrail | Zero real hospital name or domain leakage anywhere in DOM |

### Suite 3: Asset Management Demo (`tests/asset-demo.spec.js`)
| ID | Scenario | Type | Expected Result |
| :--- | :--- | :--- | :--- |
| `TC-ASSET-01` | Incomplete passcode (< 6 digits) | Negative | Submit button remains disabled until email + 6 digits are entered |
| `TC-ASSET-02` | Admin quick-login & session persistence | Regression (`BUG-002`) | Navigates to `/dashboard` and does not reset session after mount |
| `TC-ASSET-03` | Employee quick-login routing | Regression (`BUG-001`) | Navigates directly to `/dashboard` (never redirects to `/maintenance`) |
| `TC-ASSET-04` | Scope wording guardrail | Guardrail | Zero restricted repair/helpdesk/technician terms in rendered UI |
| `TC-ASSET-05` | Mobile overflow check (Dashboard, Assets, Transfers) | Responsive / Regression (`BUG-006`) | Zero horizontal overflow (`<= 2px`) across all 3 core views |

### Suite 4: IT Requisition & Time-Log Demo (`tests/it-requisition.spec.js`)
| ID | Scenario | Type | Expected Result |
| :--- | :--- | :--- | :--- |
| `TC-IT-01` | Empty fields & malformed email validation | Negative | Inline error messages appear for missing/invalid email and password |
| `TC-IT-02` | Role-based login routing (Admin vs Employee) | Positive / RBAC | Admin lands on `dashboard-admin.html`; Employee lands on `dashboard-employee.html` |
| `TC-IT-03` | Submit new work time-log entry | Positive (E2E) | Submitting valid form appends a new row to the time-log table |
| `TC-IT-04` | Approve pending IT requisition | Positive (E2E) | Clicking Approve updates the row status badge to `อนุมัติแล้ว` |
