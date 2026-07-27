"use client";

import { useMemo, useState } from "react";
import { MapContainer, ImageOverlay, Marker, Popup } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import L from "leaflet";
import { MAP_MARKERS, type MapMarker } from "@/data/mock";

const CATEGORIES = ["Heists", "Collectibles", "Easter Eggs", "Businesses"] as const;
const CATEGORY_COLORS: Record<MapMarker["category"], string> = {
  "Heists": "var(--neon-pink)",
  "Collectibles": "var(--neon-yellow)",
  "Easter Eggs": "var(--neon-purple)",
  "Businesses": "var(--neon-green)",
};

// ---------------------------------------------------------------------------
// Real map image config. MAP_MARKERS use 0-100 percentage coordinates (see
// src/data/mock.ts), so we don't need the image's exact pixel dimensions —
// we just need its ASPECT RATIO, so percentages map onto it correctly
// without stretching. Keep this matching your real map image's aspect ratio.
// ---------------------------------------------------------------------------
const MAP_IMAGE_URL = "/map/los-santos.png";
const MAP_ASPECT_WIDTH = 100;
const MAP_ASPECT_HEIGHT = 70;

function percentToLatLng(m: MapMarker): [number, number] {
  return [(m.y / 100) * MAP_ASPECT_HEIGHT, (m.x / 100) * MAP_ASPECT_WIDTH];
}

function buildIcon(category: MapMarker["category"]) {
  return L.divIcon({
    className: "gta-map-marker",
    html: `<span style="
      display:block;width:14px;height:14px;border-radius:9999px;
      background:${CATEGORY_COLORS[category]};
      box-shadow:0 0 8px 2px color-mix(in oklab, ${CATEGORY_COLORS[category]} 60%, transparent);
      border:2px solid rgba(10,10,13,0.9);
    "></span>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
    popupAnchor: [0, -10],
  });
}

export default function MapPageClient() {
  const [active, setActive] = useState<Set<MapMarker["category"]>>(new Set(CATEGORIES));
  const [selected, setSelected] = useState<MapMarker | null>(null);

  const visible = useMemo(() => MAP_MARKERS.filter((m) => active.has(m.category)), [active]);

  const toggle = (c: MapMarker["category"]) => {
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(c)) next.delete(c); else next.add(c);
      return next;
    });
  };

  const bounds: L.LatLngBoundsLiteral = [[0, 0], [MAP_ASPECT_HEIGHT, MAP_ASPECT_WIDTH]];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="font-display text-4xl font-bold uppercase tracking-tight sm:text-5xl">
          Los Santos <span className="text-neon-pink">Interactive Map</span>
        </h1>
        <p className="mt-2 text-muted-foreground">Click any pin for full details. Filter by category to focus your hunt.</p>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const on = active.has(c);
          return (
            <button
              key={c}
              onClick={() => toggle(c)}
              className={`flex items-center gap-2 rounded-md border px-3 py-1.5 font-display text-xs uppercase tracking-wider transition ${
                on ? "border-border bg-secondary text-foreground" : "border-border/50 text-muted-foreground opacity-60"
              }`}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: CATEGORY_COLORS[c] }} />
              {c}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="relative overflow-hidden rounded-lg border border-border bg-card h-[70vh] min-h-[420px]">
          <MapContainer
            crs={L.CRS.Simple}
            bounds={bounds}
            maxBounds={bounds}
            maxBoundsViscosity={1.0}
            minZoom={-2}
            maxZoom={3}
            zoomControl
            className="w-full h-full"
            style={{ background: "#0a0a0d" }}
          >
            <ImageOverlay url={MAP_IMAGE_URL} bounds={bounds} />

            <MarkerClusterGroup chunkedLoading maxClusterRadius={40}>
              {visible.map((m) => (
                <Marker
                  key={m.id}
                  position={percentToLatLng(m)}
                  icon={buildIcon(m.category)}
                  eventHandlers={{ click: () => setSelected(m) }}
                >
                  <Popup>
                    <div className="min-w-[160px]">
                      <p className="font-display text-sm font-bold">{m.name}</p>
                      <p className="text-xs uppercase tracking-wide" style={{ color: CATEGORY_COLORS[m.category] }}>
                        {m.category}
                      </p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MarkerClusterGroup>
          </MapContainer>
        </div>

        <aside className="rounded-lg border border-border bg-card p-4">
          {selected ? (
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-display text-xs uppercase tracking-widest" style={{ color: CATEGORY_COLORS[selected.category] }}>
                  {selected.category}
                </span>
                <button className="text-xs text-muted-foreground hover:text-foreground" onClick={() => setSelected(null)}>close ✕</button>
              </div>
              <h2 className="font-display text-2xl uppercase leading-tight">{selected.name}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{selected.description}</p>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded border border-border p-2">
                  <div className="text-muted-foreground">Coord X</div>
                  <div className="font-mono">{selected.x}</div>
                </div>
                <div className="rounded border border-border p-2">
                  <div className="text-muted-foreground">Coord Y</div>
                  <div className="font-mono">{selected.y}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-sm text-muted-foreground">
              <div className="font-display text-xs uppercase tracking-widest text-foreground">Location details</div>
              <p className="mt-2">Click a pin on the map to see its details here.</p>
              <div className="mt-4 space-y-2">
                {visible.slice(0, 6).map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelected(m)}
                    className="flex w-full items-center gap-2 rounded border border-border/60 px-2 py-1.5 text-left text-xs hover:border-neon-pink/50"
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: CATEGORY_COLORS[m.category] }} />
                    <span className="truncate">{m.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
