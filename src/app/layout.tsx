import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Poppins } from 'next/font/google';
import { Cursor } from '@/components/ui/cursor';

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
        <Cursor />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
