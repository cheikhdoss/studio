import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Poppins } from 'next/font/google';
import { CartProvider } from '@/context/cart-context';
import { SiteHeader } from '@/components/site-header';
import { FirebaseClientProvider } from '@/firebase/client-provider';

export const metadata: Metadata = {
  title: 'Touty Délice',
  description: 'Commandez vos plats préférés chez Fast Food Touty à Bambey.',
};

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${poppins.variable} font-body antialiased`}>
        <FirebaseClientProvider>
          <CartProvider>
            <div className="relative flex min-h-screen w-full flex-col bg-background">
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <footer className="w-full border-t py-6 mt-16">
                <div className="container text-center text-sm text-muted-foreground">
                  <p>&copy; {new Date().getFullYear()} Touty Délice. Fast Food à Bambey, Sénégal.</p>
                </div>
              </footer>
            </div>
            <Toaster />
          </CartProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
