"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import MovieGrid from "./components/MovieGrid";

type Movie = {
	id: number;
	title: string;
	overview: string;
	poster_path: string;
	backdrop_path: string;
	release_date: string;
	vote_average: number;
	media_type: string;
};

type SectionProps = {
	title: string;
	movies: Movie[];
	seeAllLink: string;
};

function MovieCard({ movie }: { movie: Movie }) {
	return (
		<Link href={`/movie/${movie.id}`} className="group">
			<div className="overflow-hidden rounded-lg bg-gray-800 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
				<div className="relative">
					<img
						src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
						alt={movie.title}
						className="h-72 w-full object-cover"
					/>
					<div className="absolute right-2 top-2 rounded bg-yellow-500 px-2 py-1 text-sm font-bold text-gray-900">
						Rating {movie.vote_average.toFixed(1)}
					</div>
					<div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
				</div>
				<div className="p-4">
					<h3 className="truncate font-semibold text-white">{movie.title}</h3>
					<p className="text-sm text-gray-400">{movie.release_date?.split("-")[0]}</p>
				</div>
			</div>
		</Link>
	);
}

function Section({ title, movies, seeAllLink }: SectionProps) {
	return (
		<section className="mb-12">
			<div className="mb-6 flex items-center justify-between">
				<h2 className="text-2xl font-bold text-white">{title}</h2>
				<Link href={seeAllLink} className="text-yellow-400 transition-colors hover:text-yellow-300">
					See All
				</Link>
			</div>
			<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
				{movies.slice(0, 6).map((movie) => (
					<MovieCard key={movie.id} movie={movie} />
				))}
			</div>
		</section>
	);
}

