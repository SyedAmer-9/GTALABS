import { NextResponse } from "next/server";
import { GUIDES } from "@/data/mock";

export async function GET() {
  return NextResponse.json({ data: GUIDES });
}
