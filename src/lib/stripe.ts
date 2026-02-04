
import Stripe from 'stripe'

// Safe initialization: If env var is missing (e.g. dev/preview), use a dummy key to prevent crash.
// Buttons will fail gracefully or do nothing, but UI will render.
const STRIPE_KEY = process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder_for_ui_preview'

export const stripe = new Stripe(STRIPE_KEY, {
    apiVersion: '2025-01-27.acacia',
    typescript: true,
})