function HeroSlider({ movies }: { movies: Movie[] }) {
	const slides = useMemo(
		() => movies.filter((movie) => movie.backdrop_path || movie.poster_path).slice(0, 8),
		[movies]
	);
	const [activeIndex, setActiveIndex] = useState(0);

	useEffect(() => {
		setActiveIndex(0);
	}, [slides.length]);

	useEffect(() => {
		if (slides.length <= 1) return;

		const timer = window.setInterval(() => {
			setActiveIndex((current) => (current + 1) % slides.length);
		}, 5500);

		return () => window.clearInterval(timer);
	}, [slides.length]);

	const activeMovie = slides[activeIndex];

	const getMovieImageUrl = (movie: Movie) => {
		if (movie.backdrop_path) {
			return `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`;
		}

		return `https://image.tmdb.org/t/p/w780${movie.poster_path}`;
	};

	if (!activeMovie) {
		return (
			<section className="relative min-h-[60vh] overflow-hidden bg-gray-950 md:min-h-[70vh]">
				<div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/30" />
				<div className="relative z-10 flex min-h-[60vh] items-center px-6 md:min-h-[70vh] md:px-12">
					<div className="max-w-xl">
						<h1 className="text-4xl font-bold text-white md:text-6xl">Welcome to MovieDB</h1>
						<p className="mt-4 text-gray-300">Discover popular movies, ratings, and details.</p>
						<Link
							href="/popular"
							className="mt-6 inline-flex rounded-xl bg-yellow-400 px-7 py-3 font-bold text-gray-950 transition-colors hover:bg-yellow-300"
						>
							Browse Movies
						</Link>
					</div>
				</div>
			</section>
		);
	}

	const showPrevious = () => {
		setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
	};

	const showNext = () => {
		setActiveIndex((current) => (current + 1) % slides.length);
	};

	return (
		<section className="relative min-h-[64vh] overflow-hidden bg-gray-950 md:min-h-[76vh]">
			{slides.map((movie, index) => (
				<div
					key={movie.id}
					aria-hidden="true"
					className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-out ${
						index === activeIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
					}`}
					style={{ backgroundImage: `url("${getMovieImageUrl(movie)}")` }}
				/>
			))}
			<div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />
			<div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-black/20" />

			<div className="relative z-10 flex min-h-[64vh] items-center px-6 py-20 md:min-h-[76vh] md:px-12 lg:px-20">
				<div className="max-w-2xl">
					<div className="mb-4 flex flex-wrap items-center gap-3">
						<span className="rounded-full bg-yellow-400 px-3 py-1 text-sm font-bold text-gray-950">
							Popular
						</span>
						<span className="rounded-full bg-white/15 px-3 py-1 text-sm font-semibold text-white backdrop-blur">
							Rating {activeMovie.vote_average.toFixed(1)}
						</span>
						{activeMovie.release_date && (
							<span className="text-sm font-medium text-gray-300">
								{activeMovie.release_date.split("-")[0]}
							</span>
						)}
					</div>
					<h1 className="text-4xl font-black leading-tight text-white drop-shadow-lg md:text-6xl lg:text-7xl">
						{activeMovie.title}
					</h1>
					<p className="mt-5 line-clamp-3 max-w-xl text-base leading-7 text-gray-200 drop-shadow md:text-lg">
						{activeMovie.overview}
					</p>
					<div className="mt-8 flex flex-wrap gap-4">
						<Link
							href={`/movie/${activeMovie.id}`}
							className="rounded-xl bg-yellow-400 px-8 py-3 text-base font-bold text-gray-950 shadow-lg transition-all hover:bg-yellow-300 hover:shadow-2xl md:px-10 md:py-4"
						>
							View Details
						</Link>
						<Link
							href="/popular"
							className="rounded-xl bg-white/15 px-7 py-3 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/25 md:py-4"
						>
							Browse Movies
						</Link>
					</div>
				</div>
			</div>

			{slides.length > 1 && (
				<>
					<button
						type="button"
						onClick={showPrevious}
						aria-label="Previous popular movie"
						className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-2xl text-white backdrop-blur transition-colors hover:bg-black/70 md:flex"
					>
						{"<"}
					</button>
					<button
						type="button"
						onClick={showNext}
						aria-label="Next popular movie"
						className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-2xl text-white backdrop-blur transition-colors hover:bg-black/70 md:flex"
					>
						{">"}
					</button>
					<div className="absolute bottom-7 left-6 z-20 flex gap-2 md:left-12 lg:left-20">
						{slides.map((movie, index) => (
							<button
								key={movie.id}
								type="button"
								onClick={() => setActiveIndex(index)}
								aria-label={`Show ${movie.title}`}
								className={`h-2.5 rounded-full transition-all ${
									index === activeIndex ? "w-9 bg-yellow-400" : "w-2.5 bg-white/50 hover:bg-white"
								}`}
							/>
						))}
					</div>
				</>
			)}
		</section>
	);
}

function LoadingHome() {
	return (
		<div className="min-h-screen bg-gray-900">
			<div className="relative min-h-[60vh] animate-pulse overflow-hidden bg-gradient-to-r from-gray-900 to-gray-800 md:min-h-[70vh]">
				<div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/30" />
				<div className="absolute left-8 top-1/2 z-20 max-w-xl -translate-y-1/2 space-y-4">
					<div className="h-12 w-3/4 rounded-lg bg-gray-600 md:h-16 lg:h-20" />
					<div className="h-8 w-full rounded-lg bg-gray-600 md:h-10" />
					<div className="mb-6 h-6 w-full rounded-lg bg-gray-600 md:h-8" />
					<div className="flex gap-4">
						<div className="h-12 w-32 rounded-xl bg-yellow-500/80 md:h-14 md:w-40" />
						<div className="h-12 w-28 rounded-lg bg-gray-600 md:h-14 md:w-36" />
					</div>
				</div>
			</div>
			<div className="container mx-auto px-4 py-8">
				<div className="space-y-12 animate-pulse">
					<div className="mb-6 flex items-center justify-between">
						<div className="h-10 w-48 rounded-lg bg-gray-600" />
						<div className="h-8 w-20 rounded-lg bg-gray-600" />
					</div>
					{[1, 2, 3, 4, 5].map((section) => (
						<div
							key={section}
							className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
						>
							{[1, 2, 3, 4, 5, 6].map((card) => (
								<div key={card} className="h-72 w-full rounded-lg bg-gray-600" />
							))}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

function HomeContent() {
	const searchParams = useSearchParams();
	const searchQuery = searchParams.get("search") || "";
	const isSearch = !!searchQuery;

	const [trending, setTrending] = useState<Movie[]>([]);
	const [popular, setPopular] = useState<Movie[]>([]);
	const [topRated, setTopRated] = useState<Movie[]>([]);
	const [upcoming, setUpcoming] = useState<Movie[]>([]);
	const [nowPlaying, setNowPlaying] = useState<Movie[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchAllData = async () => {
			const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY || "23cbc933e3c354db44d8d3b7f572c15e";
			const getResults = async (endpoint: string) => {
				const response = await fetch(endpoint);
				if (!response.ok) {
					throw new Error(`Failed to fetch ${endpoint}`);
				}

				const data = await response.json();
				return data.results || [];
			};

			try {
				const [trendingResult, popularResult, topRatedResult, upcomingResult, nowPlayingResult] =
					await Promise.allSettled([
						getResults(`https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}&language=en-US`),
						getResults("/api/movies/popular"),
						getResults("/api/movies/top-rated"),
						getResults("/api/movies/upcoming"),
						getResults("/api/movies/now-playing"),
				]);

				if (trendingResult.status === "fulfilled") setTrending(trendingResult.value);
				if (popularResult.status === "fulfilled") setPopular(popularResult.value);
				if (topRatedResult.status === "fulfilled") setTopRated(topRatedResult.value);
				if (upcomingResult.status === "fulfilled") setUpcoming(upcomingResult.value);
				if (nowPlayingResult.status === "fulfilled") setNowPlaying(nowPlayingResult.value);
			} catch (error) {
				console.error("Error fetching movies:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchAllData();
	}, []);

	if (loading) {
		return <LoadingHome />;
	}

	if (isSearch) {
		return (
			<MovieGrid
				apiEndpoint={`/api/movies/search?query=${encodeURIComponent(searchQuery)}`}
				title={`Search results for "${searchQuery}"`}
			/>
		);
	}

	return (
		<div className="min-h-screen bg-gray-900">
			<HeroSlider movies={popular} />

			<div className="container mx-auto px-4 py-8">
				<Section title="Trending This Week" movies={trending} seeAllLink="/popular" />
				<Section title="Popular Movies" movies={popular} seeAllLink="/popular" />
				<Section title="Top Rated" movies={topRated} seeAllLink="/top-rated" />
				<Section title="Now Playing" movies={nowPlaying} seeAllLink="/now-playing" />
				<Section title="Upcoming" movies={upcoming} seeAllLink="/upcoming" />
			</div>
		</div>
	);
}

export default function Home() {
	return (
		<Suspense fallback={<LoadingHome />}>
			<HomeContent />
		</Suspense>
	);
}
