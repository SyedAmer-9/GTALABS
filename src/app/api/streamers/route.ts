import { NextResponse } from "next/server";
import { STREAMERS } from "@/data/mock";

export async function GET() {
  // Simulate small viewer count drift so polling shows visible changes.
  const data = STREAMERS.map((s) => ({
    ...s,
    viewer_count: s.is_live
      ? Math.max(0, s.viewer_count + Math.floor((Math.random() - 0.5) * 400))
      : 0,
  }));
  return NextResponse.json({ data, refreshed_at: new Date().toISOString() });
}
