export interface Movie {
  id: number;
  title: string;
  genre: string | null;
  rating: number | null;
  posterImage: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateMovieDto {
  title: string;
  genre?: string | null;
  rating?: number | null;
  posterImage?: string | null;
}

export interface UpdateMovieDto {
  title: string;
  genre?: string | null;
  rating?: number | null;
  posterImage?: string | null;
}
