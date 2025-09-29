"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Bookmark, Film } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { Movie } from "@/lib/types";
import { getAiSummary } from "@/lib/actions";
import { useWatchlist } from "@/context/watchlist-context";
import { cn, formatRating } from "@/lib/utils";

interface MovieDetailsModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
}

export function MovieDetailsModal({ movie, isOpen, onClose }: MovieDetailsModalProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();

  useEffect(() => {
    if (movie) {
      setIsLoadingSummary(true);
      setSummary(null);
      getAiSummary({ reviews: movie.reviews, comments: movie.comments })
        .then(setSummary)
        .catch(console.error)
        .finally(() => setIsLoadingSummary(false));
    }
  }, [movie]);

  if (!movie) return null;

  const isInWatchlist = watchlist.some((item) => item.id === movie.id);

  const handleWatchlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isInWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1 relative min-h-[300px] md:min-h-0">
            <Image
              src={movie.posterUrl}
              alt={movie.title}
              fill
              className="object-cover rounded-l-lg"
              sizes="33vw"
              data-ai-hint={movie.imageHint}
            />
          </div>
          <div className="md:col-span-2 p-6 flex flex-col">
            <DialogHeader>
              <DialogTitle className="text-3xl font-bold">{movie.title}</DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground pt-1">
                {movie.year}
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-wrap items-center gap-2 mt-4">
              {movie.genre.map((g) => (
                <Badge key={g} variant="secondary">
                  {g}
                </Badge>
              ))}
              <div className="flex items-center gap-1 ml-auto">
                <Star className="w-5 h-5 text-accent fill-accent" />
                <span className="font-bold text-lg">{formatRating(movie.rating)}</span>
                <span className="text-sm text-muted-foreground">/ 10</span>
              </div>
            </div>

            <p className="mt-4 text-sm text-foreground/80 flex-grow">{movie.description}</p>
            
            <div className="mt-4 p-4 bg-card rounded-lg">
              <h4 className="font-semibold flex items-center gap-2"><Film className="w-4 h-4"/>AI Summary</h4>
              {isLoadingSummary && (
                <div className="space-y-2 mt-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              )}
              {summary && <p className="text-sm text-muted-foreground mt-2">{summary}</p>}
            </div>

            <div className="mt-6">
              <Button onClick={handleWatchlistToggle} className="w-full">
                <Bookmark className={cn("mr-2 h-4 w-4", isInWatchlist && "fill-current")} />
                {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
