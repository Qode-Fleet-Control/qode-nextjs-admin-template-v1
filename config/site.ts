import { BarChart3, LayoutDashboard, Settings, Users, type LucideIcon } from "lucide-react";

// The app's name, locale and navigation. The admin sidebar (components/layout/Sidebar.tsx)
// and every kit layout read their links from here, so adding a page = adding its route
// under app/(admin)/ AND an entry below.
// RENAME FIRST: the first UI ticket sets `name` (and `description`) to the product's own
// name. "Scaffold Admin" is a placeholder and must never reach a shipped page.
export const site = {
  name: "Scaffold Admin",
  description: "Next.js admin dashboard starter",
  // Used by lib/format.ts for every date, number and price on screen.
  locale: "en-US",
  currency: "USD",
  // Pages render on the server AND in the browser, so dates must be formatted in one
  // fixed zone or the two disagree (hydration errors, dates off by a day). Set this to
  // where your users are, e.g. "Asia/Ho_Chi_Minh".
  timeZone: "UTC",
};

export type NavItem = { title: string; href: string; icon: LucideIcon };
export type NavGroup = { label: string; items: NavItem[] };

export const navigation: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Users", href: "/users", icon: Users },
  { title: "Analytics", href: "/analytics", icon: BarChart3 },
  { title: "Settings", href: "/settings", icon: Settings },
];
