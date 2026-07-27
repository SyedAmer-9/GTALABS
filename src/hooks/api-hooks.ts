"use client";

import { useQuery, queryOptions } from "@tanstack/react-query";
import type { Streamer, Guide, Vehicle } from "@/data/mock";

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json() as Promise<T>;
}

export const streamersQuery = queryOptions({
  queryKey: ["streamers"],
  queryFn: () => getJson<{ data: Streamer[]; refreshed_at: string }>("/api/streamers"),
  refetchInterval: 60_000,
  staleTime: 30_000,
});

export const guidesQuery = queryOptions({
  queryKey: ["guides"],
  queryFn: () => getJson<{ data: Guide[] }>("/api/guides"),
  staleTime: 5 * 60_000,
});

export const vehiclesQuery = queryOptions({
  queryKey: ["vehicles"],
  queryFn: () => getJson<{ data: Vehicle[] }>("/api/vehicles"),
  staleTime: 5 * 60_000,
});

export const useStreamers = () => useQuery(streamersQuery);
export const useGuides = () => useQuery(guidesQuery);
export const useVehicles = () => useQuery(vehiclesQuery);
