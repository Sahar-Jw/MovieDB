"use client";

import { useEffect, useState } from "react";

type TMDBMovie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
};

type MovieGridProps = {
  apiEndpoint: string;
  title: string;
};

export default function MovieGrid({ apiEndpoint, title }: MovieGridProps) {
  const [movies, setMovies] = useState<TMDBMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const response = await fetch(apiEndpoint);
        if (!response.ok) throw new Error("Failed to fetch movies");
        const data = await response.json();
        setMovies(data.results || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [apiEndpoint]);

  if (loading) return <div className="flex justify-center items-center h-screen">Loading movies...</div>;
  if (error) return <div className="flex justify-center items-center h-screen text-red-500">Error: {error}</div>;

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">{title}</h1>
      {movies.length === 0 ? (
        <p className="text-gray-500 text-center text-lg">No movies found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <div key={movie.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-64 object-cover rounded-md mb-4"
              />
              <h2 className="text-xl font-semibold mb-2 truncate">{movie.title}</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-2 line-clamp-3">{movie.overview}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{movie.release_date?.split("-")[0]}</span>
                <span className="text-yellow-500 font-bold">⭐ {movie.vote_average}</span>
              </div>
              <a
                href={`/movie/${movie.id}`}
                className="block mt-4 bg-blue-500 text-white py-2 px-4 rounded text-center hover:bg-blue-600 transition-colors"
              >
                View Details
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}