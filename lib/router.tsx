"use client";

// The one place the app shell touches the router. Each devfab starter has its own copy of
// this file (Next.js here, wouter or React Router elsewhere); everything in
// components/layout imports from it, so the shell is the same code in every starter.
import NextLink from "next/link";
import { usePathname as useNextPathname } from "next/navigation";
import { forwardRef, type ComponentProps } from "react";

// forwardRef: React 18 drops refs on plain function components, and Radix `asChild`
// (DropdownMenuItem, SidebarMenuButton...) needs the anchor's ref.
export const Link = forwardRef<HTMLAnchorElement, ComponentProps<"a"> & { href: string }>(
  function Link({ href, ...props }, ref) {
    return <NextLink ref={ref} href={href} {...props} />;
  },
);

export function usePathname(): string {
  return useNextPathname() ?? "/";
}
