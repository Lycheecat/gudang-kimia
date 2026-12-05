# Gudang Kimia

B2B catalog platform for chemical and industrial supplies, serving businesses,
procurement teams, and industrial operations across Pulau Jawa, Indonesia.

> **Status:** Phase 0 — project foundation. No product catalog or database yet.
> See [Roadmap](#roadmap) and `CLAUDE.md` for the full plan.

## Business model

- Product catalog with search and category filtering
- Product detail pages including specifications and SDS document information
- Manual inquiry flow; ordering completed over WhatsApp
- Manual payment handling
- Admin-managed inventory

Scale: 50–200 products, 1–2 administrators.

## Technology stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict) |
| UI | React 19, Tailwind CSS 3, shadcn/ui |
| Validation | Zod |
| Database / Auth / Storage | Supabase |
| Hosting | Vercel |

Planned but not yet installed: React Hook Form, Vitest, Playwright.

## Languages

- **Bahasa Indonesia** — default website language
- **English** — secondary website language
- Planned language selector: `ID | EN`

Bilingual routing and localization are Phase 1. Code identifiers, comments, and
technical documentation are written in English.

## Getting started

Requires Node.js `>=20.9.0` (per the `next` engine constraint).

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase values
npm run dev
```

The app runs at [localhost:3000](http://localhost:3000).

> No Supabase project exists yet — creating one is deferred to Phase 2. Until
> then the homepage renders without environment variables, but authentication
> routes cannot complete a real sign-in.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | development server |
| `npm run build` | production build |
| `npm run start` | serve a production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

No test script yet — Vitest and Playwright arrive in a later phase.

## Environment variables

Validated at runtime by `lib/env/public.ts`. Missing, malformed, or placeholder
values fail with an explicit, field-level error rather than an obscure runtime
fault.

| Variable | Scope | Required |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | public | yes |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | public | yes |

Both are intentionally public: the publishable (anon) key is a public
identifier and grants no privileges on its own — Row Level Security enforces
access. Server-only secrets must **never** carry the `NEXT_PUBLIC_` prefix,
because that prefix inlines a value into the browser bundle at build time.

See `.env.example` for the full annotated template. `.env.local` is gitignored
and must never be committed.

## Project structure

```
app/
  layout.tsx          root layout, metadata, theme provider
  page.tsx            homepage (identity placeholder)
  auth/               login, sign-up, password reset, OTP confirm route
components/
  ui/                 shadcn/ui primitives
  *-form.tsx          authentication forms
  theme-switcher.tsx
lib/
  env/public.ts       Zod schema for public environment variables
  supabase/           browser, server, and proxy clients
  utils.ts            cn() helper
proxy.ts              Next.js 16 proxy (middleware) entry point
```

## Architecture

Modular monolith, separated into presentation, business logic, data access,
database, and external integrations.

- Server Components by default; Client Components only where necessary
- Database operations stay in server-side modules
- Avoid duplicated business logic

## Roadmap

| Phase | Scope |
|---|---|
| **Phase 0** | Project foundation: dependency pinning, environment validation, starter cleanup, project identity |
| **Phase 1** | Storefront, bilingual routing (ID/EN), product catalog, search and filtering, inquiry flow |
| **Phase 2** | Supabase integration: database schema, RLS, authentication, administration |
| **Phase 3+** | Testing, security hardening, deployment, operational improvements |

Full phase breakdown and agent working conventions: `CLAUDE.md`.

## Contributing conventions

- Prefer small, reviewable changes
- Never commit secrets or environment files
- Do not invent business information, contact details, product specifications,
  or regulatory/compliance claims
- Run `npm run lint` and `npm run typecheck` before proposing changes
- Do not commit or push without explicit approval
