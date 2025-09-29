"use client";

import React, { useState, useMemo } from "react";
import type { Movie } from "@/lib/types";
import { MovieCard } from "./movie-card";
import { MovieDetailsModal } from "./movie-details-modal";
import { PaginationControls } from "./pagination-controls";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "../ui/input";
import { Search } from "lucide-react";

const MOVIES_PER_PAGE = 12;

interface MovieListingsProps {
  movies: Movie[];
  genres: string[];
}

export function MovieListings({ movies, genres }: MovieListingsProps) {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [genreFilter, setGenreFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("rating_desc");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAndSortedMovies = useMemo(() => {
    let filtered = movies;

    if (searchQuery) {
        filtered = filtered.filter(movie => movie.title.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    if (genreFilter !== "all") {
      filtered = filtered.filter((movie) => movie.genre.includes(genreFilter));
    }

    const sorted = [...filtered].sort((a, b) => {
      if (sortOrder === "rating_asc") {
        return a.rating - b.rating;
      }
      return b.rating - a.rating; // rating_desc
    });

    return sorted;
  }, [movies, genreFilter, sortOrder, searchQuery]);

  const totalPages = Math.ceil(filteredAndSortedMovies.length / MOVIES_PER_PAGE);
  const paginatedMovies = filteredAndSortedMovies.slice(
    (currentPage - 1) * MOVIES_PER_PAGE,
    currentPage * MOVIES_PER_PAGE
  );
  
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };
  
  React.useEffect(() => {
    setCurrentPage(1);
  }, [genreFilter, sortOrder, searchQuery]);

  return (
    <>
      <div className="mb-8 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search for a movie..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex gap-4 w-full md:w-auto md:ml-auto">
          <Select value={genreFilter} onValueChange={setGenreFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Filter by genre" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Genres</SelectItem>
              {genres.map((genre) => (
                <SelectItem key={genre} value={genre}>
                  {genre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortOrder} onValueChange={setSortOrder}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rating_desc">Rating: High to Low</SelectItem>
              <SelectItem value="rating_asc">Rating: Low to High</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {paginatedMovies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {paginatedMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onSelect={() => setSelectedMovie(movie)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <h2 className="text-2xl font-semibold">No movies found</h2>
            <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
        </div>
      )}


      {totalPages > 1 && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}

      {selectedMovie && (
        <MovieDetailsModal
          movie={selectedMovie}
          isOpen={!!selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </>
  );
}
