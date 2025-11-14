import HomePage from '@/components/HomePage';
import { fetchPopularMovies, fetchNowPlayingMovies, fetchTopRatedMovies } from '@/lib/tmdb';

export default async function Home() {
  const [popular, nowPlaying, topRated] = await Promise.all([
    fetchPopularMovies(1),
    fetchNowPlayingMovies(1),
    fetchTopRatedMovies(1),
  ]);

  return (
    <HomePage
      popularMovies={popular.results}
      nowPlayingMovies={nowPlaying.results}
      topRatedMovies={topRated.results}
      popularTotalPages={popular.total_pages}
      nowPlayingTotalPages={nowPlaying.total_pages}
      topRatedTotalPages={topRated.total_pages}
    />
  );
}
