import type { Metadata } from "next";
import GuidesPageClient from "./GuidesPageClient";

export const metadata: Metadata = {
  title: "GTA Guides — Los Santos Hub",
  description: "Heist walkthroughs, money-making strategies, mission guides, and beginner tips for Grand Theft Auto.",
  openGraph: {
    title: "GTA Guides",
    description: "Heist, money-making, missions, and beginner tips for GTA.",
  },
};

export default function GuidesPage() {
  return <GuidesPageClient />;
}
