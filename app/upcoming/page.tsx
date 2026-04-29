import MovieGrid from "../components/MovieGrid";

export default function UpcomingPage() {
  return <MovieGrid apiEndpoint="/api/movies/upcoming" title="Upcoming Movies" />;
}