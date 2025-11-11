import { CartProvider } from '@/context/cart-context';
import { SiteHeader } from '@/components/site-header';
import { MenuGrid } from '@/components/menu-grid';
import Image from 'next/image';
import { ShuffleCards } from '@/components/shuffle-cards';
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import FluidGlass from '@/components/ui/fluid-glass';

export default function Home() {
  return (
    <CartProvider>
      <div className="relative flex min-h-screen w-full flex-col bg-background">
        <SiteHeader />
        <main className="flex-1">
           <div style={{ height: '600px', position: 'relative' }}>
             <FluidGlass 
                mode="lens" 
                lensProps={{
                  scale: 0.25,
                  ior: 1.15,
                  thickness: 5,
                  chromaticAberration: 0.1,
                  anisotropy: 0.01  
                }}
              />
           </div>
           
           <ScrollExpandMedia
              mediaSrc="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1920&auto=format&fit=crop"
              bgImageSrc="https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1920&auto=format&fit=crop"
              title="Le Goût Authentique"
              date="de Bambey"
              scrollToExpand="Faites défiler pour explorer"
            >
                <div id="main-content"></div>
           </ScrollExpandMedia>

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
