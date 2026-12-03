# DESIGN.md: how screens in this app are built

This app ships a complete design kit: every shadcn/ui component, page layouts,
colour tokens with light and dark mode, and example pages. **Build every screen from it.** Do not
hand-write a component the kit already has, and do not invent colours, spacing or fonts.

This starter is **Next.js 14 (App Router), React 18 and Tailwind CSS 3**. Paths below are
from the repo root. The kit is the same one the other devfab starters ship, in its Tailwind 3
form (see §8 for what that changes).

## 1. Layouts

This starter is an admin dashboard, so the signed-in area already has its layout: the admin
shell in `app/(admin)/layout.tsx` (`components/layout/Sidebar.tsx` + `TopBar.tsx`). **Every
admin page goes under `app/(admin)/`** and inherits it; do not wrap admin pages in another
layout. Sign-in pages (`app/(auth)/`) use the centred layout.

If the product needs another area, pick its layout from this table:

| The area is... | Layout | File |
|---|---|---|
| An admin tool, internal app, back office (the `(admin)` area here) | Admin shell (sidebar) | `app/(admin)/layout.tsx`; `components/layout/sidebar-layout.tsx` is the kit's generic version |
| A consumer app with 5 sections or fewer (bookings, habits, social, personal finance) | Top bar, tabs at the bottom on phones | `components/layout/top-nav-layout.tsx` |
| Public pages: landing page, shop, blog, docs, portfolio, marketing site | Website: header, full-width sections, footer | `components/layout/site-layout.tsx` |
| One focused task: sign in, sign up, onboarding, checkout, confirmation | Centred | `components/layout/centered-layout.tsx` |

- An app may use more than one layout for different areas (a public website + the admin
  area + centred sign-in), but each area uses exactly one, chosen once. In Next.js an area is
  a route group with its own `layout.tsx` (like `app/(admin)/`).
- Navigation links come from `config/site.ts` (`navigation`): the admin sidebar reads them.
  Add a page = add `app/(admin)/<page>/page.tsx` **and** its entry there.
- **Rename the app in the first UI ticket.** Set `name` (and `description`, `locale`,
  `currency`) in `config/site.ts`; the browser title comes from it (`app/layout.tsx`).
  "Scaffold Admin" is a placeholder: it must never appear on a shipped page.
- **The signed-in user goes in the shell, never in the page body.** The admin `TopBar` shows
  the session user's avatar menu with Sign out. The kit layouts take the same shape:
  `<SidebarLayout user={{ user: { name, email }, onSignOut }}>`, `TopNavLayout` takes the same
  `user`, `SiteLayout` takes `actions` (Sign in / the main call to action).
- Auth: `middleware.ts` guards every page except `/login` and `/unauthorized`. A new public
  page must be added to its allowlist.

## 2. Copy the closest example page

Run `pnpm dev` and open `/examples`. Every page is a pattern to copy, grouped by layout.
They live in `app/examples/` and answer 404 in a production build (`app/examples/layout.tsx`);
never link to them from the app. The page code is in `app/examples/_components/`.

| You are building | Copy | Layout |
|---|---|---|
| A list of records (table) | `app/examples/_components/ListExample.tsx` | Admin / sidebar |
| One record | `app/examples/_components/DetailExample.tsx` | Admin / sidebar |
| Create / edit form | `app/examples/_components/FormExample.tsx` | Any |
| Settings | `app/examples/_components/SettingsExample.tsx` | Any |
| Numbers at a glance | `app/examples/_components/DashboardExample.tsx` | Admin / sidebar |
| A personal list on a phone (cards, not a table) | `app/examples/_components/BookingsExample.tsx` | Top bar |
| Account / profile | `app/examples/_components/ProfileExample.tsx` | Top bar |
| Landing page | `app/examples/_components/LandingExample.tsx` | Website |
| Product or content grid | `app/examples/_components/ShopExample.tsx` | Website |
| Sign in / sign up | `app/examples/_components/LoginExample.tsx` | Centred |

Every page that loads data shows **loading, empty and error** states. Use
`LoadingState`, `EmptyState`, `ErrorState` from `components/layout/states.tsx`. See them
live with `/examples/list?state=loading`, `?state=empty`, `?state=error`.

Inside a layout, pages start with `PageHeader` (`components/layout/page-header.tsx`: title,
one-line description, actions on the right), with at most one primary (filled) button.
Website pages are built from full-width `Section` bands instead.

Example pages are client components (`"use client"`). In the app, keep pages as Server
Components where you can and put the interactive part in a client component.

## 3. Components

All of `components/ui/*` is installed (about 60 components). Import, never re-create:
`import { Button } from "@/components/ui/button"`.
| Need | Use |
|---|---|
| Action | `Button` (`default` = primary, `outline`, `ghost`, `destructive`, `link`) |
| Text input / long text | `Input`, `InputGroup` (with icon), `Textarea` |
| Choice | `Select` (5+ options), `RadioGroup` (2 to 4), `Checkbox`, `Switch` (on/off setting), `Combobox` (searchable) |
| Form layout | `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldSet` |
| Tabular data | `Table` inside a `Card` (or the `DataTable` in `components/ui/data-table.tsx` for search + sorting); numbers right-aligned with `tabular-nums` |
| Status / tag | `Badge` (see `examples/status-badge.tsx` for status colours) |
| Confirm a destructive action | `AlertDialog` |
| Edit in place / side panel | `Dialog` (short), `Sheet` (long), `Drawer` (phone) |
| Menus | `DropdownMenu` (row actions), `Command` (command palette) |
| Feedback | `toast` from `sonner` (success, error), `Alert` (inline, persistent) |
| Loading | `Skeleton` for content, `Spinner` inside a busy button |
| Charts | `ChartContainer` + recharts; colours `hsl(var(--chart-1))` .. `hsl(var(--chart-5))` |
| Empty screen | `Empty` (via `EmptyState`) |
| Icons | `lucide-react` only |
| Dates, prices, numbers | `formatDate`, `formatDateTime`, `formatRelative`, `formatMoney`, `formatNumber` from `@/lib/format`. Never show a raw ISO date (`2024-03-12`) or a bare `0.00` |
| Account menu | the admin `TopBar`; `user` prop of `SidebarLayout` / `TopNavLayout` (see §1) |

