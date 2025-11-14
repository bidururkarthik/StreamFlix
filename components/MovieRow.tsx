'use client';

import { useState, useCallback } from 'react';
import { ChevronDown } from 'lucide-react';
import { Movie, ApiListResponse } from '@/types/movie';
import MovieCard from './MovieCard';

interface MovieRowProps {
  movies: Movie[];
  categoryTitle: string;
  onLoadMore: () => Promise<Movie[]>;
  totalPages: number;
  currentPage: number;
}

export default function MovieRow({
  movies: initialMovies,
  categoryTitle,
  onLoadMore,
  totalPages,
  currentPage,
}: MovieRowProps) {
  const [movies, setMovies] = useState(initialMovies);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(currentPage);

  const handleLoadMore = useCallback(async () => {
    if (page >= totalPages) return;

    setIsLoading(true);
    try {
      const newMovies = await onLoadMore();
      setMovies((prev) => [...prev, ...newMovies]);
      setPage((prev) => prev + 1);
    } catch (error) {
      console.error('Failed to load more movies:', error);
    } finally {
      setIsLoading(false);
    }
  }, [page, totalPages, onLoadMore]);

  const hasMore = page < totalPages;

  return (
    <section className="py-8" aria-labelledby={`${categoryTitle}-heading`}>
      <div className="container mx-auto px-4">
        <h2 id={`${categoryTitle}-heading`} className="text-2xl font-bold text-white mb-4">
          {categoryTitle}
        </h2>

        <div className="relative">
          <div className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>

        {hasMore && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleLoadMore}
              disabled={isLoading}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white px-8 py-3 rounded-full font-semibold transition-colors"
              aria-label={`Load more ${categoryTitle}`}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
                  Loading...
                </>
              ) : (
                <>
                  <span>Load More</span>
                  <ChevronDown className="w-5 h-5" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
