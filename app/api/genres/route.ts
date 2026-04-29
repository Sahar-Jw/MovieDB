import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.TMDB_API_KEY;

  if (!apiKey || apiKey === "your_tmdb_api_key_here") {
    return NextResponse.json({ error: "TMDB_API_KEY not configured" }, { status: 500 });
  }

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}&language=en-US`,
      { next: { revalidate: 86400 } }
    );

    if (!response.ok) throw new Error(`TMDB API error: ${response.status}`);

    const data = await response.json();
    return NextResponse.json({ genres: data.genres || [] });
  } catch (error) {
    console.error("Error fetching genres:", error);
    return NextResponse.json({ error: "Failed to fetch genres" }, { status: 500 });
  }
}
