# Frontend structure and sub-programmes

The Kisii University Student Services portal frontend is organised into **six
sub-programmes**. Each area owns a slice of `src/` and can evolve with focused
reviews and commits.

## Sub-programmes

| Programme | Responsibility | Primary locations |
|-----------|----------------|-------------------|
| **1. Portal shell** | App shell, routing, layout chrome, global styles | `src/App.jsx`, `src/routes/`, `src/components/layout/`, `src/styles/` |
| **2. Navigation & catalogue** | Header, sidebar, service cards, route catalogue | `src/config/services.js`, `src/config/navigation.js`, `src/config/routes.js`, `src/components/portal/` |
| **3. Service workflows** | Registration, appointments, documents, ICT, feedback forms | `src/components/services/` |
| **4. Request history** | My Requests list, filters, feedback summary | `src/components/requests/`, `src/utils/storage.js` |
| **5. Domain & shared UI** | Pricing/slots config, validation, icons | `src/utils/`, `src/config/`, `src/components/common/` |
| **6. Auth & login** | Login page, signup page, session persistence, protected routes | `src/components/auth/`, `src/context/`, `src/hooks/useAuthState.js`, `src/utils/authCredentials.js`, `src/utils/seedDemoAccount.js`, `src/styles/login.css` |

## Data flow

- **Profile** and **request history** live in React state in the app shell, hydrated from `localStorage` via `usePortalState`.
- Service forms receive `studentProfile`, `onProfileUpdate`, and `onRecordRequest` props from routed pages.
- Configuration for services, departments, document pricing, and time slots stays in `src/config/` and `src/utils/servicesConfig.js` (no UI).
- **Auth session** is stored in `localStorage` under `ku_auth_session_v1` and managed by `useAuthState`. `AuthProvider` supplies it via `AuthContext` to the whole tree. `ProtectedRoute` guards every portal route.
- **Registered accounts** are stored in `localStorage` under `ku_registered_accounts_v1`. `SignupPage` writes new accounts; `verifyLogin` in `storage.js` checks them on sign-in. The demo account is seeded automatically on app startup.

## Conventions

- Route paths are defined once in `src/config/routes.js` and referenced by navigation and `<Routes>`.
- Form pages use the shared `FormPage` layout (back link + constrained width).
- Co-locate component tests next to the component under the same folder.
- Login page renders its own standalone layout (no portal shell chrome).
- Signup page follows the same standalone layout via the shared `AuthShell` component.
- Both pages are linked by an `auth-tabs` switcher at the top of the card.
