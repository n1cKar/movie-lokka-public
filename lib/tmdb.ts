import { TMDBListResponse } from "@/types/tmdb";

const BASE_URL = "https://api.themoviedb.org/3";

const apiKey = process.env.TMDB_API_KEY;
if (!apiKey) {
  throw new Error("TMDB_API_KEY is not set in environment.");
}

export async function fetchPopular(): Promise<TMDBListResponse> {
  const res = await fetch(`${BASE_URL}/movie/popular?api_key=${apiKey}`, {
    // server-side only
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch popular movies");
  }
  return res.json();
}

export async function fetchSearch(query: string): Promise<TMDBListResponse> {
  const url = `${BASE_URL}/search/movie?api_key=${apiKey}&query=${encodeURIComponent(
    query
  )}`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Failed to search movies");
  }
  return res.json();
}
