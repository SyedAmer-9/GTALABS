import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "GTA-Labs",
  description: "Interactive Los Santos map, live streamers, guides, and vehicles for GTA fans.",
  openGraph: {
    title: "GTA-Labs",
    description: "Interactive Los Santos map, live streamers, guides, and vehicles for GTA fans.",
  },
};

const tiles = [
  { href: "/map", label: "Interactive Map", desc: "Pin-drop the whole city — heists, collectibles, easter eggs.", accent: "from-neon-pink to-neon-purple" },
  { href: "/streamers", label: "Live Streamers", desc: "Who's live right now across Twitch and Kick.", accent: "from-neon-purple to-neon-pink" },
  { href: "/guides", label: "Guides", desc: "Heists, money-making, missions, and beginner tips.", accent: "from-neon-yellow to-neon-pink" },
  { href: "/vehicles", label: "Vehicles", desc: "Full stat database — sortable, filterable, ranked.", accent: "from-neon-purple to-neon-yellow" },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20">
      <div className="max-w-3xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neon-yellow/40 bg-neon-yellow/5 px-3 py-1 font-display text-xs uppercase tracking-widest text-neon-yellow">
          <span className="h-1.5 w-1.5 rounded-full bg-neon-yellow" /> Unofficial Fan Hub
        </div>
        <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-7xl">
          Welcome to <span className="text-neon-pink">Los Santos</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">
          Everything a GTA player needs in one gritty, neon-lit hub. Streams, heist maps,
          guides, and vehicle stats — all in one place.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/map" className="btn-neon rounded-md px-6 py-3 text-sm">Open the map</Link>
          <Link href="/streamers" className="rounded-md border border-border px-6 py-3 font-display text-sm uppercase tracking-wider hover:bg-secondary">
            See who's live
          </Link>
        </div>
      </div>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.href} href={t.href} className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 transition hover:border-neon-pink/60">
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${t.accent}`} />
            <h3 className="font-display text-xl uppercase tracking-wider">{t.label}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
            <div className="mt-4 font-display text-xs uppercase tracking-widest text-neon-pink opacity-0 transition group-hover:opacity-100">
              Enter →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
