"use client";

import Image from "next/image";
import { TMDBMovie } from "@/types/tmdb";
import { motion } from "framer-motion";

interface Props {
  movie: TMDBMovie;
  onClick: (movie: TMDBMovie) => void;
}

export default function MovieCard({ movie, onClick }: Props) {
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <motion.button
      onClick={() => onClick(movie)}
      aria-label={`Open ${movie.title}`}
      className="card w-full sm:w-40 md:w-44 lg:w-48 xl:w-52 bg-zinc-900 rounded-lg overflow-hidden text-left 
                 hover:shadow-lg hover:shadow-orange-500/30 transition-shadow flex-shrink-0"
      // 👇 Animation config
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: false, amount: 0.2 }}
    >
      {/* Poster */}
      <div className="relative w-full aspect-[2/3] bg-zinc-800">
        {poster ? (
          <Image
            src={poster}
            alt={movie.title}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm text-zinc-500">
            No image
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3 h-24 flex flex-col justify-between">
        <h3 className="font-semibold line-clamp-2 text-white text-sm">{movie.title}</h3>
        <p className="text-xs mt-1 text-zinc-400">
          ⭐ {movie.vote_average?.toFixed(1) ?? "N/A"} • {movie.release_date || "—"}
        </p>
      </div>
    </motion.button>
  );
}
