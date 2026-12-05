
# CLAUDE.md

# PROJECT: GUDANG KIMIA

## 1. Project Overview

Gudang Kimia is a modern product catalog platform
for chemical and industrial supplies.

Business model:
- Product catalog
- Product search and filtering
- B2B/B2C product inquiries
- WhatsApp-based ordering
- Manual payment
- Admin-managed inventory

Business scale:
- 50-200 products
- 1-2 administrators

## 2. Technology Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase PostgreSQL
- Supabase Auth
- Supabase Storage
- Zod
- React Hook Form
- Vitest
- Playwright
- Vercel

## 3. Architecture

Use Modular Monolith architecture.

Separate the application into:
- Presentation layer
- Business logic
- Data access layer
- Database layer
- External integrations

Rules:
- Use Server Components by default.
- Use Client Components only when necessary.
- Keep database operations in server-side modules.
- Use reusable components.
- Avoid duplicated business logic.

## 4. Business Requirements

Public website:
- Homepage
- Product catalog
- Product search
- Category filtering
- Product detail
- Product specifications
- Product images
- SDS document information
- Shopping cart
- Order inquiry
- WhatsApp integration

Admin dashboard:
- Admin authentication
- Product CRUD
- Category management
- Product package management
- Inventory management
- Order management
- Manual payment tracking

## 5. Chemical Product Compliance

Product information may include:
- CAS number
- Chemical grade
- Concentration
- Hazard classification
- GHS pictograms
- Signal word
- Hazard statements
- Precautionary statements
- Storage conditions
- SDS documents

Rules:
- Never invent chemical specifications.
- Never invent hazard classifications.
- Never assume a product is legally eligible for sale.
- Restricted products must not be publicly orderable.
- Require manual review when applicable.
- Protect confidential product documents.

## 6. Security Requirements

- Enable Row Level Security.
- Verify admin authorization server-side.
- Never expose Supabase service role keys.
- Never trust prices submitted by clients.
- Validate all inputs using Zod.
- Protect customer personal information.
- Protect private storage documents.
- Use transactional order creation.
- Add audit logging for sensitive admin actions.
- Prevent unauthorized inventory changes.

## 7. Coding Standards

- TypeScript strict mode.
- Meaningful variable names.
- Small and maintainable modules.
- Consistent naming conventions.
- Avoid unnecessary dependencies.
- Avoid unnecessary abstractions.
- Write tests for critical business logic.
- Keep documentation updated.

## 8. Agent Workflow

For every implementation task:

1. Read this file.
2. Inspect the existing repository.
3. Explain the proposed implementation.
4. Identify files to create or modify.
5. Identify potential risks.
6. Implement incrementally.
7. Run ESLint.
8. Run TypeScript checks.
9. Run relevant tests.
10. Report results.

Do not silently ignore errors.

Do not overwrite existing files without inspecting them.

Do not perform destructive database operations
without explicit approval.

## 9. Language and Content

Website languages:
- Bahasa Indonesia is the default website language.
- English is the secondary website language.
- Planned language selector: ID | EN.
- UI copy must support both languages.

Bilingual routing and localization belong to Phase 1.
Until then, UI copy is Bahasa Indonesia and the root
`<html lang>` is `id`.

Code and documentation:
- Code identifiers use English.
- Code comments use English.
- Technical documentation uses English.

Content rules:
- Do not invent business information.
- Do not invent contact details.
- Do not invent product specifications.
- Do not invent compliance or regulatory claims.

## 10. Repository Conventions

- Never commit secrets or environment files.
- Only `.env.example` is tracked, and it must contain
  placeholders only.
- Prefer small, reviewable changes.
- Do not commit or push without explicit approval.
- Run ESLint and TypeScript checks before proposing changes.

## 11. Development Phases

Phase 0: Project foundation and cleanup.
Phase 1: Storefront, bilingual routing, product catalog,
         and inquiry flow.
Phase 2: Supabase integration, database, authentication,
         and administration.
Phase 3: Testing.
Phase 4: Security hardening.
Phase 5: Deployment.
Phase 6: Operational improvements.

Only work on the phase explicitly requested.

Do not implement the entire application at once.

### Phase 0 Breakdown

Phase 0.1: Repository and Next.js initialization.
           Commit: f8dcd29

Phase 0.2: Supabase starter integration.
           Commit: 77c161a

Phase 0.3A: Dependency and build configuration hardening.
            Exact version pins, eslint-config-next 16
            alignment, flat ESLint config, typecheck script,
            cacheComponents disabled.
            Commit: ef1e504

Phase 0.3B: Environment validation.
            Zod public environment schema, fail-fast on
            invalid configuration, removal of non-null
            assertions, .gitignore hardening.
            Commit: 834be6d

Phase 0.3C: Starter cleanup, project identity, and
            repository hygiene.

Supabase project creation is deferred until Phase 2.
