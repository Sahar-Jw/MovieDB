import MovieGrid from "../components/MovieGrid";

export default function PopularPage() {
  return <MovieGrid apiEndpoint="/api/movies/popular" title="Popular Movies" />;
}