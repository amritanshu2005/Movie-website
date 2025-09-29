import { cn } from "@/lib/utils";
import { Clapperboard } from "lucide-react";

export function LogoIcon({ className }: { className?: string }) {
  return <Clapperboard className={cn("h-6 w-6", className)} />;
}
