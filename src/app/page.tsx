import { CartProvider } from '@/context/cart-context';
import { SiteHeader } from '@/components/site-header';
import { MenuGrid } from '@/components/menu-grid';

export default function Home() {
  return (
    <CartProvider>
      <div className="relative flex min-h-screen w-full flex-col bg-background">
        <SiteHeader />
        <main className="flex-1">
          <section className="container mx-auto px-4 py-16 md:py-24">
            <div className="text-center">
              <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground font-headline sm:text-5xl lg:text-6xl">
                Touty Délice
              </h1>
              <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl">
                Le goût authentique de Bambey. Simple, rapide, délicieux.
              </p>
            </div>
          </section>

          <section id="menu" className="container mx-auto px-4 pb-16 md:pb-24">
            <h2 className="mb-10 text-center text-3xl font-bold font-headline text-foreground md:text-4xl">
              Menu
            </h2>
            <MenuGrid />
          </section>
        </main>
        <footer className="w-full py-6">
          <div className="container text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Touty Délice. Fast Food à Bambey, Sénégal.</p>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
