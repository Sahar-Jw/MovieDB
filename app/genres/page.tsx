"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Genre = {
  id: number;
  name: string;
};

type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
};

export default function GenresPage() {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loadingGenres, setLoadingGenres] = useState(true);
  const [loadingMovies, setLoadingMovies] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await fetch("/api/genres");
        if (!response.ok) throw new Error("Failed to fetch genres");
        const data = await response.json();
        const nextGenres = data.genres || [];

        setGenres(nextGenres);
        setSelectedGenre(nextGenres[0] || null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoadingGenres(false);
      }
    };

    fetchGenres();
  }, []);

  useEffect(() => {
    if (!selectedGenre) return;

    const fetchMovies = async () => {
      setLoadingMovies(true);
      try {
        const response = await fetch(`/api/movies/discover?genre=${selectedGenre.id}`);
        if (!response.ok) throw new Error("Failed to fetch movies");
        const data = await response.json();
        setMovies(data.results || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoadingMovies(false);
      }
    };

    fetchMovies();
  }, [selectedGenre]);

  if (loadingGenres) {
    return <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">Loading genres...</div>;
  }

  if (error) {
    return <div className="flex min-h-screen items-center justify-center bg-gray-900 text-red-400">Error: {error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 px-4 py-10 text-white">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold">Browse by Genre</h1>
          <p className="mt-2 max-w-2xl text-gray-400">
            Pick a genre and discover popular movies from TMDB.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {genres.map((genre) => {
            const isActive = selectedGenre?.id === genre.id;

            return (
              <button
                key={genre.id}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-yellow-400 text-gray-950"
                    : "bg-gray-800 text-gray-200 hover:bg-gray-700 hover:text-yellow-300"
                }`}
              >
                {genre.name}
              </button>
            );
          })}
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">{selectedGenre?.name || "Movies"}</h2>
          {loadingMovies && <span className="text-sm text-gray-400">Loading movies...</span>}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {movies.map((movie) => (
            <Link
              key={movie.id}
              href={`/movie/${movie.id}`}
              className="overflow-hidden rounded-lg bg-gray-800 shadow-lg transition-transform hover:-translate-y-1 hover:shadow-2xl"
            >
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "/placeholder-hero.jpg"
                }
                alt={movie.title}
                className="h-80 w-full object-cover"
              />
              <div className="p-5">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold leading-tight">{movie.title}</h3>
                  <span className="rounded bg-yellow-400 px-2 py-1 text-sm font-bold text-gray-950">
                    {movie.vote_average.toFixed(1)}
                  </span>
                </div>
                <p className="mb-3 line-clamp-3 text-sm leading-6 text-gray-300">{movie.overview}</p>
                <p className="text-sm text-gray-500">{movie.release_date?.split("-")[0]}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
