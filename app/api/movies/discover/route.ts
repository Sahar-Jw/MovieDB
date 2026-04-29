import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const apiKey = process.env.TMDB_API_KEY;
  const genre = request.nextUrl.searchParams.get("genre");

  if (!apiKey || apiKey === "your_tmdb_api_key_here") {
    return NextResponse.json({ error: "TMDB_API_KEY not configured" }, { status: 500 });
  }

  if (!genre) {
    return NextResponse.json({ error: "Genre is required" }, { status: 400 });
  }

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&language=en-US&sort_by=popularity.desc&with_genres=${encodeURIComponent(genre)}&page=1`,
      { next: { revalidate: 3600 } }
    );

    if (!response.ok) throw new Error(`TMDB API error: ${response.status}`);

    const data = await response.json();
    return NextResponse.json({ results: data.results || [] });
  } catch (error) {
    console.error("Error discovering movies:", error);
    return NextResponse.json({ error: "Failed to fetch movies" }, { status: 500 });
  }
}
