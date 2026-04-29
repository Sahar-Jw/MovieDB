"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold text-yellow-400">
              MovieDB
            </Link>
            <p className="mt-4 text-sm">
              Your ultimate destination for discovering movies, checking ratings, and exploring the world of cinema.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-yellow-400 transition-colors">Home</Link></li>
              <li><Link href="/popular" className="hover:text-yellow-400 transition-colors">Popular</Link></li>
              <li><Link href="/top-rated" className="hover:text-yellow-400 transition-colors">Top Rated</Link></li>
              <li><Link href="/upcoming" className="hover:text-yellow-400 transition-colors">Upcoming</Link></li>
            </ul>
          </div>

          {/* Genres */}
          <div>
            <h3 className="text-white font-semibold mb-4">Genres</h3>
            <ul className="space-y-2">
              <li><Link href="/?search=action" className="hover:text-yellow-400 transition-colors">Action</Link></li>
              <li><Link href="/?search=comedy" className="hover:text-yellow-400 transition-colors">Comedy</Link></li>
              <li><Link href="/?search=horror" className="hover:text-yellow-400 transition-colors">Horror</Link></li>
              <li><Link href="/?search=drama" className="hover:text-yellow-400 transition-colors">Drama</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition-colors">
                  TMDB Website
                </a>
              </li>
              <li>
                <span className="text-sm">Powered by The Movie Database API</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>© {new Date().getFullYear()} MovieDB. All rights reserved.</p>
          <p className="mt-2">This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
        </div>
      </div>
    </footer>
  );
}