import { NextResponse } from 'next/server';

// GET /api/movies/[id] - Fetch movie details by ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const apiKey = process.env.TMDB_API_KEY;
  
  if (!apiKey || apiKey === 'your_tmdb_api_key_here') {
    return NextResponse.json(
      { error: 'TMDB_API_KEY not configured. Add your key to .env.local' },
      { status: 500 }
    );
  }

  try {
    const { id } = await params;
    
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=${apiKey}&language=en-US&append_to_response=credits,videos,recommendations`,
      { next: { revalidate: 3600 } }
    );
    
    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.status}`);
    }
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return NextResponse.json(
      { error: 'Failed to fetch movie details' },
      { status: 500 }
    );
  }
}

