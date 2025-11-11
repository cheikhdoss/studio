import { CartProvider } from '@/context/cart-context';
import { SiteHeader } from '@/components/site-header';
import { MenuGrid } from '@/components/menu-grid';
import Image from 'next/image';
import { ShuffleCards } from '@/components/shuffle-cards';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';

export default function Home() {
  return (
    <CartProvider>
      <div className="relative flex min-h-screen w-full flex-col bg-background">
        <SiteHeader />
        <main className="flex-1">
           <div className="flex flex-col overflow-hidden">
            <ContainerScroll
              titleComponent={
                <>
                  <h1 className="text-4xl font-semibold text-foreground">
                    Bienvenue chez <br />
                    <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none text-primary">
                      Touty Délice
                    </span>
                  </h1>
                </>
              }
            >
              <Image
                src="https://picsum.photos/seed/fastfood/1400/720"
                alt="hero"
                height={720}
                width={1400}
                className="mx-auto rounded-2xl object-cover h-full object-center"
                draggable={false}
                data-ai-hint="fast food restaurant"
              />
            </ContainerScroll>
          </div>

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
