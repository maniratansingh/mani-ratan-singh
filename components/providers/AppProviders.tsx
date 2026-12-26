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

/** Browser chrome colours: page background in light, pure black in dark. */
const THEME_COLORS: Record<AppThemeMode, string> = {
  light: "#f5f5f7",
  dark: "#000000",
};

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

/**
 * Tells the whole browser about the active theme:
 * - `<html data-mrps-theme>` + `color-scheme` so overscroll, native controls
 *   and Safari/Chrome UI render in the site's theme;
 * - every `meta[name="theme-color"]` so Safari's Liquid Glass toolbar and
 *   Chrome's address bar tint themselves to match — whether the visitor
 *   arrived on a light or dark system, or switched inside the page.
 */
function applyBrowserTheme(mode: AppThemeMode) {
  const root = document.documentElement;
  root.setAttribute("data-mrps-theme", mode);
  root.style.colorScheme = mode;

  let metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
  if (metas.length === 0) {
    const meta = document.createElement("meta");
    meta.setAttribute("name", "theme-color");
    document.head.appendChild(meta);
    metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]');
  }
  metas.forEach((meta) => {
    meta.removeAttribute("media");
    meta.setAttribute("content", THEME_COLORS[mode]);
  });
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  // Light is the SSR default; on the first client effect we honour a pinned
  // choice, or resolve the OS preference once and follow it until the visitor
  // explicitly picks Light or Dark.
  const [mode, setModeState] = React.useState<AppThemeMode>("light");
  const firstApply = React.useRef(true);

  React.useEffect(() => {
    const stored = readStoredMode();
    if (stored) {
      setModeState(stored);
      return;
    }

    const query =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-color-scheme: dark)")
        : null;
    if (!query) return;

    setModeState(query.matches ? "dark" : "light");

    // Before the visitor has chosen a theme, keep following the browser/OS
    // live (e.g. the system flips to dark at sunset). A manual Dark/Light
    // choice is saved and always wins afterwards.
    const onChange = (event: MediaQueryListEvent) => {
      if (readStoredMode()) return;
      setModeState(event.matches ? "dark" : "light");
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // The inline boot script has already painted the right browser theme before
  // first paint, so skip the initial "light" run and only react to changes.
  React.useEffect(() => {
    if (firstApply.current) {
      firstApply.current = false;
      return;
    }
    applyBrowserTheme(mode);
  }, [mode]);

  const setMode = React.useCallback((next: AppThemeMode) => {
    // Update the browser chrome synchronously so the theme reveal (a View
    // Transition snapshot) captures the new background and toolbar tint.
    applyBrowserTheme(next);
    writeStoredMode(next);
    setModeState(next);
  }, []);

  const toggleMode = React.useCallback(() => {
    const next: AppThemeMode = mode === "dark" ? "light" : "dark";
    applyBrowserTheme(next);
    writeStoredMode(next);
    setModeState(next);
  }, [mode]);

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
