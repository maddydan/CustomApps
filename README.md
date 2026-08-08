# Therapist booking MVP

A mobile-first Next.js scaffold for a therapist landing page, patient booking flow, and small therapist admin area. This first phase is UI and architecture only: Supabase, Stripe, and Resend are deliberately not connected yet.

The placeholder brand and content (`Willow & Mind Therapy`, Maya Bennett, and all example bookings) are fictional and should be replaced before launch.

## Current scope

- Public therapist landing page at `/`
- Booking form shell at `/book`
- Booking confirmation shell at `/booking/success`
- Therapist sign-in shell at `/admin`
- Upcoming booking preview at `/admin/bookings`
- General availability preview at `/admin/availability`
- Mobile-first public and admin layouts
- Strict TypeScript, Tailwind CSS v4, and shadcn/ui primitives

Not implemented: authentication, database persistence, availability calculation, double-booking protection, Stripe Checkout, webhooks, transactional email, or production patient-data handling.

## Stack

- Next.js 16.3.0 with the App Router (latest stable resolved when scaffolded)
- React 19 and strict TypeScript
- Tailwind CSS v4
- shadcn/ui
- pnpm
- Planned: Supabase PostgreSQL and Auth, Stripe Checkout, Resend, Vercel

## Directory architecture

```text
src/
├── app/
│   ├── (public)/                 # Public routes sharing the marketing shell
│   │   ├── book/
│   │   ├── booking/success/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── admin/
│   │   ├── (dashboard)/         # Authenticated-area shell; auth is not wired yet
│   │   │   ├── availability/
│   │   │   ├── bookings/
│   │   │   └── layout.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── admin/                    # Admin-only navigation and shell pieces
│   ├── shared/                   # Cross-section layout primitives
│   ├── site/                     # Public site header and footer
│   └── ui/                       # shadcn/ui primitives only
├── config/
│   └── site.ts                   # Business/therapist identity and contact copy
├── features/
│   ├── availability/             # Availability model and temporary data
│   ├── bookings/                 # Booking model and temporary data
│   └── services/                 # Service model and catalog data
└── lib/                          # Framework-agnostic helpers
```

Route files stay focused on composition. Business-shaped types and current placeholder data live in `features`, while reusable business identity lives in `config`. When integrations are added, mock arrays can be replaced by server-side repositories without moving the UI or coupling it directly to Supabase/Stripe SDKs.

## Run locally

### Prerequisites

- Node.js 20.9 or newer; Node.js 24 LTS is recommended
- pnpm 10.33.2 (the version recorded in `package.json`)

Enable pnpm with Corepack:

```bash
corepack enable
corepack prepare pnpm@10.33.2 --activate
```

Install and run:

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful checks:

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

The current scaffold does not require real environment values to render or build.

## Environment setup for the integration phase

1. **Local toolchain**
   - Install Node.js 24 LTS and pnpm 10.33.2.
   - Use a separate development/test configuration; never use production customer data locally.

2. **Supabase**
   - Create a Supabase project for development and another for production.
   - Copy the project URL and browser-safe anon key into `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
   - Keep `SUPABASE_SERVICE_ROLE_KEY` server-only; never expose it with a `NEXT_PUBLIC_` prefix.
   - Enable email/password authentication for the therapist administrator only and create the initial admin user.
   - Add localhost and deployed Vercel URLs to the allowed auth redirect URLs.
   - In the next phase, add migrations for services, weekly availability, bookings, and Stripe event idempotency. Apply Row Level Security before using real data.
   - Optional for fully local database testing: install Docker Desktop and the Supabase CLI, then use `supabase start` in a future phase once migrations exist.

3. **Stripe**
   - Create a Stripe account and keep the development project in test mode.
   - Add the test publishable and secret keys to the matching variables in `.env.local`.
   - Install the Stripe CLI for local webhook forwarding. The future webhook endpoint should receive `checkout.session.completed` events and use signature verification plus idempotency.
   - Put the webhook signing secret in `STRIPE_WEBHOOK_SECRET`. Do not mark a booking paid from a browser redirect alone.

4. **Resend**
   - Create a Resend account, verify a sending domain, and create a development API key.
   - Set `RESEND_API_KEY`, `BOOKING_FROM_EMAIL`, and `THERAPIST_NOTIFICATION_EMAIL`.
   - Use a test recipient policy until the confirmation template and webhook flow are verified.

5. **Vercel**
   - Push the project to a Git provider and import it into Vercel as a Next.js project.
   - Add environment variables separately for Preview and Production.
   - Set `NEXT_PUBLIC_APP_URL` to the matching deployment origin.
   - Add the final Vercel production and preview URLs to Supabase auth settings and Stripe webhook destinations.

6. **Testing workflow**
   - Keep Stripe test keys, a non-production Supabase project, and a Resend development key in `.env.local`.
   - Run `pnpm lint`, `pnpm typecheck`, and `pnpm build` before pushing.
   - Once behavior is implemented, add unit tests for availability and booking rules, integration tests for database/webhook idempotency, and an end-to-end happy path through Stripe test Checkout.

## Planned integration boundaries

- Supabase calls should run in server-only modules and Route Handlers/Server Actions.
- Stripe Checkout sessions should be created on the server. A verified webhook should finalize payment state.
- Resend confirmation should be triggered after the verified paid-booking transition.
- Only name, email, chosen service, appointment time, payment reference, and operational timestamps should be stored unless requirements change.
- `/admin/*` dashboard routes should be protected server-side once Supabase Auth is connected.

Do not add medical notes, intake details, patient accounts, or unrelated CRM features to this MVP.
