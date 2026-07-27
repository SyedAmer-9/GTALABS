import type { Metadata } from "next";
import DynamicMap from "./DynamicMap";

export const metadata: Metadata = {
  title: "Interactive Los Santos Map — Los Santos Hub",
  description: "Explore heists, collectibles, easter eggs, and businesses across Los Santos on a filterable interactive map.",
  openGraph: {
    title: "Interactive Los Santos Map",
    description: "Filterable pins for heists, collectibles, easter eggs, and businesses.",
  },
};

export default function MapPage() {
  return <DynamicMap />;
}