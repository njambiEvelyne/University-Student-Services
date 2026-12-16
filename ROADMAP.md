# Kisii University Student Services Portal — Improvement Roadmap

This document outlines the architecture of the **University Student Services** web application and the path for improving, testing, and scaling it cleanly.

---

## Current State Snapshot

- **Stack:** React 19 + Vite 8 + React Router 7 + Vitest
- **Entry & Shell:** `src/main.jsx` mounts `<App />`; `src/App.jsx` composes `PortalShell`, `usePortalState`, and `AppRoutes`
- **Frontend organisation:** five sub-programmes (see `docs/FRONTEND_STRUCTURE.md`)
  1. Portal shell — layout, routes, styles, shared state
  2. Navigation & catalogue — header, sidebar, dashboard cards, config
  3. Service workflows — forms under `src/components/services/`
  4. Request history — `src/components/requests/`
  5. Domain & shared UI — utils, icons, status badge

---

## Frontend Sub-programmes (active)

| Programme | Status | Notes |
|-----------|--------|--------|
| Portal shell | Done | Shell, CSS modules, `usePortalState`, `AppRoutes` |
| Navigation & catalogue | Done | `ROUTES`, navigation config, header/sidebar/dashboard |
| Service workflows | Done (foldered) | Forms live under `components/services/` |
| Request history | Done (modular) | Filters, feedback summary, `RequestListItem` |
| Accessibility polish | In progress | Skip link, focus styles; continue responsive checks |

---

## Improvement Phases

### Phase 1 — Cleanup, Accessibility & Form Validation
**Status:** Complete

### Phase 2 — Automated Testing
**Status:** Complete (Vitest + Testing Library)

### Phase 3 — Routing, Shared State & Persistence
**Status:** Complete

### Phase 4 — Domain & UX Enhancements
**Status:** Largely complete in prior workstreams

- [x] Document-specific pricing and collection fees
- [x] Department time slots and conflict checks for appointments
- [x] ICT search/filter by reference and priority in My Requests
- [x] Feedback average rating summary in request history

### Phase 5 — Backend Integration, Auth & Deployment
**Goal:** Move from a client-side prototype to a multi-user production portal.

- [x] Student authentication (client-side prototype with localStorage session)
- [x] Login page with registration number / email + password sign-in
- [x] Signup page with account creation, password strength meter, and duplicate detection
- [x] Tab switcher between Sign in and Create account
- [x] Auto-login on successful account creation
- [x] Role-based route protection via `ProtectedRoute`
- [x] Sign-out from portal header
- [ ] REST/GraphQL API for persistent submissions
- [ ] Staff/admin status updates for tickets and documents
- [ ] University SSO integration
- [ ] `.env` / `.env.example` for secrets
- [ ] GitHub Actions for lint, test, and build on PRs

---

## Development & Git Workflow

1. Run `git status` and `git diff` to verify only intended files changed.
2. Run `npm run lint`, `npm test`, and `npm run build`.
3. Confirm no secrets or build artefacts are staged.
4. Commit with a clear message and push the feature branch; open a PR into `main`.
