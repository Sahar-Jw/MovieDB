import MovieGrid from "../components/MovieGrid";

export default function TopRatedPage() {
  return <MovieGrid apiEndpoint="/api/movies/top-rated" title="Top Rated Movies" />;
}