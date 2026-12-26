import type { Metadata } from "next";
import { VaultPortal } from "@/components/vault/VaultPortal";

export const metadata: Metadata = {
  title: "Vault",
  description: "Private links and services.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function VaultPage() {
  return <VaultPortal />;
}
