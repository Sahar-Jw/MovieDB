"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";

type MovieSummary = {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
};

type CastMember = {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
};

type Video = {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
};

type MovieDetails = {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  runtime: number;
  genres: { id: number; name: string }[];
  tagline: string;
  status: string;
  credits?: { cast: CastMember[] };
  videos?: { results: Video[] };
  recommendations?: { results: MovieSummary[] };
};

export default function MovieDetailsPage() {
  const params = useParams();
  const id = params?.id as string;
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchMovie = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/movies/${id}`);
        if (!response.ok) throw new Error("Failed to fetch movie");
        const data = await response.json();
        setMovie(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  const trailer = useMemo(() => {
    return movie?.videos?.results.find(
      (video) => video.site === "YouTube" && (video.type === "Trailer" || video.type === "Teaser")
    );
  }, [movie]);

  if (loading) return <div className="flex h-screen items-center justify-center bg-gray-900 text-white">Loading...</div>;
  if (error) return <div className="flex h-screen items-center justify-center bg-gray-900 text-red-400">Error: {error}</div>;
  if (!movie) return <div className="flex h-screen items-center justify-center bg-gray-900 text-white">Movie not found</div>;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <section
        className="relative overflow-hidden bg-gray-950"
        style={{
          backgroundImage: movie.backdrop_path
            ? `url("https://image.tmdb.org/t/p/w1280${movie.backdrop_path}")`
            : undefined,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/85 to-gray-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />

        <div className="container relative mx-auto px-4 py-10 md:py-16">
          <Link href="/" className="mb-8 inline-block text-yellow-400 hover:text-yellow-300">
            Back to Movies
          </Link>

          <div className="flex flex-col gap-8 md:flex-row">
            <img
              src={
                movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : "/placeholder-hero.jpg"
              }
              alt={movie.title}
              className="w-full rounded-lg shadow-2xl md:w-80"
            />

            <div className="max-w-3xl">
              <h1 className="text-4xl font-black leading-tight md:text-6xl">{movie.title}</h1>
              {movie.tagline && <p className="mt-3 text-xl italic text-gray-300">{movie.tagline}</p>}

              <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
                <span className="rounded bg-yellow-400 px-3 py-1 text-gray-950">
                  Rating {movie.vote_average.toFixed(1)}
                </span>
                <span className="rounded bg-white/15 px-3 py-1">{movie.release_date?.split("-")[0]}</span>
                {movie.runtime > 0 && <span className="rounded bg-white/15 px-3 py-1">{movie.runtime} min</span>}
                <span className="rounded bg-white/15 px-3 py-1">{movie.status}</span>
              </div>

              {movie.genres?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span key={genre.id} className="rounded-full bg-gray-800 px-3 py-1 text-sm text-gray-200">
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-200">{movie.overview}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto space-y-12 px-4 py-10">
        {trailer && (
          <section>
            <h2 className="mb-5 text-2xl font-bold">Trailer</h2>
            <div className="aspect-video overflow-hidden rounded-lg bg-black shadow-2xl">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}`}
                title={trailer.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </section>
        )}

        {movie.credits?.cast?.length ? (
          <section>
            <h2 className="mb-5 text-2xl font-bold">Top Cast</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {movie.credits.cast.slice(0, 6).map((person) => (
                <div key={person.id} className="overflow-hidden rounded-lg bg-gray-800">
                  <img
                    src={
                      person.profile_path
                        ? `https://image.tmdb.org/t/p/w300${person.profile_path}`
                        : "/placeholder-hero.jpg"
                    }
                    alt={person.name}
                    className="h-56 w-full object-cover"
                  />
                  <div className="p-3">
                    <h3 className="font-semibold">{person.name}</h3>
                    <p className="mt-1 text-sm text-gray-400">{person.character}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {movie.recommendations?.results?.length ? (
          <section>
            <h2 className="mb-5 text-2xl font-bold">Recommended Movies</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {movie.recommendations.results.slice(0, 6).map((recommendation) => (
                <Link
                  key={recommendation.id}
                  href={`/movie/${recommendation.id}`}
                  className="overflow-hidden rounded-lg bg-gray-800 transition-transform hover:-translate-y-1"
                >
                  <img
                    src={
                      recommendation.poster_path
                        ? `https://image.tmdb.org/t/p/w500${recommendation.poster_path}`
                        : "/placeholder-hero.jpg"
                    }
                    alt={recommendation.title}
                    className="h-72 w-full object-cover"
                  />
                  <div className="p-3">
                    <h3 className="truncate font-semibold">{recommendation.title}</h3>
                    <div className="mt-2 flex justify-between text-sm text-gray-400">
                      <span>{recommendation.release_date?.split("-")[0]}</span>
                      <span>{recommendation.vote_average.toFixed(1)}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
