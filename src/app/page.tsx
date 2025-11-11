import { CartProvider } from '@/context/cart-context';
import { SiteHeader } from '@/components/site-header';
import { MenuGrid } from '@/components/menu-grid';
import Image from 'next/image';
import { ShuffleCards } from '@/components/shuffle-cards';

export default function Home() {
  return (
    <CartProvider>
      <div className="relative flex min-h-screen w-full flex-col bg-background">
        <SiteHeader />
        <main className="flex-1">
          <section className="relative h-[60vh] w-full text-white">
            <Image
              src="https://picsum.photos/seed/fastfood/1800/1200"
              alt="Intérieur d'un fast-food animé"
              fill
              className="object-cover"
              data-ai-hint="fast food restaurant"
              priority
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
              <h1 className="mb-4 text-5xl font-extrabold tracking-tight font-headline sm:text-6xl lg:text-7xl drop-shadow-lg">
                Touty Délice
              </h1>
              <p className="mx-auto max-w-[700px] text-lg font-light md:text-xl drop-shadow-md">
                Le goût authentique de Bambey. Simple, rapide, délicieux.
              </p>
            </div>
          </section>

          <section id="menu" className="container mx-auto px-4 py-16 md:py-24">
            <h2 className="mb-12 text-center text-4xl font-bold font-headline text-foreground md:text-5xl">
              Notre Menu
            </h2>
            <MenuGrid />
          </section>

          <section>
            <ShuffleCards />
          </section>
        </main>
        <footer className="w-full border-t py-6">
          <div className="container text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Touty Délice. Fast Food à Bambey, Sénégal.</p>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
