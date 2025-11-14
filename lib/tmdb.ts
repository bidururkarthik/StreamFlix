import { Movie, MovieDetail, ApiListResponse } from '@/types/movie';

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY || 'c4cd9b493aab3f7412facf934a4fd700';

async function handleFetch(url: string, errorMessage: string) {
  const res = await fetch(url, { next: { revalidate: 3600 } });

  if (!res.ok) {
    const errorText = await res.text();
    console.error(`${errorMessage}: ${res.status}`, errorText);
    throw new Error(`${errorMessage} (${res.status})`);
  }

  return res.json();
}

export async function fetchPopularMovies(page: number = 1): Promise<ApiListResponse<Movie>> {
  const data: ApiListResponse<Movie> = await handleFetch(
    `${API_BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`,
    'Failed to fetch popular movies'
  );
  return data;
}

export async function fetchNowPlayingMovies(page: number = 1): Promise<ApiListResponse<Movie>> {
  const data: ApiListResponse<Movie> = await handleFetch(
    `${API_BASE_URL}/movie/now_playing?api_key=${API_KEY}&language=en-US&page=${page}`,
    'Failed to fetch now playing movies'
  );
  return data;
}

export async function fetchTopRatedMovies(page: number = 1): Promise<ApiListResponse<Movie>> {
  const data: ApiListResponse<Movie> = await handleFetch(
    `${API_BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`,
    'Failed to fetch top rated movies'
  );
  return data;
}

export async function fetchMovieById(id: string): Promise<MovieDetail> {
  return handleFetch(
    `${API_BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`,
    'Failed to fetch movie details'
  );
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}

export interface VideoResponse {
  id: number;
  results: Video[];
}

export async function fetchMovieVideos(movieId: number): Promise<Video[]> {
  const data: VideoResponse = await handleFetch(
    `${API_BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}&language=en-US`,
    'Failed to fetch movie videos'
  );

  return data.results.filter((video) => video.site === 'YouTube');
}

export function getImageUrl(path: string | null, size: 'w500' | 'w780' | 'original' = 'w500'): string {
  if (!path) return '/placeholder.jpg';
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
