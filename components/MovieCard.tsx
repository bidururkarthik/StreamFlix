'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Play } from 'lucide-react';
import { Movie } from '@/types/movie';
import { getImageUrl } from '@/lib/tmdb';
import VideoModal from './VideoModal';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const posterUrl = getImageUrl(movie.poster_path);

  return (
    <>
      <div className="group flex-shrink-0 w-40 md:w-48 focus-within:outline-none focus-within:ring-2 focus-within:ring-white rounded-md transition-transform hover:scale-105">
        <div className="relative aspect-[2/3] rounded-md overflow-hidden bg-gray-800">
          <Image
            src={posterUrl}
            alt={`${movie.title} poster`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 160px, 192px"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors" />

          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsVideoOpen(true);
              }}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full font-semibold transition-colors"
              aria-label={`Watch trailer for ${movie.title}`}
            >
              <Play className="w-5 h-5 fill-white" aria-hidden="true" />
              Watch
            </button>

            <Link
              href={`/movie/${movie.id}`}
              className="bg-white hover:bg-gray-200 text-black px-4 py-2 rounded-full font-semibold transition-colors"
              aria-label={`View details for ${movie.title}`}
            >
              Details
            </Link>
          </div>
        </div>

        <h3 className="mt-2 text-sm font-medium text-white line-clamp-2">
          {movie.title}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-yellow-400">★ {movie.vote_average.toFixed(1)}</span>
          <span className="text-xs text-gray-400">
            {new Date(movie.release_date).getFullYear()}
          </span>
        </div>
      </div>

      <VideoModal
        movieId={movie.id}
        movieTitle={movie.title}
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
      />
    </>
  );
}
