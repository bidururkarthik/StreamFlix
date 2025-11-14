'use client';

import HeroBanner from '@/components/HeroBanner';
import MovieRow from '@/components/MovieRow';
import { fetchPopularMovies, fetchNowPlayingMovies, fetchTopRatedMovies } from '@/lib/tmdb';
import { Movie } from '@/types/movie';

interface HomePageProps {
  popularMovies: Movie[];
  nowPlayingMovies: Movie[];
  topRatedMovies: Movie[];
  popularTotalPages: number;
  nowPlayingTotalPages: number;
  topRatedTotalPages: number;
}

export default function HomePage({
  popularMovies,
  nowPlayingMovies,
  topRatedMovies,
  popularTotalPages,
  nowPlayingTotalPages,
  topRatedTotalPages,
}: HomePageProps) {
  const createLoadMore = (
    category: 'popular' | 'nowPlaying' | 'topRated',
    totalPages: number
  ) => {
    let currentPage = 1;

    return async () => {
      currentPage++;
      if (currentPage > totalPages) return [];

      try {
        const response =
          category === 'popular'
            ? await fetchPopularMovies(currentPage)
            : category === 'nowPlaying'
              ? await fetchNowPlayingMovies(currentPage)
              : await fetchTopRatedMovies(currentPage);

        return response.results;
      } catch (error) {
        console.error(`Failed to fetch ${category} movies:`, error);
        return [];
      }
    };
  };

  const heroMovie = popularMovies[0];

  return (
    <main className="min-h-screen">
      {heroMovie && <HeroBanner movie={heroMovie} />}

      <div className="space-y-8 pb-16">
        <MovieRow
          movies={popularMovies}
          categoryTitle="Popular on StreamFlix"
          onLoadMore={createLoadMore('popular', popularTotalPages)}
          totalPages={popularTotalPages}
          currentPage={1}
        />
        <MovieRow
          movies={nowPlayingMovies}
          categoryTitle="Now Playing"
          onLoadMore={createLoadMore('nowPlaying', nowPlayingTotalPages)}
          totalPages={nowPlayingTotalPages}
          currentPage={1}
        />
        <MovieRow
          movies={topRatedMovies}
          categoryTitle="Top Rated"
          onLoadMore={createLoadMore('topRated', topRatedTotalPages)}
          totalPages={topRatedTotalPages}
          currentPage={1}
        />
      </div>
    </main>
  );
}
