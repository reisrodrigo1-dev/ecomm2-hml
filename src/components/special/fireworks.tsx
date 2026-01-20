"use client";

import { useEffect, useState } from "react";

interface FireworkParticle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  life: number;
  maxLife: number;
  size: number;
  trail: { x: number; y: number }[];
}

interface Burst {
  id: number;
  x: number;
  y: number;
  particles: FireworkParticle[];
  startTime: number;
}

const Fireworks = () => {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const colors = [
      '#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#f0932b',
      '#eb4d4b', '#6c5ce7', '#a29bfe', '#fd79a8', '#00b894',
      '#e17055', '#fdcb6e', '#e84393', '#00cec9', '#0984e3'
    ];

    const createBurst = (burstId: number, delay: number = 0) => {
      setTimeout(() => {
        const launchX = Math.random() * window.innerWidth;
        const launchY = window.innerHeight;
        const burstX = launchX + (Math.random() - 0.5) * 200;
        const burstY = Math.random() * window.innerHeight * 0.3 + 100;

        const particles: FireworkParticle[] = [];
        const particleCount = 20 + Math.random() * 30;

        for (let i = 0; i < particleCount; i++) {
          const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5;
          const speed = 2 + Math.random() * 4;
          const life = 60 + Math.random() * 40;

          particles.push({
            id: burstId * 1000 + i,
            x: burstX,
            y: burstY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: life,
            maxLife: life,
            size: 2 + Math.random() * 3,
            trail: []
          });
        }

        const newBurst: Burst = {
          id: burstId,
          x: burstX,
          y: burstY,
          particles,
          startTime: Date.now()
        };

        setBursts(prev => [...prev, newBurst]);

        // Remove burst after particles die
        setTimeout(() => {
          setBursts(prev => prev.filter(b => b.id !== burstId));
        }, 3000);
      }, delay);
    };

    // Create multiple bursts
    for (let i = 0; i < 8; i++) {
      createBurst(i, i * 800 + Math.random() * 400);
    }

    // Hide component after 8 seconds
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 8000);

    return () => clearTimeout(hideTimer);
  }, []);

  useEffect(() => {
    if (bursts.length === 0) return;

    const interval = setInterval(() => {
      setBursts(prevBursts =>
        prevBursts.map(burst => ({
          ...burst,
          particles: burst.particles.map(particle => {
            const newTrail = [...particle.trail, { x: particle.x, y: particle.y }];
            if (newTrail.length > 8) newTrail.shift();

            return {
              ...particle,
              x: particle.x + particle.vx,
              y: particle.y + particle.vy,
              vy: particle.vy + 0.1, // gravity
              life: particle.life - 1,
              trail: newTrail
            };
          }).filter(p => p.life > 0)
        })).filter(burst => burst.particles.length > 0)
      );
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [bursts]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {bursts.map(burst =>
        burst.particles.map(particle => (
          <div key={particle.id}>
            {/* Particle trail */}
            {particle.trail.map((point, index) => (
              <div
                key={`${particle.id}-trail-${index}`}
                className="absolute rounded-full"
                style={{
                  left: `${point.x}px`,
                  top: `${point.y}px`,
                  width: `${particle.size * (index / particle.trail.length)}px`,
                  height: `${particle.size * (index / particle.trail.length)}px`,
                  backgroundColor: particle.color,
                  opacity: (index / particle.trail.length) * 0.6,
                }}
              />
            ))}

            {/* Main particle */}
            <div
              className="absolute rounded-full"
              style={{
                left: `${particle.x}px`,
                top: `${particle.y}px`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                backgroundColor: particle.color,
                opacity: particle.life / particle.maxLife,
                boxShadow: `0 0 ${particle.size * 2}px ${particle.color}`,
              }}
            />
          </div>
        ))
      )}
    </div>
  );
};

export { Fireworks };