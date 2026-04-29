import MovieGrid from "../components/MovieGrid";

export default function NowPlayingPage() {
  return <MovieGrid apiEndpoint="/api/movies/now-playing" title="Now Playing" />;
}
