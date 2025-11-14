import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchMovieById, getImageUrl } from '@/lib/tmdb';
import { ArrowLeft, Clock, Star, Calendar } from 'lucide-react';

interface MoviePageProps {
  params: {
    id: string;
  };
}

export default async function MoviePage({ params }: MoviePageProps) {
  let movie;

  try {
    movie = await fetchMovieById(params.id);
  } catch (error) {
    notFound();
  }

  const backdropUrl = getImageUrl(movie.backdrop_path, 'original');
  const posterUrl = getImageUrl(movie.poster_path, 'w500');

  return (
    <main className="min-h-screen pt-16">
      <div className="relative">
        <div className="absolute inset-0 h-[600px]">
          <Image
            src={backdropUrl}
            alt={`${movie.title} backdrop`}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black" />
        </div>

        <div className="relative container mx-auto px-4 pt-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            Back to Home
          </Link>

          <div className="flex flex-col lg:flex-row gap-8 pb-16">
            <div className="flex-shrink-0 w-full lg:w-80">
              <div className="relative aspect-[2/3] rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={posterUrl}
                  alt={`${movie.title} poster`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 320px"
                />
              </div>
            </div>

            <div className="flex-1 space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                  {movie.title}
                </h1>
                {movie.tagline && (
                  <p className="text-xl text-gray-300 italic">{movie.tagline}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400" aria-hidden="true" />
                  <span className="text-white font-semibold">{movie.vote_average.toFixed(1)}</span>
                  <span className="text-gray-400">/10</span>
                </div>

                <div className="flex items-center gap-2 text-gray-300">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>{new Date(movie.release_date).getFullYear()}</span>
                </div>

                {movie.runtime > 0 && (
                  <div className="flex items-center gap-2 text-gray-300">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    <span>{Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m</span>
                  </div>
                )}

                <span className="px-3 py-1 bg-gray-700 text-white rounded-full text-xs font-medium">
                  {movie.status}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="px-4 py-2 bg-gray-800/80 text-white rounded-md text-sm font-medium border border-gray-700"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white mb-3">Overview</h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {movie.overview}
                </p>
              </div>

              {movie.production_companies.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">Production Companies</h3>
                  <div className="flex flex-wrap gap-3">
                    {movie.production_companies.slice(0, 4).map((company) => (
                      <div
                        key={company.id}
                        className="px-4 py-2 bg-gray-800/60 rounded-md text-sm text-gray-300"
                      >
                        {company.name}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
