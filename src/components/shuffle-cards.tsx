"use client";

import { TestimonialCard } from "@/components/ui/testimonial-cards";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    testimonial: "Les fatayas sont incroyables ! C'est la première chose que je prends en sortant du travail.",
    author: "Jenn F. - Directrice Marketing @ Square"
  },
  {
    id: 2,
    testimonial: "Mon patron pense que je sais ce que je fais. Honnêtement, je ne fais que manger ici.", 
    author: "Adrian Y. - Marketing Produit @ Meta"
  },
  {
    id: 3,
    testimonial: "Je n'arrive pas à croire que c'est si bon. Si un plat coûtait 5 000 FCFA de plus, ça vaudrait chaque centime. Je vais nommer mon prochain enfant Touty.",
    author: "Devin R. - Responsable Croissance @ OpenAI"
  }
];

function ShuffleCards() {
  const [positions, setPositions] = useState(["front", "middle", "back"]);

  const handleShuffle = () => {
    const newPositions = [...positions];
    newPositions.unshift(newPositions.pop()!);
    setPositions(newPositions);
  };

  return (
    <div className="grid place-content-center overflow-hidden bg-background px-8 py-24 text-foreground min-h-[60vh] h-full w-full">
       <h2 className="mb-12 text-center text-4xl font-bold font-headline text-foreground md:text-5xl">
        Ce que nos clients disent
      </h2>
      <div className="relative mx-auto h-[450px] w-[350px] md:w-[calc(350px*1.66)]">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={testimonial.id}
            {...testimonial}
            handleShuffle={handleShuffle}
            position={positions[index]}
          />
        ))}
      </div>
    </div>
  );
}

export { ShuffleCards }
