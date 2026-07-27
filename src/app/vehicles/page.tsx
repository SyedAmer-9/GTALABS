import type { Metadata } from "next";
import VehiclesPageClient from "./VehiclesPageClient";

export const metadata: Metadata = {
  title: "GTA Vehicle Database — Los Santos Hub",
  description: "Sortable, filterable database of GTA vehicles with stats, class, and in-game prices.",
  openGraph: {
    title: "GTA Vehicle Database",
    description: "All vehicles, all stats, sortable and filterable.",
  },
};

export default function VehiclesPage() {
  return <VehiclesPageClient />;
}
