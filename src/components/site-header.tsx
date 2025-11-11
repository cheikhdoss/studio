"use client";

import Link from 'next/link';
import { UtensilsCrossed } from 'lucide-react';
import { CartSheet } from '@/components/cart-sheet';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300",
      isScrolled ? "border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60" : "bg-transparent text-white"
    )}>
      <div className="container flex h-20 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="flex items-center space-x-2">
            <UtensilsCrossed className="h-8 w-8" />
            <span className={cn(
              "font-bold font-headline text-2xl",
              isScrolled ? "text-foreground" : "text-white"
            )}>Touty Délice</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end">
          <nav className="flex items-center space-x-2">
            <CartSheet />
          </nav>
        </div>
      </div>
    </header>
  );
}
