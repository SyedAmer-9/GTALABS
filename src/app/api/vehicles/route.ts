import { NextResponse } from "next/server";
import { VEHICLES } from "@/data/mock";

export async function GET() {
  return NextResponse.json({ data: VEHICLES });
}
