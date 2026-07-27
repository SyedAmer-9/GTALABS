"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useVehicles } from "@/hooks/api-hooks";
import type { Vehicle } from "@/data/mock";

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded border border-border bg-card p-3">
      <div className="font-display text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 flex items-baseline gap-2">
        <span className="font-display text-2xl">{value}</span>
        <span className="text-xs text-muted-foreground">/100</span>
      </div>
      <div className="mt-2 h-1.5 w-full rounded-full bg-secondary">
        <div className="h-full rounded-full bg-gradient-to-r from-neon-pink to-neon-yellow" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function VehicleDetailClient({ slug }: { slug: string }) {
  const { data, isPending, error } = useVehicles();
  if (isPending) return <div className="mx-auto max-w-5xl px-4 py-12 text-muted-foreground">Loading…</div>;
  if (error) return <div className="mx-auto max-w-5xl px-4 py-12 text-destructive">Failed to load.</div>;

  const v = data.data.find((x) => x.slug === slug);
  if (!v) return notFound();

  const similar: Vehicle[] = data.data.filter((x) => x.class === v.class && x.slug !== v.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link href="/vehicles" className="font-display text-xs uppercase tracking-widest text-muted-foreground hover:text-neon-pink">
        ← Back to vehicles
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="overflow-hidden rounded-lg border border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={v.thumbnail} alt={v.name} className="w-full object-cover" />
        </div>
        <div>
          <span className="font-display text-xs uppercase tracking-widest text-neon-yellow">{v.class}</span>
          <h1 className="mt-1 font-display text-4xl font-bold uppercase leading-none sm:text-5xl">{v.name}</h1>
          <p className="mt-3 text-muted-foreground">{v.description}</p>
          <div className="mt-4 inline-flex items-baseline gap-2 rounded-md border border-neon-yellow/50 bg-neon-yellow/5 px-4 py-2">
            <span className="font-display text-xs uppercase tracking-widest text-muted-foreground">In-game price</span>
            <span className="font-mono text-xl text-neon-yellow">${v.price.toLocaleString()}</span>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Stat label="Speed" value={v.speed} />
            <Stat label="Acceleration" value={v.acceleration} />
            <Stat label="Handling" value={v.handling} />
            <Stat label="Braking" value={v.braking} />
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl uppercase tracking-wider">Similar Vehicles</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {similar.map((s) => (
              <Link key={s.slug} href={`/vehicles/${s.slug}`} className="group overflow-hidden rounded-lg border border-border bg-card transition hover:border-neon-pink/60">
                <div className="aspect-[16/9] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.thumbnail} alt="" className="h-full w-full object-cover transition group-hover:scale-105" />
                </div>
                <div className="p-3">
                  <div className="font-display uppercase tracking-wider">{s.name}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{s.class} · ${s.price.toLocaleString()}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
