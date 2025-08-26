import { NextRequest, NextResponse } from "next/server";
import { fetchSearch } from "@/lib/tmdb";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get("q") ?? "").trim();

    if (!q) {
        return NextResponse.json([], { status: 200 });
    }

    try {
        const data = await fetchSearch(q);
        return NextResponse.json(data.results);
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : "Unknown error";
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
