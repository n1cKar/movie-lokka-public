import { NextResponse } from "next/server";
import { fetchPopular } from "@/lib/tmdb";

export async function GET() {
  try {
    const data = await fetchPopular();
    return NextResponse.json(data.results);
  } catch (e: unknown) {
  const message = e instanceof Error ? e.message : "Unknown error";
  return NextResponse.json({ error: message }, { status: 500 });
  }
}
