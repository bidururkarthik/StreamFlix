import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '@/types/movie';
import { getImageUrl } from '@/lib/tmdb';
import { Play, Info } from 'lucide-react';

interface HeroBannerProps {
  movie: Movie;
}

export default function HeroBanner({ movie }: HeroBannerProps) {
  const backdropUrl = getImageUrl(movie.backdrop_path, 'original');
  const shortOverview = movie.overview.length > 200
    ? `${movie.overview.slice(0, 200)}...`
    : movie.overview;

  return (
    <section className="relative h-[70vh] min-h-[500px] w-full">
      <div className="absolute inset-0">
        <Image
          src={backdropUrl}
          alt={`${movie.title} backdrop`}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      <div className="relative container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
            {movie.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-gray-200">
            <span className="flex items-center gap-1">
              <span className="text-yellow-400">★</span>
              {movie.vote_average.toFixed(1)}
            </span>
            <span>{new Date(movie.release_date).getFullYear()}</span>
          </div>

          <p className="text-lg text-gray-200 leading-relaxed">
            {shortOverview}
          </p>

          <div className="flex gap-3 pt-2">
            <Link
              href={`/movie/${movie.id}`}
              className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-md font-semibold hover:bg-gray-200 transition-colors"
            >
              <Play className="w-5 h-5" aria-hidden="true" />
              Play
            </Link>
            <Link
              href={`/movie/${movie.id}`}
              className="flex items-center gap-2 bg-gray-600/80 text-white px-8 py-3 rounded-md font-semibold hover:bg-gray-600 transition-colors"
            >
              <Info className="w-5 h-5" aria-hidden="true" />
              More Info
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
