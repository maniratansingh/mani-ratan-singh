"use client";

import * as React from "react";
import { AppShell } from "@/components/shell/AppShell";

export function SiteRoot({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
