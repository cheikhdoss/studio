"use client";

import Image from 'next/image';
import type { FullMenuItem } from '@/lib/types';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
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
        <Card className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border-2 border-transparent bg-card shadow-lg transition-all hover:border-primary hover:shadow-2xl">
          <div className="relative aspect-video w-full overflow-hidden">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              data-ai-hint={item.imageHint}
            />
          </div>
          <CardHeader>
             <CardTitle className="text-xl font-bold font-headline">{item.name}</CardTitle>
          </CardHeader>
          <CardContent className="flex-1 pt-0">
            <p className="text-muted-foreground line-clamp-2">{item.description}</p>
          </CardContent>
          <CardFooter className="flex items-center justify-between">
            <p className="text-xl font-black text-primary">{item.price.toLocaleString('fr-FR')} FCFA</p>
            <Button variant="default" size="lg" onClick={(e) => { e.stopPropagation(); addToCart(item); }}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Ajouter
            </Button>
          </CardFooter>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  data-ai-hint={item.imageHint}
                />
            </div>
            <div>
                <DialogHeader>
                  <DialogTitle className="text-3xl font-extrabold mb-4">{item.name}</DialogTitle>
                  <DialogDescription className="text-base text-muted-foreground pt-2">
                    {item.description}
                  </DialogDescription>
                </DialogHeader>
                <div className="flex items-center justify-between mt-8">
                  <p className="text-3xl font-black text-primary">{item.price.toLocaleString('fr-FR')} FCFA</p>
                  <Button size="lg" onClick={() => addToCart(item)}>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Ajouter au panier
                  </Button>
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
