import { notFound } from "next/navigation";
import type { ReactNode } from "react";

// The design kit's example pages: reference patterns to copy (see DESIGN.md §2).
// Development only: a production build answers 404 for every /examples URL, and
// middleware.ts keeps them behind sign-in there. Never link to them from the app.
export default function ExamplesLayout({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") notFound();
  return children;
}
