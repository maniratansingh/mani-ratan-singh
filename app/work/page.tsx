import type { Metadata } from "next";
import { WorkShowcase } from "@/components/sections/WorkShowcase";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects designed and built by Mani Ratan Singh.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <WorkShowcase />;
}
