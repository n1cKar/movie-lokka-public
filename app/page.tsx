"use client";

import { useEffect, useState } from "react";
import HeaderWithSearch from "@/components/HeaderWithSearch";
import MovieCard from "@/components/MovieCard";
import Modal from "@/components/Modal";
import type { TMDBMovie } from "@/types/tmdb";
import { motion } from "framer-motion";

export default function Home() {
  const [movies, setMovies] = useState<TMDBMovie[]>([]);
  const [active, setActive] = useState<TMDBMovie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch popular movies on first load
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/movies/popular");
        if (!res.ok) throw new Error("Failed to load popular movies");
        const data: TMDBMovie[] = await res.json();
        setMovies(data);
      } catch (err: unknown) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Helper URLs
  const justWatchUrl = (movie: TMDBMovie) =>
    `https://www.justwatch.com/search?q=${encodeURIComponent(movie.title)}`;

  const tmdbUrl = (movie: TMDBMovie) => {
    const year = movie.release_date?.slice(0, 4) ?? "";
    return `https://www.themoviedb.org/search?query=${encodeURIComponent(
      movie.title
    )}${year ? `%20${year}` : ""}`;
  };

  return (
    <div className="bg-black text-orange-400 min-h-screen pt-28 px-4 space-y-6">
      {/* Fixed Header with Search */}
      <div className="fixed top-0 left-0 w-full z-50 bg-gray-950 border-b border-zinc-800 p-4 flex justify-center">
        <HeaderWithSearch onResults={setMovies} />
      </div>

      {/* Error Message */}
      {error && (
        <div className="card p-4 text-red-500 bg-black border border-red-700">
          {error}
        </div>
      )}

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="card h-[320px] animate-pulse bg-orange-900 rounded-xl"
            />
          ))}
        </div>
      ) : movies.length === 0 ? (
        <div className="opacity-75">No results found.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {movies.map((movie, idx) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              viewport={{ once: true }}
            >
              <MovieCard movie={movie} onClick={setActive} />
            </motion.div>
          ))}
        </div>
      )}

      {/* Movie Modal */}
      <Modal open={!!active} onClose={() => setActive(null)} title={active?.title}>
        {active && (
          <>
            <p className="opacity-80 text-sm">
              {active.release_date} • ⭐ {active.vote_average?.toFixed(1) ?? "N/A"}
            </p>
            <p className="opacity-90">{active.overview || "No description."}</p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={justWatchUrl(active)}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-medium transition"
              >
                Where to watch
              </a>
              <a
                href={tmdbUrl(active)}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl border border-orange-400 text-orange-300 hover:bg-orange-800 transition"
              >
                View on TMDB
              </a>
              <a
                href={`https://www.google.com/search?q=${encodeURIComponent(active.title + " watch")}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl border border-orange-300 text-orange-200 hover:bg-orange-700 transition"
              >
                Google search
              </a>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
