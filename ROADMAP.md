# Kisii University Student Services Portal — Improvement Roadmap

This document outlines the current architecture of the **University Student Services** web application and the step-by-step path for improving, testing, and scaling it cleanly.

---

## Current State Snapshot

- **Stack:** React 19 + Vite 8 (`src/main.jsx`, `src/App.jsx`, `src/App.css`, `index.html`)
- **Entry & Shell:** `src/main.jsx` mounts `<App />` into `#root`; `src/App.jsx` manages view switching via `activeService` state (`dashboard` or one of the 5 service forms).
- **Service Modules (`src/components/`):**
  1. `StudentRegistration.jsx` — student details, programme, and year of study with `.trim()` and email regex validation.
  2. `AppointmentBooking.jsx` — department scheduling with `min={today}` (`en-CA` date format) check.
  3. `DocumentRequest.jsx` — academic document selection, integer copy validation, and `KSh 200` per-copy cost calculation.
  4. `ICTSupport.jsx` — issue reporting generating an `ICT-${Date.now()}` reference number with `Pending` status.
  5. `ServiceFeedback.jsx` — category, 1–5 rating, 500-character comment counter, and anonymous toggle.
- **Scripts (`package.json`):** `dev`, `build`, `lint`, `preview`.

---

## Frontend Refresh — Workstreams

The frontend work is divided into four coordinated sub-programmes. Each can be
reviewed independently while preserving the existing React, Vite, router, and
local-storage setup.

1. **Portal structure and navigation**
   - Extract the dashboard, shared navigation, and service catalogue from the
     application shell.
   - Keep route definitions and shared profile/request state in the app shell.
   - Preserve direct URLs, browser navigation, and mobile menu behavior.
2. **Service workflows**
   - Connect document pricing and collection fees to the existing service
     configuration.
   - Use department-specific appointment slots and prevent duplicate bookings.
   - Keep validation and confirmation states consistent across forms.
3. **Request history and service insights**
   - Add useful ICT request search/filter controls to request history.
   - Surface feedback volume and average rating from saved feedback.
   - Keep empty and filtered-empty states clear.
4. **Accessibility, responsive polish, and verification**
   - Improve keyboard access, focus visibility, and small-screen layouts.
   - Add focused UI tests for the changed workflows.
   - Refresh project documentation and verify lint, tests, and production build.

---

## Improvement Phases

### Phase 1 — Cleanup, Accessibility & Form Validation (Quick Wins)
**Goal:** Improve code hygiene, accessibility, and input reliability with zero new dependencies.

- [x] **Remove unused Vite template files:**
  - `src/index.css` (unimported; conflicts with `src/App.css` if loaded)
  - `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`
  - `public/icons.svg`
- [x] **Branding polish:** 
  - Update `<title>` in `index.html` from `university-student-services` to `Kisii University — Student Services Portal`.
  - Replace `public/favicon.svg` with a custom `KU` emblem.
- [x] **Accessibility (`a11y`):**
  - Add matching `htmlFor` and `id` attributes to every `<label>` and form control across all 5 components.
  - Wrap radio button groups (`DocumentRequest.jsx` and `ServiceFeedback.jsx`) in `<fieldset>` and `<legend>`.
- [x] **Consistent validation:**
  - Enforce `.trim()` on text/textarea inputs in `AppointmentBooking.jsx`, `DocumentRequest.jsx`, and `ICTSupport.jsx` so whitespace-only submissions are rejected.
  - Validate student email format in `ICTSupport.jsx` (matching `StudentRegistration.jsx`).
  - In `AppointmentBooking.jsx`, block past times when `appointmentDate === today`.
- [x] **Extended domain validation:**
  - Add registration number format validation across `StudentRegistration.jsx`, `AppointmentBooking.jsx`, and `DocumentRequest.jsx`.
  - Restrict bookings in `AppointmentBooking.jsx` to university office hours and weekdays.

---

