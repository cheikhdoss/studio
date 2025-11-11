"use client";

import Image from 'next/image';
import type { FullMenuItem } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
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
        <Card className="flex h-full flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg cursor-pointer">
          <CardHeader>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-lg">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={item.imageHint}
              />
            </div>
          </CardHeader>
          <CardContent className="flex-1">
            <CardTitle className="mb-2 font-headline">{item.name}</CardTitle>
            <CardDescription>{item.description}</CardDescription>
          </CardContent>
          <CardFooter className="flex items-center justify-between">
            <p className="text-lg font-bold text-primary">{item.price.toLocaleString('fr-FR')} FCFA</p>
            <Button onClick={(e) => { e.stopPropagation(); addToCart(item); }}>
              <ShoppingCart className="mr-2 h-4 w-4" />
              Ajouter
            </Button>
          </CardFooter>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg mb-4">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              sizes="100vw"
              data-ai-hint={item.imageHint}
            />
          </div>
          <DialogTitle>{item.name}</DialogTitle>
          <DialogDescription>
            {item.description}
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center justify-between mt-4">
          <p className="text-xl font-bold text-primary">{item.price.toLocaleString('fr-FR')} FCFA</p>
          <Button onClick={() => addToCart(item)}>
            <ShoppingCart className="mr-2 h-4 w-4" />
            Ajouter au panier
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
