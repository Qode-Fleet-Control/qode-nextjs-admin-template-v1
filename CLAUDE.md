# Working guide for Claude Code

This is a Next.js 14 App Router admin dashboard. Read this before making changes
so edits land in the right place and stay consistent with the template.

## Architecture overview

Route groups organize the `app/` directory without affecting URLs:

- `app/(admin)/` — the authenticated admin surface. `layout.tsx` here renders the
  `Sidebar` + `TopBar` shell around every page. Pages: `dashboard`, `users`,
  `analytics`, `settings`.
- `app/(auth)/` — public auth pages: `login` (Google sign-in button) and
  `unauthorized` (shown to signed-in non-admins).
- `app/api/auth/[...nextauth]/route.ts` — the Auth.js request handler.
- `app/page.tsx` — root route; redirects to `/dashboard`.
- `app/examples/` — the design kit's example pages (development only, 404 in production).

Component locations:

- `components/ui/` — the full shadcn/ui kit (about 60 components, new-york v3 style) plus `DataTable`.
- `components/layout/` — `Sidebar.tsx` and `TopBar.tsx`, the admin shell, plus the kit's
  layouts (`sidebar-layout`, `top-nav-layout`, `site-layout`, `centered-layout`), `page-header`,
  `states` and `user-menu`.
- `components/dashboard/` — dashboard widgets (`StatCards`, `ActivityChart`, `ActivityTable`).
- `components/settings/` — the tabbed settings forms.

Auth flow:

1. `middleware.ts` runs on every non-asset request. It lets `/login` and
   `/unauthorized` through, redirects unauthenticated users to `/login`, and
   redirects signed-in users without the `admin` role to `/unauthorized`.
2. `/login` calls `signIn("google")`. After the OAuth round-trip, Auth.js issues
   a session JWT.
3. `lib/auth.ts`'s `jwt` callback reads `ADMIN_EMAILS` and stamps `token.role`;
   the `session` callback copies it onto `session.user.role`. `middleware.ts`
   checks that role to gate admin pages.

## How to add a new admin page

1. Create the page at `app/(admin)/your-page/page.tsx`, exporting a default
   component. It automatically inherits the admin shell from
   `app/(admin)/layout.tsx`.
2. Add a nav link in `config/site.ts`: push an entry onto the `navigation` array
   with `href: "/your-page"`, a `title`, and a lucide `icon`. The sidebar reads it.
3. Route protection is automatic — everything under `(admin)` is already guarded
   by `middleware.ts`. Only edit the middleware if your page must be *public*: add
   its path to the early `NextResponse.next()` allowlist alongside `/login`.

## shadcn/ui components

Every shadcn/ui component is already in `components/ui/` (installs are not available to
agents, so do not run `pnpm dlx shadcn add`). Import via the `@/components/ui` alias. They are
the Tailwind 3 / React 18 versions; see DESIGN.md §8.

## Key files map

| File                            | Purpose                                                                    |
| ------------------------------- | -------------------------------------------------------------------------- |
| `lib/auth.ts`                   | NextAuth (Auth.js v5) config: providers plus the jwt/session role callbacks. |
| `middleware.ts`                 | Route protection for the `(admin)` group and role checks.                  |
| `lib/api.ts`                    | Typed fetch helpers (`getUsers`/`createUser`/`deleteUser`); falls back to mock data when `NEXT_PUBLIC_API_URL` is unset. |
| `components/ui/data-table.tsx`  | Reusable TanStack-backed DataTable with built-in search.                   |
| `lib/utils.ts`                  | `cn()` class-name helper (clsx + tailwind-merge).                          |
| `config/site.ts`                | App name, locale, currency and the sidebar navigation.                     |
| `lib/format.ts`                 | Dates, money and numbers for display (`formatDate`, `formatMoney`, …).     |
| `styles/tokens.css`             | Colour tokens (devfab Ember palette, light + dark); mapped in `tailwind.config.ts`. |
| `types/next-auth.d.ts`          | Module augmentation adding `role` to the session and JWT types.            |

## Conventions

- Server Components by default; add `"use client"` only when a file needs hooks,
  state, or event handlers (see `Sidebar.tsx`, `users/page.tsx`).
- Style with Tailwind classes and the `cn()` helper; use the theme tokens
  (`bg-background`, `text-muted-foreground`, `bg-sidebar`, …) rather than raw colors.
- Import through the `@/` path alias, not relative `../../` chains.
- Validate forms with React Hook Form + Zod, following the `components/settings/` forms.
- Keep the request logger: every HTTP request must log one JSON line with status and duration (Monitoring tab).

## UI: use the design kit

- Read `DESIGN.md` before any UI work. Admin pages go under `app/(admin)/` and use its shell;
  another area picks its layout from DESIGN.md §1. Build screens from `components/ui`
  (every shadcn/ui component is installed) and the example pages in `app/examples/_components`.
- Colours only from tokens (`bg-primary`, `text-muted-foreground`...), never `#hex`,
  `rgb()` or palette classes like `bg-blue-500`. Tokens live in `styles/tokens.css` (HSL
  channels) + `tailwind.config.ts`; in charts write `hsl(var(--chart-1))`. The brand colour
  is one import in `app/globals.css`.
- Every data screen has loading, empty and error states (`components/layout/states.tsx`).
- The first UI ticket renames the app in `config/site.ts`: "Scaffold Admin" never reaches a
  shipped page.
- Dates, prices and numbers go through `@/lib/format`; the signed-in user and Sign out live
  in the shell (`TopBar`, or a layout's `user` prop), not in the page body.
- `app/examples` is reference material and stays out of production; don't link to it.
- Tailwind 3 here (not 4): `w-[--x]` not `w-(--x)`, `!p-0` not `p-0!`; see DESIGN.md §8.
