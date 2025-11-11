'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import { menuItems } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { FullMenuItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/cart-context';
import { MenuCard } from '@/components/menu-card';
import { AnimationOnScroll } from '@/components/animation-on-scroll';

export default function MenuItemPage() {
  const params = useParams();
  const { id } = params;
  const { addToCart } = useCart();

  const fullMenu: FullMenuItem[] = menuItems.map(item => {
    const imageInfo = PlaceHolderImages.find(p => p.id === item.id);
    return {
      ...item,
      image: imageInfo?.imageUrl || '',
      imageHint: imageInfo?.imageHint || '',
    };
  });

  const item = fullMenu.find(item => item.id === id);

  const relatedItems =
    item && item.name.toLowerCase().includes('fataya')
      ? fullMenu.filter(
          related =>
            related.name.toLowerCase().includes('fataya') && related.id !== item.id
        )
      : [];

  if (!item) {
    return <div className="container py-12 text-center">Plat non trouvé.</div>;
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 items-start">
        <div className="relative aspect-square w-full overflow-hidden rounded-xl shadow-lg">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            data-ai-hint={item.imageHint}
          />
        </div>
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-extrabold font-headline text-foreground tracking-tight lg:text-5xl">
            {item.name}
          </h1>
          <p className="text-lg text-muted-foreground">{item.description}</p>
          <div className="flex items-center justify-between mt-4">
            <p className="text-4xl font-black text-primary">{item.price.toLocaleString('fr-FR')} FCFA</p>
            <Button size="lg" onClick={() => addToCart(item)}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              Ajouter au panier
            </Button>
          </div>
        </div>
      </div>

      {relatedItems.length > 0 && (
        <div className="mt-24">
          <h2 className="mb-12 text-center text-3xl font-bold font-headline text-foreground md:text-4xl">
            Découvrez nos autres Fatayas
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {relatedItems.map((relatedItem, index) => (
              <AnimationOnScroll key={relatedItem.id} index={index}>
                <MenuCard item={relatedItem} />
              </AnimationOnScroll>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
