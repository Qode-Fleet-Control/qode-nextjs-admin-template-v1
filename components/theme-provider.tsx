"use client";

import { ThemeProvider as NextThemesProvider, useTheme as useNextTheme } from "next-themes";
import type { ReactNode } from "react";

// Light / dark / system mode. Next.js renders on the server, so this wraps next-themes
// (shadcn/ui's Next.js recipe), which sets the `dark` class on <html> before the first
// paint. Same contract as the other devfab starters: the choice is kept in
// localStorage under "theme", and tokens.css does the rest.
export type Theme = "dark" | "light" | "system";

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "theme",
}: {
  children: ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
}) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={defaultTheme}
      storageKey={storageKey}
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}

export function useTheme(): { theme: Theme; setTheme: (t: Theme) => void } {
  const { theme, setTheme } = useNextTheme();
  return { theme: (theme as Theme | undefined) ?? "system", setTheme };
}