The kit is complete because installs are not available to agents: you cannot run
`pnpm dlx shadcn add` or `pnpm add`. If something is truly missing, compose it from these
parts and say so in your report.

## 4. Colour, type and spacing

- **Colours come from tokens only**: `bg-background`, `bg-card`, `bg-muted`, `text-foreground`,
  `text-muted-foreground`, `bg-primary`, `text-primary-foreground`, `border-border`,
  `text-destructive`, `text-success`, `text-warning`, `bg-accent`. Never write `#hex`,
  `rgb()`, `oklch()` or palette classes like `bg-blue-500` / `text-gray-600` in a screen.
  Tokens are defined in `styles/tokens.css` and mapped to class names in `tailwind.config.ts`;
  add one in both places if you genuinely need it.
- **The look is devfab's palette by default**: warm paper page, white cards, burnt-ember
  primary buttons, carbon dark mode. It is one line in `app/globals.css`:
  `@import "../styles/presets/devfab.css"`. Swap it for `neutral.css` (black and white),
  `blue.css`, `green.css` or `orange.css` (or a new preset) to restyle the whole app.
- **One primary (ember) action per view**: one per page header, form or dialog (a landing
  page may repeat its single call to action in several sections). Everything else is
  `outline`, `ghost` or `secondary`. Ember marks the main action and focus, never a large
  background.
- **Dark mode** works automatically when you use tokens. Check both modes (the sun/moon
  button in the top bar).
- **Type scale**: page title `text-2xl font-semibold tracking-tight`; card title via
  `CardTitle`; body `text-sm` or default; secondary text `text-muted-foreground`.
  No other font sizes for headings.
- **Spacing**: Tailwind's scale only (`gap-2/4/6`, `p-4/6`, `space-y-*`). No arbitrary
  values like `p-[13px]` or `mt-[27px]`. Sections on a page are `gap-4` or `gap-6` apart.
- **Radius and shadow** come from the components. Don't add `rounded-*` or `shadow-*` to them.

## 5. Layout and responsiveness

- Design for 390 px wide first, then `sm:` / `md:` / `lg:`. Nothing may scroll sideways
  except a wide table inside its Card.
- Grids collapse to one column on a phone: `grid gap-4 sm:grid-cols-2 lg:grid-cols-3`.
- Hide low-priority table columns on small screens (`hidden md:table-cell`), never squeeze.
- Content width is set by the layout (`max-w-5xl` / `max-w-6xl`; the admin shell uses the full width). Forms sit in `max-w-2xl`.
- On a phone, show lists as cards (`Item`) rather than a many-column table.

## 6. Accessibility

- Every input has a visible `FieldLabel` with `htmlFor` (placeholder is not a label).
- Icon-only buttons have `aria-label`.
- Invalid fields set `aria-invalid` and show a `FieldError` message.
- Use the right element: `Link` / `<a>` to navigate, `Button` to act.

## 7. Before you report a UI task done

1. Typecheck and build pass (`pnpm build`).
2. The screen uses only kit components and tokens (no raw colours, no hand-made buttons).
3. Loading, empty and error states exist for every data request.
4. It reads well at 390 px and at 1280 px, in light and dark mode.
5. The app's own name is on every page; "Scaffold" appears nowhere.
6. Dates, money and counts go through `@/lib/format`.
7. A landing hero shows the product (screenshot, photo or a kit-built glimpse), not empty space.

## 8. Tailwind 3 notes (this starter)

The kit's rules are the same as in the Tailwind 4 starters; only the syntax differs.

- **Where tokens live:** CSS variables in `styles/tokens.css` (light in `:root`, dark in
  `.dark`) hold bare HSL channels like `17.5 88.3% 40.4%`; `tailwind.config.ts` maps each one
  to a class colour as `hsl(var(--primary))`. There is no `@theme` block.
- **Outside class names** (recharts props, inline styles) write `hsl(var(--chart-1))`, never
  `var(--chart-1)` alone: the variable is not a colour by itself.
- Opacity modifiers work as usual: `bg-primary/90`, `border-success/30`.
- Tailwind 3 syntax: CSS-variable values in brackets (`w-[--sidebar-width]`, not
  `w-(--sidebar-width)`), the important mark goes first (`!p-0`, not `p-0!`), data variants
  in brackets (`data-[state=open]:`). Container queries (`@container`, `@md:`) come from the
  `@tailwindcss/container-queries` plugin.
- Components are shadcn/ui's "new-york" v3 versions (React 18, `forwardRef`). A few
  newer ones (`chart`, `resizable`, `native-select`, `combobox`, `bubble`, `message`,
  `marker`, `attachment`, `direction`) were ported by hand. `message-scroller` is not
  installed: it needs React 19.
- Colour mode uses `next-themes` (`components/theme-provider.tsx`): the `dark` class on
  `<html>`, kept in localStorage under `theme`.
