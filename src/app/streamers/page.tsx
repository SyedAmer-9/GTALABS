import type { Metadata } from "next";
import StreamersPageClient from "./StreamersPageClient";

export const metadata: Metadata = {
  title: "Live GTA Streamers — Los Santos Hub",
  description: "See which GTA streamers are live right now on Twitch and Kick, with viewer counts refreshed every minute.",
  openGraph: {
    title: "Live GTA Streamers",
    description: "Live-updating grid of GTA streamers on Twitch and Kick.",
  },
};

export default function StreamersPage() {
  return <StreamersPageClient />;
}
