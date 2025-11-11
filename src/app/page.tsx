import { MenuGrid } from '@/components/menu-grid';
import Image from 'next/image';
import { ShuffleCards } from '@/components/shuffle-cards';
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';

export default function Home() {
  return (
    <>
      <ContainerScroll
        titleComponent={
          <h1 className="text-4xl font-semibold text-foreground md:text-6xl">
            Bienvenue chez <br />
            <span className="mt-1 leading-none font-bold">
              Touty Délice
            </span>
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
    </>
  );
}
