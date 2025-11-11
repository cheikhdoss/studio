"use client";

import { useRef, useEffect, useState } from 'react';

interface AnimationOnScrollProps {
  children: React.ReactNode;
  index: number;
}

export function AnimationOnScroll({ children, index }: AnimationOnScrollProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const animationDelay = `${index * 100}ms`;

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-5'}`}
      style={{ animationDelay }}
    >
      {children}
    </div>
  );
}
