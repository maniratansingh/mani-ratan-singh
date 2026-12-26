import type { Metadata } from "next";
import { ConnectSection } from "@/components/sections/ConnectSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact information for Mani Ratan Singh.",
  alternates: { canonical: "/connect" },
};

export default function ConnectPage() {
  return <ConnectSection standalone />;
}
