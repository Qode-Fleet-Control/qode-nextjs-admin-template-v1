"use client";

import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useState } from "react";

import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AdminNav } from "./Sidebar";

import { ModeToggle } from "./mode-toggle";
import { TopBarUserMenu, type AppUser } from "./user-menu";

function titleFromPathname(pathname: string) {
  const segment = pathname.split("/").filter(Boolean)[0];
  if (!segment) {
    return "Dashboard";
  }
  return segment.charAt(0).toUpperCase() + segment.slice(1);
}

// The admin shell's top bar: page title, colour mode, and the signed-in person's menu
// (with Sign out). `user` comes from the session in app/(admin)/layout.tsx.
export function TopBar({ user }: { user: AppUser }) {
  const pathname = usePathname();
  const title = titleFromPathname(pathname);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[5] flex h-14 items-center justify-between gap-4 border-b bg-background/95 px-4 backdrop-blur md:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="-ml-2 md:hidden" aria-label="Open menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 bg-sidebar p-0 text-sidebar-foreground">
            <SheetHeader className="border-b border-sidebar-border p-4 text-left">
              <SheetTitle>{site.name}</SheetTitle>
            </SheetHeader>
            <AdminNav onNavigate={() => setMenuOpen(false)} />
          </SheetContent>
        </Sheet>
        <h1 className="truncate text-lg font-semibold text-foreground">{title}</h1>
      </div>

      <div className="flex items-center gap-1">
        <ModeToggle />
        <TopBarUserMenu user={user} onSignOut={() => signOut()} />
      </div>
    </header>
  );
}
