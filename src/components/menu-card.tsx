"use client";

import Image from 'next/image';
import type { FullMenuItem } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/cart-context';

interface MenuCardProps {
  item: FullMenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  const { addToCart } = useCart();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-lg border-0 bg-card shadow-none transition-shadow hover:shadow-xl">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={item.imageHint}
            />
          </div>
          <CardContent className="flex-1 p-4">
            <h3 className="mb-1 text-lg font-semibold font-headline">{item.name}</h3>
            <p className="text-sm text-muted-foreground">{item.description}</p>
          </CardContent>
          <CardFooter className="flex items-center justify-between p-4 pt-0">
            <p className="text-lg font-bold">{item.price.toLocaleString('fr-FR')} FCFA</p>
            <Button variant="secondary" size="sm" onClick={(e) => { e.stopPropagation(); addToCart(item); }}>
              <ShoppingCart className="mr-2 h-4 w-4" />
              Ajouter
            </Button>
          </CardFooter>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="relative aspect-video w-full overflow-hidden rounded-lg mb-4">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              sizes="100vw"
              data-ai-hint={item.imageHint}
            />
          </div>
          <DialogTitle className="text-2xl">{item.name}</DialogTitle>
          <DialogDescription className="text-base text-muted-foreground pt-2">
            {item.description}
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center justify-between mt-6">
          <p className="text-2xl font-bold">{item.price.toLocaleString('fr-FR')} FCFA</p>
          <Button size="lg" onClick={() => addToCart(item)}>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Ajouter au panier
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
