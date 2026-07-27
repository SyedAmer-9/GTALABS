"use client";

import { useStreamers } from "@/hooks/api-hooks";
import type { Streamer } from "@/data/mock";

function fmt(n: number | null) {
  if (n == null) return "—";
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K`;
  return String(n);
}

function PlatformBadge({ p }: { p: Streamer["platform"] }) {
  const isTwitch = p === "twitch";
  return (
    <span
      className="rounded px-1.5 py-0.5 font-display text-[10px] uppercase tracking-widest"
      style={{
        background: isTwitch ? "oklch(0.5 0.2 295 / 0.2)" : "oklch(0.75 0.22 145 / 0.2)",
        color: isTwitch ? "oklch(0.8 0.2 300)" : "oklch(0.82 0.24 145)",
      }}
    >
      {isTwitch ? "Twitch" : "Kick"}
    </span>
  );
}

function LiveDot({ live }: { live: boolean }) {
  if (!live) return <span className="h-2 w-2 rounded-full bg-muted-foreground/40" />;
  return <span className="pulse-live h-2 w-2 rounded-full" style={{ background: "var(--neon-green)" }} />;
}

function Tile({ s, featured, refreshing }: { s: Streamer; featured?: boolean; refreshing?: boolean }) {
  return (
    <a
      href={s.channel_link}
      target="_blank"
      rel="noreferrer"
      className={`group relative flex flex-col gap-3 rounded-lg border bg-card p-4 transition ${
        featured ? "border-neon-yellow" : "border-border hover:border-neon-pink/60"
      } ${refreshing ? "animate-pulse" : ""}`}
    >
      {featured && (
        <span className="absolute -top-2 left-4 rounded bg-neon-yellow px-2 py-0.5 font-display text-[10px] uppercase tracking-widest text-black">
          Featured
        </span>
      )}
      <div className="flex items-start gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={s.avatar_url}
          alt=""
          className={`shrink-0 rounded-md bg-secondary ${featured ? "h-16 w-16" : "h-12 w-12"}`}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <LiveDot live={s.is_live} />
            <h3 className={`truncate font-display uppercase tracking-wider ${featured ? "text-lg" : "text-base"}`}>{s.name}</h3>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <PlatformBadge p={s.platform} />
            {s.is_live ? (
              <span className="text-xs text-neon-green">● {fmt(s.viewer_count)} watching</span>
            ) : (
              <span className="text-xs text-muted-foreground">Offline</span>
            )}
          </div>
        </div>
      </div>
      <p className="line-clamp-2 text-xs text-muted-foreground">{s.description}</p>
      <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-3 text-xs">
        <span className="text-muted-foreground">{fmt(s.follower_count)} followers</span>
        <span className="font-display uppercase tracking-widest text-neon-pink opacity-0 transition group-hover:opacity-100">Watch →</span>
      </div>
    </a>
  );
}

export default function StreamersPageClient() {
  const { data, isFetching, isPending, error } = useStreamers();

  if (isPending) {
    return <div className="mx-auto max-w-7xl px-4 py-12 text-muted-foreground sm:px-6">Loading streamers…</div>;
  }
  if (error) {
    return <div className="mx-auto max-w-7xl px-4 py-12 text-destructive sm:px-6">Failed to load streamers.</div>;
  }

  const featured = data.data.filter((s) => s.featured);
  const rest = data.data.filter((s) => !s.featured);
  const liveCount = data.data.filter((s) => s.is_live).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
            <span className="text-neon-pink">Live</span> Streamers
          </h1>
          <p className="mt-2 text-muted-foreground">
            {liveCount} live now · refreshes every 60s
            {isFetching && <span className="ml-2 text-neon-yellow">refreshing…</span>}
          </p>
        </div>
      </div>

      {featured.length > 0 && (
        <section className="mb-10">
          <div className="mb-3 flex items-center gap-2">
            <span className="font-display text-xs uppercase tracking-widest text-neon-yellow">★ Featured Partners</span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Sponsored slots</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {featured.map((s) => (
              <Tile key={s.user_id} s={s} featured refreshing={isFetching} />
            ))}
          </div>
        </section>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rest.map((s) => (
          <Tile key={s.user_id} s={s} refreshing={isFetching} />
        ))}
      </div>
    </div>
  );
}
