"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import type { Movie } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

interface WatchlistContextType {
  watchlist: Movie[];
  addToWatchlist: (movie: Movie) => void;
  removeFromWatchlist: (movieId: string) => void;
  isLoaded: boolean;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(
  undefined
);

export function WatchlistProvider({ children }: { children: React.ReactNode }) {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);
  const previousWatchlistRef = useRef<Movie[]>([]);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  useEffect(() => {
    if (isClient) {
      try {
        const storedWatchlist = localStorage.getItem("cinefolio-watchlist");
        if (storedWatchlist) {
          const parsedWatchlist = JSON.parse(storedWatchlist);
          setWatchlist(parsedWatchlist);
          previousWatchlistRef.current = parsedWatchlist;
        }
      } catch (error) {
        console.error("Failed to parse watchlist from localStorage", error);
      }
      setIsLoaded(true);
    }
  }, [isClient]);

  useEffect(() => {
    if (isLoaded && isClient) {
      try {
        localStorage.setItem("cinefolio-watchlist", JSON.stringify(watchlist));

        // Added to watchlist
        if (watchlist.length > previousWatchlistRef.current.length) {
          const addedMovie = watchlist.find(
            (movie) => !previousWatchlistRef.current.some((p) => p.id === movie.id)
          );
          if (addedMovie) {
            toast({
              title: "Added to Watchlist",
              description: `${addedMovie.title} has been added to your watchlist.`,
            });
          }
        }
        // Removed from watchlist
        else if (watchlist.length < previousWatchlistRef.current.length) {
          const removedMovie = previousWatchlistRef.current.find(
            (movie) => !watchlist.some((p) => p.id === movie.id)
          );
          if (removedMovie) {
            toast({
              title: "Removed from Watchlist",
              description: `${removedMovie.title} has been removed from your watchlist.`,
              variant: "destructive",
            });
          }
        }
        previousWatchlistRef.current = watchlist;

      } catch (error) {
        console.error("Failed to save watchlist to localStorage", error);
      }
    }
  }, [watchlist, isLoaded, isClient, toast]);

  const addToWatchlist = (movie: Movie) => {
    setWatchlist((prev) => {
      if (prev.some((item) => item.id === movie.id)) {
        return prev;
      }
      return [...prev, movie];
    });
  };

  const removeFromWatchlist = (movieId: string) => {
    setWatchlist((prev) => prev.filter((item) => item.id !== movieId));
  };

  return (
    <WatchlistContext.Provider
      value={{ watchlist, addToWatchlist, removeFromWatchlist, isLoaded }}
    >
      {isClient ? children : null}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (context === undefined) {
    throw new Error("useWatchlist must be used within a WatchlistProvider");
  }
  return context;
}
