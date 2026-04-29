# MovieDB

A movie discovery website built with Next.js, React, TypeScript, Tailwind CSS, and the TMDB API. The app lets users browse popular movies, search titles, explore categories, filter by genre, and view detailed movie pages with trailers, cast, and recommendations.

## Features

- Moving homepage hero slider using popular movie backgrounds
- Popular, Top Rated, Upcoming, and Now Playing movie pages
- Search movies from the navbar
- Browse movies by genre
- Movie detail pages with overview, rating, runtime, genres, status, trailer, top cast, and recommendations
- Responsive navbar with active link states
- Mobile navigation menu
- Server-side API routes that proxy TMDB requests
- Optimized remote image configuration for TMDB images

## Tech Used

- **Next.js 16**: App Router, route handlers, server/client components, and production builds
- **React 19**: UI components and client-side interactivity
- **TypeScript**: Typed movie, genre, video, and cast data
- **Tailwind CSS 4**: Responsive styling and dark movie-site UI
- **TMDB API**: Movie data, genres, credits, videos, recommendations, and search
- **Next Image Config**: Allows images from `image.tmdb.org`

## Pages

- `/` - Homepage with hero slider and movie sections
- `/popular` - Popular movies
- `/top-rated` - Top rated movies
- `/upcoming` - Upcoming movies
- `/now-playing` - Movies currently playing
- `/genres` - Genre browser with dynamic movie results
- `/movie/[id]` - Movie details page

## API Routes

The website uses local API routes inside `app/api` to fetch data from TMDB:

- `/api/movies` - Popular movies
- `/api/movies/popular` - Popular movies
- `/api/movies/top-rated` - Top rated movies
- `/api/movies/upcoming` - Upcoming movies
- `/api/movies/now-playing` - Now playing movies
- `/api/movies/search?query=movie` - Search movies
- `/api/movies/discover?genre=28` - Discover movies by genre
- `/api/movies/[id]` - Movie details with credits, videos, and recommendations
- `/api/genres` - Movie genre list

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root:

```env
TMDB_API_KEY=your_tmdb_api_key_here
NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_api_key_here
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Scripts

```bash
npm run dev
```

Starts the development server.

```bash
npm run build
```

Builds the app for production.

```bash
npm run start
```

Starts the production server after building.

## Notes

This project uses the TMDB API but is not endorsed or certified by TMDB. You need your own TMDB API key for the API routes to work correctly.
