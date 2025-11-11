"use client";

import Link from 'next/link';
import { UtensilsCrossed } from 'lucide-react';
import { CartSheet } from '@/components/cart-sheet';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="flex items-center space-x-2">
            <UtensilsCrossed className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline">Touty Délice</span>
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
