export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  genre_ids: number[];
  release_date: string;
  vote_average: number;
  popularity: number;
}

export interface Genre {
  id: number;
  name: string;
}

export interface ProductionCompany {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

export interface MovieDetail extends Movie {
  genres: Genre[];
  runtime: number;
  production_companies: ProductionCompany[];
  budget: number;
  revenue: number;
  status: string;
  tagline: string;
}

export interface ApiListResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}
