"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export const FlipCard = ({ card }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div
      className="perspective-1000 h-[450px] w-full cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={handleFlip}
    >
      <motion.div
        className="preserve-3d relative h-full w-full"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Front of Card */}
        <div className="backface-hidden absolute h-full w-full overflow-hidden rounded-xl shadow-xl">
          <Image
            src={card.src}
            alt={card.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute bottom-4 left-4 text-white">
            <h3 className="text-2xl font-bold">{card.title}</h3>
            <p className="text-base">{card.description}</p>
          </div>
        </div>

        {/* Back of Card */}
        <div className="backface-hidden absolute h-full w-full rotate-y-180 overflow-hidden rounded-xl bg-card shadow-xl">
           <Image
            src={card.src}
            alt={card.title}
            fill
            className="object-cover scale-125 blur-lg opacity-30"
          />
          <div className="absolute inset-0 bg-card/70" />
          <div className="relative flex h-full flex-col items-center justify-center p-6 text-center text-card-foreground">
             <h3 className="text-2xl font-bold font-headline">{card.title}</h3>
             <p className="mt-2 text-lg text-muted-foreground">{card.description}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
