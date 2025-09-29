"use client";

import Image from "next/image";
import { Star, Bookmark } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Movie } from "@/lib/types";
import { cn, formatRating } from "@/lib/utils";
import { useWatchlist } from "@/context/watchlist-context";

interface MovieCardProps {
  movie: Movie;
  onSelect: () => void;
}

export function MovieCard({ movie, onSelect }: MovieCardProps) {
  const { watchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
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
    <Card
      className="overflow-hidden cursor-pointer group border-0 shadow-lg hover:shadow-primary/50 transition-shadow duration-300 bg-card"
      onClick={onSelect}
    >
      <CardContent className="p-0">
        <div className="relative aspect-[2/3]">
          <Image
            src={movie.posterUrl}
            alt={movie.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
            data-ai-hint={movie.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="absolute top-2 right-2 flex items-center gap-2">
            <div className="flex items-center gap-1 bg-background/80 backdrop-blur-sm text-foreground px-2 py-1 rounded-md text-xs font-bold">
              <Star className="w-3 h-3 text-accent fill-accent" />
              <span>{formatRating(movie.rating)}</span>
            </div>
          </div>
          
          <Button
            size="icon"
            variant="ghost"
            className="absolute top-1 left-1 h-8 w-8 text-white hover:bg-white/20 hover:text-white"
            onClick={handleWatchlistToggle}
            aria-label={isInWatchlist ? "Remove from watchlist" : "Add to watchlist"}
          >
            <Bookmark className={cn("w-5 h-5 transition-colors", isInWatchlist && "fill-accent text-accent")} />
          </Button>

          <div className="absolute bottom-0 left-0 p-3">
            <h3 className="font-bold text-base text-white tracking-tight line-clamp-2">
              {movie.title}
            </h3>
            <p className="text-xs text-stone-300">{movie.year}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
