"use client";

import type { ReactNode } from "react";
import { SidebarLayout } from "@/components/layout/sidebar-layout";
import { businessNav, sampleUser } from "@/app/examples/_components/routes";

// The business-app examples share one sidebar layout; the others bring their own layout
// inside the page. A signed-in app passes its real user and sign-out handler the same way.
export default function BusinessExamplesLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarLayout groups={businessNav} user={sampleUser}>
      {children}
    </SidebarLayout>
  );
}
