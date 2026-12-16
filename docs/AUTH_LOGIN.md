# Auth and login programme

Client-side student login and account creation for the Kisii University Student Services portal.

## Goals

- Clean, calm auth screens with solid colours only (no gradients).
- Sign in with registration number or university email + password.
- Create a new account with full name, registration number, email, and a strong password.
- Tab switcher on both pages so users can move between Sign in and Create account instantly.
- Persist a lightweight session in `localStorage` until logout.
- Keep portal routes behind an authenticated session.
- Auto-login after successful account creation.

## Demo credentials (prototype)

| Field | Value |
|-------|--------|
| Registration number | `IN13/00123/23` |
| Email | `student@kisiiuniversity.ac.ke` |
| Password | `Kisii@2026` |

Any matching identifier above with the password unlocks the portal. This is a frontend prototype until a real university auth API is connected.

## Account storage

Registered accounts are stored in `localStorage` under `ku_registered_accounts_v1` as a JSON array.
Each account has: `fullName`, `registrationNumber`, `email`, `password`, `createdAt`.

> **Note:** Passwords are stored in plain text for this prototype. When connecting a real backend, replace with hashed passwords and a server-side auth endpoint.

## Password rules (signup)

- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one digit

## Key files

| File | Role |
|------|------|
| `src/components/auth/LoginPage.jsx` | Sign-in form |
| `src/components/auth/SignupPage.jsx` | Account creation form |
| `src/components/auth/ProtectedRoute.jsx` | Guards portal routes |
| `src/components/auth/AuthShell.jsx` | Shared page shell (topbar, card, footer) |
| `src/components/auth/PasswordField.jsx` | Password input with show/hide and strength bar |
| `src/context/AuthContext.js` | React context supplying session to the tree |
| `src/context/AuthProvider.jsx` | Provider component |
| `src/hooks/useAuthState.js` | Session state + login/logout actions |
| `src/utils/storage.js` | `verifyLogin`, `registerAccount`, `accountExists`, session helpers |
| `src/utils/seedDemoAccount.js` | Seeds demo credentials on app startup |
