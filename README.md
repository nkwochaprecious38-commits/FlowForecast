# FlowForecast

AR automation and cash forecasting SaaS. Next.js 15 (App Router), React 19, TypeScript, Tailwind v4, Supabase (Auth, Postgres, RLS, Storage), Stripe payment links, optional Gemini.

## Local setup

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
npm test                     # deterministic AR engine unit tests
npm run typecheck
```

## Environment variables

| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Supabase anon key (safe with RLS) |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical site URL (used for auth redirects, sitemap) |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER` / `_GROWTH` / `_SCALE` | public | Stripe payment links ($47 / $57 / $97) |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Used only by the Stripe webhook to write subscriptions |
| `STRIPE_WEBHOOK_SECRET` | **server only** | Verifies webhook signatures |
| `STRIPE_SECRET_KEY` | server only | Optional, for signature verification helper |
| `GEMINI_API_KEY` | **server only** | Optional. Without it, AI features show a clear "not configured" message |
| `GEMINI_MODEL` | server | Defaults to `gemini-2.5-flash` |

Never commit `.env.local`. Never put server-only values in `NEXT_PUBLIC_*`.

## Database (required once)

1. Supabase dashboard → SQL Editor.
2. Paste `supabase/migrations/0001_init.sql` and run it.

All objects are prefixed `ff_` (tables) / `ff-` (storage bucket) so they coexist with other apps in the same Supabase project. A dedicated project is still recommended: the auth user pool is shared. Until the SQL is run, signed-in users see a "database setup needed" screen.

Auth settings: add `<SITE_URL>/auth/callback` to Supabase → Authentication → URL Configuration → Redirect URLs (needed for password reset).

## Stripe

Plans are sold through Stripe payment links; the app appends `client_reference_id` (user id) and `prefilled_email`. **A redirect back from Stripe never grants access.** Access is granted only by the webhook:

1. Stripe → Developers → Webhooks → add endpoint `<SITE_URL>/api/stripe/webhook`.
2. Events: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `customer.subscription.updated`, `customer.subscription.deleted`.
3. Put the signing secret in `STRIPE_WEBHOOK_SECRET`; set `SUPABASE_SERVICE_ROLE_KEY`.
4. In each payment link, set the after-payment redirect to `<SITE_URL>/app/billing?status=returned`.

Plan is derived from the paid amount (4700 / 5700 / 9700 cents). The "/month" label is an assumption; one-time payments grant 31 days of access.

## Deploying to Hostinger (Node.js)

- Node.js 20+ app. Build command: `npm run build`. Start command: `npm start` (honours `PORT`).
- Set all environment variables above in the Hostinger panel (set `NEXT_PUBLIC_*` before building).
- Point the Stripe webhook and Supabase redirect URL at the production domain.

Vercel also works with no changes.

## Not built (intentionally omitted, not faked)

Supplier portals, payment portal, workflow builder, MCP server, ERP connectors, customer case studies/testimonials. Legal pages are templates and need review by counsel.
