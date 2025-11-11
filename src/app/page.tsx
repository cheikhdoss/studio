import { MenuGrid } from '@/components/menu-grid';
import Image from 'next/image';
import { ShuffleCards } from '@/components/shuffle-cards';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import { FlipCard } from '@/components/ui/flip-card';

const CARDS = [
  {
    id: 0,
    title: 'Le Goût Authentique',
    description: 'de Bambey',
    src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1920&auto=format&fit=crop',
  },
  {
    id: 1,
    title: 'Des Ingrédients Frais',
    description: 'chaque jour',
    src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1920&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Une Ambiance Conviviale',
    description: 'pour tous',
    src: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1920&auto=format&fit=crop',
  },
];

export default function Home() {
  return (
    <>
      <ContainerScroll
        titleComponent={
          <h1 className="text-4xl font-semibold text-foreground md:text-6xl">
            Bienvenue chez <br />
            <span className="mt-1 leading-none font-bold">Touty Délice</span>
          </h1>
        }
      >
        <Image
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1920&auto=format&fit=crop"
          alt="hero"
          height={720}
          width={1400}
          className="mx-auto rounded-2xl object-cover h-full object-center"
          draggable={false}
        />
      </ContainerScroll>

      <div className="py-20">
        <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 md:grid-cols-3">
          {CARDS.map(card => (
            <FlipCard key={card.id} card={card} />
          ))}
        </div>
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
    </>
  );
}
