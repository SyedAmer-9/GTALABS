"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useGuides } from "@/hooks/api-hooks";
import type { Guide } from "@/data/mock";

const CATS = ["All", "Missions", "Heists", "Money-Making", "Vehicles", "Beginner Tips"] as const;

export default function GuidesPageClient() {
  const { data, isPending, error } = useGuides();
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");

  const filtered = useMemo<Guide[]>(() => {
    if (!data) return [];
    return cat === "All" ? data.data : data.data.filter((g) => g.category === cat);
  }, [data, cat]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
        GTA <span className="text-neon-pink">Guides</span>
      </h1>
      <p className="mt-2 text-muted-foreground">Curated walkthroughs, strategies, and tips.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-md border px-3 py-1.5 font-display text-xs uppercase tracking-wider transition ${
              cat === c ? "border-neon-pink bg-neon-pink/10 text-neon-pink" : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {isPending && <div className="mt-8 text-muted-foreground">Loading guides…</div>}
      {error && <div className="mt-8 text-destructive">Failed to load guides.</div>}

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="group overflow-hidden rounded-lg border border-border bg-card transition hover:border-neon-pink/60"
          >
            <div className="aspect-[16/9] overflow-hidden bg-secondary">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.thumbnail} alt="" className="h-full w-full object-cover transition group-hover:scale-105" loading="lazy" />
            </div>
            <div className="p-4">
              <span className="font-display text-[10px] uppercase tracking-widest text-neon-yellow">{g.category}</span>
              <h3 className="mt-1 font-display text-lg uppercase leading-tight">{g.title}</h3>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{g.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
