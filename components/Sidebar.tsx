'use client';

import Link from 'next/link';
import { Film, Home, Compass, Clock, Star } from 'lucide-react';
import { useState } from 'react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <aside
        className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-black to-gray-900 border-r border-gray-800 transition-all duration-300 z-40 ${
          isOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-gray-800">
            <Link
              href="/"
              className="flex items-center gap-3 text-white hover:opacity-80 transition-opacity"
            >
              <div className="flex-shrink-0">
                <Film className="w-8 h-8 text-red-600" aria-hidden="true" />
              </div>
              {isOpen && <span className="text-xl font-bold">StreamFlix</span>}
            </Link>
          </div>

          <nav className="flex-1 px-4 py-8 space-y-4">
            <Link
              href="/"
              className="flex items-center gap-4 px-4 py-3 rounded-lg text-white hover:bg-gray-800 transition-colors group"
            >
              <Home className="w-6 h-6 flex-shrink-0 group-hover:text-red-600 transition-colors" aria-hidden="true" />
              {isOpen && <span>Home</span>}
            </Link>

            <Link
              href="/"
              className="flex items-center gap-4 px-4 py-3 rounded-lg text-white hover:bg-gray-800 transition-colors group"
            >
              <Compass className="w-6 h-6 flex-shrink-0 group-hover:text-red-600 transition-colors" aria-hidden="true" />
              {isOpen && <span>Explore</span>}
            </Link>

            <Link
              href="/"
              className="flex items-center gap-4 px-4 py-3 rounded-lg text-white hover:bg-gray-800 transition-colors group"
            >
              <Clock className="w-6 h-6 flex-shrink-0 group-hover:text-red-600 transition-colors" aria-hidden="true" />
              {isOpen && <span>Now Playing</span>}
            </Link>

            <Link
              href="/"
              className="flex items-center gap-4 px-4 py-3 rounded-lg text-white hover:bg-gray-800 transition-colors group"
            >
              <Star className="w-6 h-6 flex-shrink-0 group-hover:text-red-600 transition-colors" aria-hidden="true" />
              {isOpen && <span>Top Rated</span>}
            </Link>
          </nav>

          <div className="p-4 border-t border-gray-800">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-full flex items-center justify-center p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
              aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            >
              <svg
                className={`w-6 h-6 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>
        </div>
      </aside>

      <div className={`transition-all duration-300 ${isOpen ? 'ml-64' : 'ml-20'}`} />
    </>
  );
}
