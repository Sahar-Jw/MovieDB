import { NextResponse } from 'next/server';

// GET /api/movies/top-rated
export async function GET() {
  const apiKey = process.env.TMDB_API_KEY;
  
  if (!apiKey || apiKey === 'your_tmdb_api_key_here') {
    return NextResponse.json({ error: 'TMDB_API_KEY not configured' }, { status: 500 });
  }

  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=${apiKey}&language=en-US&page=1`,
      { next: { revalidate: 3600 } }
    );
    if (!response.ok) throw new Error(`TMDB API error: ${response.status}`);
    const data = await response.json();
    return NextResponse.json({ results: data.results || [] });
  } catch (error) {
    console.error('Error fetching top rated movies:', error);
    return NextResponse.json({ error: 'Failed to fetch movies' }, { status: 500 });
  }
}