import { getMovies, getGenres } from '@/lib/data';
import { MovieListings } from '@/components/movies/movie-listings';

export default async function Home() {
  const movies = await getMovies();
  const genres = await getGenres();
  
  return <MovieListings movies={movies} genres={genres} />;
}
