"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/popular", label: "Popular" },
  { href: "/now-playing", label: "Now Playing" },
  { href: "/top-rated", label: "Top Rated" },
  { href: "/upcoming", label: "Upcoming" },
  { href: "/genres", label: "Genres" },
];

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const getLinkClassName = (href: string, mobile = false) => {
    const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
    const baseClassName = mobile
      ? "rounded-lg px-3 py-2 transition-colors"
      : "rounded-lg px-3 py-2 transition-colors";

    return `${baseClassName} ${
      isActive
        ? "bg-yellow-400 text-gray-950 font-semibold"
        : "text-white hover:bg-gray-800 hover:text-yellow-400"
    }`;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-20 h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-yellow-400">
            MovieDB
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden sm:flex items-center gap-3 lg:gap-5">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={getLinkClassName(link.href)}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Hamburger Button */}
          <button
            className="sm:hidden p-1"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="space-y-1">
              <span className={`block w-6 h-0.5 bg-white transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-white transition-opacity ${isOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-white transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>

          {/* Mobile Navigation Menu */}
          {isOpen && (
            <div className="absolute top-16 left-0 w-full bg-gray-900 shadow-lg sm:hidden z-50">
              <div className="flex flex-col p-4 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={getLinkClassName(link.href, true)}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center ml-auto">
            <input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-3 py-2 rounded-l-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-yellow-400 w-40 md:w-48 lg:w-64 flex-shrink-0"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-yellow-400 text-gray-900 font-semibold rounded-r-lg hover:bg-yellow-500 transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}
