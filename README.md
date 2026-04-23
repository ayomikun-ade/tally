# Tally

A full-stack invoice management app.

Live: [Tally](https://tallyyy.vercel.app/)

## Features

- **CRUD invoices** — create, read, update, delete with a confirmation dialog
- **Draft / Pending / Paid** status flow with one-way transitions enforced server-side (Paid can't revert, Drafts must be sent before being marked Paid)
- **Filter by status** via a multi-select checkbox dropdown
- **Form validation** with per-field errors and an announced summary
- **Slide-in form drawer** on desktop, full-screen takeover on mobile, with focus trap and ESC close
- **Light / Dark mode** (persisted via `next-themes`)
- **Fully responsive** — 320 / 768 / 1024+ breakpoints

## Stack

| Layer     | Tech                                                                   |
| --------- | ---------------------------------------------------------------------- |
| Framework | Next.js 16 (App Router)                                                |
| UI        | React 19 + Tailwind CSS 4 + shadcn/ui + Radix primitives               |
| Backend   | [Convex](https://convex.dev) (database + realtime queries + mutations) |
| Theming   | next-themes                                                            |
| Toasts    | sonner                                                                 |
| Icons     | lucide-react                                                           |

## Setup

### Prerequisites

- Node.js 20+
- pnpm 9+ (`npm install -g pnpm`)
- A free [Convex](https://convex.dev) account

### Steps

```bash
git clone https://github.com/<you>/tally.git
cd tally
pnpm install
npx convex dev          # first run: prompts you to create/select a Convex project, generates _generated/
pnpm dev                # start Next.js on http://localhost:3000
```

Required env (written by `convex dev`):

```
NEXT_PUBLIC_CONVEX_URL=https://<your-deployment>.convex.cloud
```

Keep `npx convex dev` running alongside `pnpm dev` — it pushes schema + function changes to your dev deployment on save.

### Scripts

| Command          | Description                                             |
| ---------------- | ------------------------------------------------------- |
| `pnpm dev`       | Start the Next.js dev server (Turbopack)                |
| `pnpm build`     | Production build + type check                           |
| `pnpm start`     | Serve the production build                              |
| `pnpm lint`      | Run ESLint                                              |
| `npx convex dev` | Sync Convex schema and functions to your dev deployment |

## Project structure

```
tally/
├── convex/                    # Convex backend
│   ├── schema.ts              # invoices table + indexes
│   ├── invoices.ts            # queries and mutations
│   └── _generated/            # auto-generated types (from `convex dev`)
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── page.tsx           # landing page
│   │   ├── invoices/
│   │   │   ├── page.tsx       # list
│   │   │   └── [id]/page.tsx  # detail
│   │   ├── layout.tsx
│   │   └── globals.css        # brand tokens, status tokens, @utility rules
│   ├── components/
│   │   ├── invoice-*.tsx      # feature components
│   │   ├── status-*.tsx       # badge + filter
│   │   ├── sidebar.tsx, theme-toggle.tsx, empty-state.tsx
│   │   └── ui/                # shadcn primitives
│   ├── assets/                # logo + empty-state SVGs
│   └── lib/utils.ts           # `cn()` helper
├── design/                    # gitignored — Figma exports referenced during dev
└── PRODUCT.md                 # task spec (gitignored)
```

## Architecture

### Data layer (Convex)

- [`convex/schema.ts`](convex/schema.ts) — single `invoices` table with structured address objects, items array, status union, and three indexes (`by_invoice_id`, `by_status`, `by_created_at`).
- [`convex/invoices.ts`](convex/invoices.ts) — queries (`getInvoices` with optional multi-status filter, `getInvoiceByInvoiceId`) and mutations (`createInvoice`, `updateInvoice`, `deleteInvoice`, `markAsPaid`). Human invoice IDs like `#XM9141` are generated server-side with collision retry against `by_invoice_id`. Status transitions (`paid → anything`, `draft → paid`) are blocked at the mutation handler.

### UI layer

- `src/app/` — routes
  - `/` landing page
  - `/invoices` list
  - `/invoices/[id]` detail page keyed on the human invoice ID
- `src/components/`
  - `invoice-list.tsx`, `invoice-card.tsx` — list view + linked cards
  - `invoice-detail.tsx` — detail page composition (status bar, summary card, items table, mobile action bar, delete confirm)
  - `invoice-form.tsx` — form with validation and the draft-vs-send flow
  - `invoice-form-sheet.tsx` — drawer wrapper that positions the form past the sidebar on desktop / top-bar on mobile
  - `status-filter.tsx` — multi-select dropdown bound to the query's `statuses` arg
  - `status-badge.tsx`, `empty-state.tsx`, `sidebar.tsx`
  - `ui/` — shadcn primitives (button, input, label, sheet, alert-dialog, select, dropdown-menu, sonner)

### Design tokens

Brand colors and status colors are declared once in [`src/app/globals.css`](src/app/globals.css) and exposed via `@theme inline`, so they're usable as Tailwind utilities like `bg-brand-1`, `text-status-pending`, etc. The palette matches the Frontend Mentor design.

## Trade-offs

- **Convex over Node/Express** — the task allows any backend. Convex gives realtime queries, typed schemas, and zero infra work; cost is a managed runtime and slightly less portability than a plain REST API.
- **Human invoice ID in the URL** — `/invoices/XM9141` instead of `/invoices/<convex_id>`. Better UX (bookmarkable, matches the design), one extra index, and one more query in the detail page loader.
- **Filter pulls all rows, filters in-memory** — fine for the scale this app targets. If the dataset grows, the `by_status` index is already there and `getInvoices` can pivot to per-status `withIndex` lookups.
- **Editing a draft promotes it to pending on save** — keeps the button set in edit mode minimal (Cancel + Save Changes) and matches "drafts are things you finish later". If you want drafts to stay draft through multiple edits, add a separate "Save as Draft" button in edit mode.
- **Client-side redirect after delete** — `router.push("/invoices")` from the detail page. Simple and works with Convex's optimistic cache.

## Accessibility

- **Semantic HTML**: `<main>`, `<aside>`, `<ul>/<li>` for invoice list, `<fieldset>/<legend>` in forms, `<h1>/<h2>` hierarchy.
- **Keyboard**: every interactive element is a `<button>` or `<Link>`. The drawer (Radix Dialog) traps focus, closes on ESC, and returns focus to the trigger. Dropdowns (Radix) have arrow-key nav.
- **ARIA**: form inputs use `aria-invalid` + `aria-describedby` pointing at error messages; the error summary has `role="alert" aria-live="polite"`; decorative icons marked `aria-hidden`; sr-only `SheetTitle` satisfies Radix Dialog a11y without visual duplication.
- **Focus visibility**: cards, links, and buttons all have `focus-visible` outlines with brand-1 color.
- **Contrast**: the Frontend Mentor palette is designed for WCAG AA. Body text (`brand-7` on white, `brand-5` on `brand-3`) and status pills all clear 4.5:1.

## Improvements beyond requirements

- Server-side status-transition guards (not just UI checks) so a stale tab can't flip a paid invoice back to draft.
- Custom brand scrollbar on the drawer via the Tailwind 4 `@utility` directive.
- Unique human invoice IDs with collision retry rather than exposing the Convex `_id` in URLs.
- Responsive item-row grid in the form that stacks at narrow widths so inputs don't get crushed at 320px.
- Sticky sidebar that stays clickable while the drawer is open (matches the Figma spec).
- Landing page at `/` with a hero and feature callouts, so the app has a front door instead of redirecting straight into the list.

## Deployment

The app is two deployments: a Convex backend and a Next.js frontend.

### Convex (backend)

```bash
npx convex deploy           # provisions + pushes your prod deployment
```

Copy the resulting `prod` URL — you'll need it for the frontend env.

### Vercel (frontend)

1. Push the repo to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Add the env var:
   ```
   NEXT_PUBLIC_CONVEX_URL=https://<your-prod-deployment>.convex.cloud
   ```
4. Deploy. Subsequent pushes to `main` auto-deploy.

The default `pnpm build` command works out of the box — no extra Vercel config needed.

## Contributing

Contributions, issues, and suggestions are welcome.

### Workflow

1. **Fork** the repo and clone your fork.
2. **Install** and set up locally (see [Setup](#setup)).
3. **Create a branch** from `main`:
   ```bash
   git checkout -b feat/your-thing
   ```
4. **Make your changes**. Keep commits focused.
5. **Verify** before pushing:
   ```bash
   pnpm lint
   pnpm build     # runs type-check + production build
   ```
6. **Open a PR** against `main` with a clear description of what changed and why. Reference an issue if there is one.

### Commit style

This project follows [Conventional Commits](https://www.conventionalcommits.org/). Prefixes in use:

- `feat:` — new feature
- `fix:` — bug fix
- `refactor:` — code reorganisation without behaviour change
- `polish:` — visual / UX tweaks
- `a11y:` — accessibility improvements
- `docs:` — README / docs changes
- `chore:` — tooling, deps, config

Example: `feat(invoices): add recurring invoice schedule`

### Code style

- TypeScript strict mode — no `any` unless clearly justified.
- Prefer project tokens (`bg-brand-1`, `text-status-paid`) over raw hex values.
- Keep components small and colocated — feature components in `src/components/`, primitives in `src/components/ui/`.
- New design tokens go in `src/app/globals.css` under `:root` / `.dark` + exposed via `@theme inline`.
- New dependencies: prefer `pnpm dlx shadcn@latest add <component>` for UI primitives so they slot into the existing token system.

### Reporting issues

Open a GitHub issue with:

- Steps to reproduce
- Expected vs actual behavior
- Browser + OS
- Screenshot or console output if relevant

## Roadmap

Potential next iterations (not in scope for Stage 2 submission):

- Authentication (Convex Auth / Clerk) so each user has their own invoices
- PDF export of the detail page
- Recurring invoices / templates
- Client management (separate `clients` table, autocomplete in the form)
- Email delivery on "Save & Send"
- Search by client name or invoice ID
- Pagination + virtualisation for very large lists
- Unit + E2E tests (Vitest + Playwright)

## Acknowledgements

- Design: [Frontend Mentor — Invoice App](https://www.frontendmentor.io/challenges/invoice-app-i7KaLTQjl)
- UI primitives: [shadcn/ui](https://ui.shadcn.com) on top of [Radix UI](https://www.radix-ui.com/)
- Backend: [Convex](https://convex.dev)
- Icons: [Lucide](https://lucide.dev)

## License

MIT
