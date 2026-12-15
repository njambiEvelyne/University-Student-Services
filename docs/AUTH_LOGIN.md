# Auth and login programme

Client-side student login for the Kisii University Student Services portal.

## Goals

- Clean, calm login screen with solid colours only (no gradients).
- Easy sign-in with registration number or university email.
- Persist a lightweight session in `localStorage` until logout.
- Keep portal routes behind an authenticated session.

## Demo credentials (prototype)

| Field | Value |
|-------|--------|
| Registration number | `IN13/00123/23` |
| Email | `student@kisiiuniversity.ac.ke` |
| Password | `Kisii@2026` |

Any matching identifier above with the password unlocks the portal. This is a frontend prototype until a real university auth API is connected.
