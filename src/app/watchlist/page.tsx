"use client";

import React from "react";
import { useWatchlist } from "@/context/watchlist-context";
import { MovieCard } from "@/components/movies/movie-card";
import { MovieDetailsModal } from "@/components/movies/movie-details-modal";
import type { Movie } from "@/lib/types";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Film } from "lucide-react";

export default function WatchlistPage() {
  const { watchlist, isLoaded } = useWatchlist();
  const [selectedMovie, setSelectedMovie] = React.useState<Movie | null>(null);

  if (!isLoaded) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="animate-pulse bg-card rounded-lg aspect-[2/3]"></div>
        ))}
      </div>
    );
  }

  return (
    <>
      <h1 className="text-3xl font-bold mb-8 text-foreground">My Watchlist</h1>
      {watchlist.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {watchlist.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onSelect={() => setSelectedMovie(movie)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center h-full max-w-md mx-auto py-16">
           <Film className="w-24 h-24 text-muted-foreground/50" strokeWidth={1} />
           <h2 className="text-2xl font-semibold mt-6">Your Watchlist is Empty</h2>
           <p className="text-muted-foreground mt-2">
             Add movies and series to your watchlist to see them here.
           </p>
           <Button asChild variant="outline" className="mt-6">
             <Link href="/">Browse Movies</Link>
           </Button>
        </div>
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
