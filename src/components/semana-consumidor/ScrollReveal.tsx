'use client';

import React, { useEffect, useRef, ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({ 
  children, 
  direction = 'up', 
  delay = 0 
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-reveal');
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const getTransform = () => {
    const transforms: Record<string, string> = {
      up: 'translateY(30px)',
      down: 'translateY(-30px)',
      left: 'translateX(30px)',
      right: 'translateX(-30px)',
    };
    return transforms[direction] || transforms.up;
  };

  return (
    <>
      <style>{`
        @keyframes revealUp {
          from {
            opacity: 0;
            transform: ${getTransform()};
          }
          to {
            opacity: 1;
            transform: translate(0);
          }
        }

        .animate-reveal {
          animation: revealUp 0.8s ease-out forwards !important;
        }
      `}</style>
      <div
        ref={ref}
        style={{
          opacity: 0,
          transformOrigin: 'center',
          animationDelay: `${delay}s`,
        }}
      >
        {children}
      </div>
    </>
  );
};

export default ScrollReveal;
