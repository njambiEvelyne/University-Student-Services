import {
  DEMO_EMAIL,
  DEMO_PASSWORD,
  DEMO_REGISTRATION_NUMBER,
} from './authCredentials'
import { accountExists, registerAccount } from './storage'

/**
 * Seeds the demo prototype account into localStorage on app start
 * if it does not already exist.
 *
 * This ensures the existing demo credentials still work after the
 * accounts system is introduced — users can sign in immediately
 * without having to create an account first.
 *
 * Safe to call multiple times; it only writes if the account is absent.
 */
export function seedDemoAccount() {
  if (!accountExists(DEMO_REGISTRATION_NUMBER, DEMO_EMAIL)) {
    registerAccount({
      fullName: 'Demo Student',
      registrationNumber: DEMO_REGISTRATION_NUMBER,
      email: DEMO_EMAIL,
      password: DEMO_PASSWORD,
    })
  }
}
