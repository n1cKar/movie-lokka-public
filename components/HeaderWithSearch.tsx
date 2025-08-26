// HeaderWithSearch.tsx
"use client";

import { useState } from "react";
import type { TMDBMovie } from "@/types/tmdb";

export default function HeaderWithSearch({
  onResults,
}: {
  onResults?: (movies: TMDBMovie[]) => void;
}) {
  const [q, setQ] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = q.trim();
    if (!trimmed) return;

    try {
      const res = await fetch(`/api/movies/search?q=${encodeURIComponent(trimmed)}`);
      if (!res.ok) throw new Error("Search failed");
      const data: TMDBMovie[] = await res.json();
      if (onResults) onResults(data);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="flex items-center justify-between w-full max-w-4xl">
      {/* App Name */}
      <a href="./" className="text-2xl font-bold text-orange-500">
        🎬 Movie Lokka
      </a>

      {/* Search Form */}
      <form onSubmit={submit} className="flex gap-2 w-full max-w-md">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search movies…"
          className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-black dark:text-white"
        />
        <button
          type="submit"
          className="px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-medium transition"
        >
          Search
        </button>
      </form>
    </div>
  );
}
