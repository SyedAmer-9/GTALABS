"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useVehicles } from "@/hooks/api-hooks";
import type { Vehicle } from "@/data/mock";

const CLASSES = ["All", "Sports", "Super", "Motorcycles", "SUVs", "Muscle", "Sedans"] as const;
type SortKey = "name" | "speed" | "acceleration" | "handling" | "price";

function Bar({ value }: { value: number }) {
  return (
    <div className="h-1.5 w-full rounded-full bg-secondary">
      <div className="h-full rounded-full bg-gradient-to-r from-neon-pink to-neon-yellow" style={{ width: `${value}%` }} />
    </div>
  );
}

export default function VehiclesPageClient() {
  const { data, isPending, error } = useVehicles();
  const [cls, setCls] = useState<(typeof CLASSES)[number]>("All");
  const [sort, setSort] = useState<SortKey>("speed");
  const [dir, setDir] = useState<"asc" | "desc">("desc");

  const rows = useMemo<Vehicle[]>(() => {
    if (!data) return [];
    let out = cls === "All" ? [...data.data] : data.data.filter((v) => v.class === cls);
    out.sort((a, b) => {
      const av = a[sort]; const bv = b[sort];
      if (typeof av === "string" && typeof bv === "string") return dir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      return dir === "asc" ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });
    return out;
  }, [data, cls, sort, dir]);

  const toggleSort = (k: SortKey) => {
    if (k === sort) setDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSort(k); setDir(k === "name" ? "asc" : "desc"); }
  };

  const arrow = (k: SortKey) => (sort === k ? (dir === "asc" ? "▲" : "▼") : "");

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
        <span className="text-neon-pink">Vehicle</span> Database
      </h1>
      <p className="mt-2 text-muted-foreground">Filter by class, sort by any stat. Click a row for full details.</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {CLASSES.map((c) => (
          <button
            key={c}
            onClick={() => setCls(c)}
            className={`rounded-md border px-3 py-1.5 font-display text-xs uppercase tracking-wider ${
              cls === c ? "border-neon-pink bg-neon-pink/10 text-neon-pink" : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {isPending && <div className="mt-8 text-muted-foreground">Loading vehicles…</div>}
      {error && <div className="mt-8 text-destructive">Failed to load vehicles.</div>}

      {data && (
        <div className="mt-6 overflow-hidden rounded-lg border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-secondary/60 font-display text-xs uppercase tracking-widest text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 text-left"></th>
                  <th className="cursor-pointer px-4 py-3 text-left" onClick={() => toggleSort("name")}>Name {arrow("name")}</th>
                  <th className="px-4 py-3 text-left">Class</th>
                  <th className="cursor-pointer px-4 py-3 text-left" onClick={() => toggleSort("speed")}>Speed {arrow("speed")}</th>
                  <th className="cursor-pointer px-4 py-3 text-left" onClick={() => toggleSort("acceleration")}>Accel {arrow("acceleration")}</th>
                  <th className="cursor-pointer px-4 py-3 text-left" onClick={() => toggleSort("handling")}>Handling {arrow("handling")}</th>
                  <th className="cursor-pointer px-4 py-3 text-right" onClick={() => toggleSort("price")}>Price {arrow("price")}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((v) => (
                  <tr key={v.slug} className="border-t border-border/60 hover:bg-secondary/40">
                    <td className="px-4 py-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={v.thumbnail} alt="" className="h-10 w-16 rounded object-cover" loading="lazy" />
                    </td>
                    <td className="px-4 py-3">
                      <Link href={`/vehicles/${v.slug}`} className="font-display uppercase tracking-wider hover:text-neon-pink">
                        {v.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{v.class}</td>
                    <td className="min-w-[110px] px-4 py-3"><Bar value={v.speed} /></td>
                    <td className="min-w-[110px] px-4 py-3"><Bar value={v.acceleration} /></td>
                    <td className="min-w-[110px] px-4 py-3"><Bar value={v.handling} /></td>
                    <td className="px-4 py-3 text-right font-mono text-neon-yellow">${v.price.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
