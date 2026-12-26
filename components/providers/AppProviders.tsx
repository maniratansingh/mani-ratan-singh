"use client";

import * as React from "react";
import NextLink from "next/link";
import { MayProvider } from "@adit_firdaus/may-ui";

export type AppThemeMode = "light" | "dark";

interface ThemeContextValue {
  mode: AppThemeMode;
  setMode: (mode: AppThemeMode) => void;
  toggleMode: () => void;
}

const ThemeContext = React.createContext<ThemeContextValue>({
  mode: "light",
  setMode: () => {},
  toggleMode: () => {},
});

const STORAGE_KEY = "mrps.theme";

export function useThemeMode() {
  return React.useContext(ThemeContext);
}

function readStoredMode(): AppThemeMode | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage can be unavailable in private contexts.
  }
  return null;
}

function writeStoredMode(mode: AppThemeMode) {
  try {
    window.localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Ignore persistence failures; the in-page choice still applies.
  }
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  // Light is the SSR default; on the first client effect we honour a pinned
  // choice, or resolve the OS preference once and pin it from then on.
  const [mode, setModeState] = React.useState<AppThemeMode>("light");

  React.useEffect(() => {
    const stored = readStoredMode();
    if (stored) {
      setModeState(stored);
      return;
    }
    const prefersDark =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    setModeState(prefersDark ? "dark" : "light");
  }, []);

  const setMode = React.useCallback((next: AppThemeMode) => {
    setModeState(next);
    writeStoredMode(next);
  }, []);

  const toggleMode = React.useCallback(() => {
    setModeState((current) => {
      const next: AppThemeMode = current === "dark" ? "light" : "dark";
      writeStoredMode(next);
      return next;
    });
  }, []);

  const value = React.useMemo(
    () => ({ mode, setMode, toggleMode }),
    [mode, setMode, toggleMode],
  );

  return (
    <ThemeContext.Provider value={value}>
      <MayProvider
        className="mrps-root"
        theme={{ mode }}
        linkComponent={NextLink}
        host={{ max: 3 }}
      >
        {children}
      </MayProvider>
    </ThemeContext.Provider>
  );
}