### Phase 2 — Automated Testing  
**Goal:** Catch regressions automatically before committing or deploying.

- [x] **Set up Vitest + React Testing Library** and add a `test` script in `package.json`.
- [x] **Add component & logic tests for:**
  - Dashboard navigation and switching between services in `App.jsx`.
  - Required-field and email validation in `StudentRegistration.jsx`.
  - Past-date rejection in `AppointmentBooking.jsx`.
  - Copy count validation and `totalCost` calculation (`copies * 200`) in `DocumentRequest.jsx`.
  - Ticket generation and `Pending` status rendering in `ICTSupport.jsx`.
  - Rating requirement, character counter, and anonymous toggle in `ServiceFeedback.jsx`.

---

### Phase 3 — Routing, Shared State & Persistence
**Goal:** Make navigation browser-friendly and stop losing submissions when navigating or refreshing.

- [x] **URL Routing (`react-router-dom`):**
  - Replace the single `activeService` state switch in `App.jsx` with routes (`/`, `/registration`, `/appointments`, `/documents`, `/ict-support`, `/feedback`, `/requests`) so browser Back/Forward buttons and direct links work.
  - Add quick navigation links in the `<header className="navbar">` and services sidebar.
- [x] **Shared Student Profile Pre-fill:**
  - Store registered student details in `localStorage` (`src/utils/storage.js`) so `registrationNumber` and `email` auto-fill across `AppointmentBooking.jsx`, `DocumentRequest.jsx`, and `ICTSupport.jsx`.
- [x] **Local Persistence & Request History:**
  - Save submitted registrations, appointments, document requests, ICT tickets, and feedback in `localStorage`.
  - Add a **My Service Requests** view (`src/components/MyRequests.jsx`) accessible from the navbar so students can filter and review past submissions.

---

### Phase 4 — Domain & UX Enhancements
**Goal:** Align each service workflow more closely with real university operations.

- [ ] **Academic Document Requests (`DocumentRequest.jsx`):**
  - Support document-specific pricing (e.g., Transcript vs. Completion Letter) and collection fees.
  - Add a simulated payment/receipt reference step (e.g., M-Pesa transaction confirmation).
- [ ] **Appointment Booking (`AppointmentBooking.jsx`):**
  - Replace free-form time input with selectable office time slots per department and conflict checks.
- [ ] **ICT Support (`ICTSupport.jsx`):**
  - Allow searching/filtering saved tickets by reference number and priority (`Low`, `Medium`, `High`).
- [ ] **Feedback Analytics (`ServiceFeedback.jsx`):**
  - Display average satisfaction ratings or summary counts in a feedback overview.

---

### Phase 5 — Backend Integration, Auth & Deployment
**Goal:** Move from a client-side prototype to a multi-user production portal.

- [ ] **Backend & Database:**
  - Connect a REST/GraphQL API (e.g., Node/Express, Django, Supabase, or Firebase) to store submissions persistently.
  - Add a staff/admin view to update ICT ticket and document request statuses (`Pending` → `In Progress` → `Resolved` / `Ready for Collection`).
- [ ] **Authentication:**
  - Integrate university student login (student portal credentials / SSO) and role-based access for staff.
- [ ] **Environment & Security:**
  - Keep all API URLs, keys, and credentials in `.env` (ignored by `.gitignore`) and commit a `.env.example` template only.
- [ ] **CI/CD:**
  - Add a GitHub Actions workflow to run `npm run lint`, tests, and `npm run build` on pull requests.

---

## Development & Git Workflow

For every completed task in this repository:

1. Run `git status` and `git diff` to verify only intended files changed.
2. Run `npm run lint`, relevant tests (`npm test` once configured), and `npm run build`.
3. Confirm no secrets, passwords, API keys, `node_modules/`, or `dist/` files are staged.
4. Stage specific changes (`git add <files>`), commit with a clear message, and push to `origin/main` without force-pushing.
