"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LogoIcon } from "@/components/icons/logo-icon";
import { cn } from "@/lib/utils";
import { useWatchlist } from "@/context/watchlist-context";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/watchlist", label: "Watchlist" },
];

export function Header() {
  const pathname = usePathname();
  const { watchlist } = useWatchlist();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavItems = () => (
    <>
      {navLinks.map(({ href, label }) => (
        <Button
          key={href}
          variant="ghost"
          asChild
          className={cn(
            "relative",
            pathname === href
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <Link href={href}>
            {label}
            {href === "/watchlist" && watchlist.length > 0 && (
              <Badge variant="default" className="absolute -top-1 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-primary text-primary-foreground">
                {watchlist.length}
              </Badge>
            )}
             {pathname === href && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-accent rounded-full"></span>
            )}
          </Link>
        </Button>
      ))}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <LogoIcon className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Cinefolio</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-2 flex-1">
          <NavItems />
        </nav>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
          
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="p-4">
              <Link href="/" className="mr-6 flex items-center space-x-2 mb-8">
                <LogoIcon className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">Cinefolio</span>
              </Link>
                <nav className="flex flex-col gap-4">
                  <NavItems />
                </nav>
                <div className="mt-8 flex flex-col gap-2">
                    <Button variant="ghost" asChild onClick={() => setIsMobileMenuOpen(false)}>
                      <Link href="/login">Login</Link>
                    </Button>
                    <Button asChild onClick={() => setIsMobileMenuOpen(false)}>
                      <Link href="/signup">Sign Up</Link>
                    </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
