import { CartProvider } from '@/context/cart-context';
import { SiteHeader } from '@/components/site-header';
import { MenuGrid } from '@/components/menu-grid';

export default function Home() {
  return (
    <CartProvider>
      <div className="relative flex min-h-screen w-full flex-col">
        <SiteHeader />
        <main className="flex-1">
          <section className="container mx-auto px-4 py-8 md:py-12">
            <div className="text-center">
              <h1 className="mb-4 text-3xl font-bold tracking-tight text-primary font-headline sm:text-5xl lg:text-6xl">
                Bienvenue chez Touty Délice
              </h1>
              <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl">
                Le goût authentique de Bambey, directement chez vous. Parcourez notre menu et commandez en quelques clics !
              </p>
            </div>
          </section>

          <section id="menu" className="container mx-auto px-4 py-8 md:py-12">
            <h2 className="mb-8 text-center text-3xl font-bold font-headline text-primary md:text-4xl">
              Notre Menu
            </h2>
            <MenuGrid />
          </section>
        </main>
        <footer className="w-full border-t border-border/40 py-6">
          <div className="container text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Touty Délice. Fast Food à Bambey, Sénégal.</p>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
