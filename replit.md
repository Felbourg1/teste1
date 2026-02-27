# Replit.md

## Overview

This is a travel agency landing page application called **"Jornada Milhas"** — a Brazilian travel agency website focused on sharing and buying airline miles. The app is a full-stack TypeScript project with a React frontend and an Express backend. The home page is built from a Figma design (file key: `QMdTE6OlZEMtkTnv0TXpyg`) and includes: a header with logo and nav, a hero banner with CTAs, a flight search form (Passagens), a promotions grid, a testimonials section, a second banner, and a footer with social links.

The project uses a monorepo-style structure with three main directories:
- `client/` — React frontend (Vite-based)
- `server/` — Express backend
- `shared/` — Shared TypeScript types and database schema

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

- **Framework**: React 18 with TypeScript, bundled via Vite
- **Routing**: `wouter` — a lightweight client-side router. Routes are defined in `client/src/App.tsx`. Currently has a home route (`/`) and a catch-all 404 page.
- **UI Components**: shadcn/ui (New York style) built on top of Radix UI primitives. All components live in `client/src/components/ui/`. These are fully customized with a purple primary color scheme (`267 85% 58%`).
- **Styling**: Tailwind CSS with CSS variables for theming. Light/dark mode supported via class-based dark mode. Custom design tokens defined in `client/src/index.css`.
- **State/Data Fetching**: TanStack Query (React Query v5) for server state management. API requests go through a shared `apiRequest` helper in `client/src/lib/queryClient.ts`.
- **Forms**: React Hook Form with `@hookform/resolvers` for validation, integrated with Zod schemas.
- **Fonts**: Google Fonts loaded in `client/index.html` — includes DM Sans, Fira Code, Geist Mono, and Architects Daughter.

### Backend Architecture

- **Framework**: Express 5 (latest) running on Node.js with TypeScript via `tsx`
- **Server Entry**: `server/index.ts` creates an HTTP server, registers routes, and serves static files in production
- **Routes**: Defined in `server/routes.ts`. Active API endpoints:
  - `GET /api/promotions` — Returns all travel promotions from the database
  - `POST /api/promotions` — Creates a new promotion (validated via Zod)
  - `POST /api/auth/register` — Creates user account (name, username/email, password, birth_date, terms_accepted); hashes password with bcrypt
  - `POST /api/auth/login` — Authenticates user, sets session cookie; returns user object (no password)
  - `POST /api/auth/logout` — Destroys session
  - `GET /api/auth/me` — Returns current session user or 401
- **Session**: express-session middleware configured in `server/index.ts` with `SESSION_SECRET` env var, 7-day cookie
- **Storage Layer**: `server/storage.ts` defines an `IStorage` interface implemented by `DatabaseStorage`, which uses Drizzle ORM with PostgreSQL for all data operations.
- **DB Connection**: `server/db.ts` creates a `pg.Pool` connection using `DATABASE_URL` and wraps it with Drizzle ORM.
- **Dev Mode**: In development, Vite runs as middleware inside the Express server (`server/vite.ts`), enabling HMR through the same HTTP server.
- **Production**: Client is built to `dist/public/`, server is bundled to `dist/index.cjs` via esbuild. Static files are served by Express in production.

### Data Storage

- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts`. Tables:
  - `users` — `id` (UUID), `username` (email), `password` (bcrypt hash), `name`, `birth_date`, `terms_accepted`
  - `promotions` — `id` (serial), `name`, `price` (numeric), `location`, `country`, `date`, `people`, `image`
- **Validation**: `drizzle-zod` auto-generates Zod schemas from Drizzle table definitions
- **Current State**: Fully wired to PostgreSQL via `DatabaseStorage`. The promotions table is seeded with 6 destinations (Atacama, Veneza, Patagônia, Grand Canyon, Turquia, Cordilheira dos Andes).
- **Migrations**: Run `npm run db:push` to sync schema changes to the database

### Path Aliases

- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets/*` → `attached_assets/*`

### Build System

- **Dev**: `tsx server/index.ts` (runs Express + Vite middleware together)
- **Build**: Custom `script/build.ts` using esbuild for the server and Vite for the client. Selected heavy dependencies (OpenAI, Stripe, pg, etc.) are bundled into the server output to reduce cold start times.

## External Dependencies

### UI / Component Libraries
- **Radix UI** — Full suite of headless accessible primitives (accordion, dialog, dropdown, select, etc.)
- **shadcn/ui** — Component wrappers around Radix UI with Tailwind styling
- **Embla Carousel** — Carousel/slider functionality
- **Lucide React** — Icon library
- **react-icons** — Additional icons (used for WhatsApp, Instagram, X/Twitter social icons on the landing page)
- **vaul** — Drawer component
- **cmdk** — Command palette component
- **react-day-picker** — Calendar/date picker
- **recharts** — Chart components

### Data & Forms
- **TanStack Query v5** — Server state management and data fetching
- **React Hook Form** — Form state management
- **Zod** — Schema validation
- **drizzle-zod** — Zod schema generation from Drizzle tables

### Backend / Infrastructure
- **PostgreSQL** (via `pg` package) — Primary database (requires `DATABASE_URL` env var)
- **Drizzle ORM** — Type-safe database access
- **connect-pg-simple** — PostgreSQL session store (for express-session, if used)
- **express-session** — Session management (listed as dependency)
- **passport / passport-local** — Authentication (listed as dependency, not yet wired up)
- **nanoid** — ID generation

### Development / Replit
- `@replit/vite-plugin-runtime-error-modal` — Shows runtime errors in an overlay during dev
- `@replit/vite-plugin-cartographer` — Replit-specific dev tooling
- `@replit/vite-plugin-dev-banner` — Replit dev banner

### Optional / Potentially Unused (in build allowlist)
- **OpenAI** — AI integration (bundled but not visibly used yet)
- **@google/generative-ai** — Google AI integration
- **Stripe** — Payment processing
- **nodemailer** — Email sending
- **multer** — File uploads
- **jsonwebtoken** — JWT auth
- **xlsx** — Excel file handling
- **ws** — WebSockets
- **axios** — HTTP client
- **memorystore** — In-memory session store alternative