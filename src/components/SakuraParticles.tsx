import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
}

export const SakuraParticles: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const particleCount = 30;
    const initialParticles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * -100,
      size: Math.random() * 10 + 8,
      speedY: Math.random() * 0.8 + 0.4,
      speedX: (Math.random() - 0.5) * 0.6,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 2,
      opacity: Math.random() * 0.7 + 0.3
    }));

    setParticles(initialParticles);

    const interval = setInterval(() => {
      setParticles(prev =>
        prev.map(p => {
          let newY = p.y + p.speedY;
          let newX = p.x + p.speedX + Math.sin(newY * 0.03) * 0.2;
          let newRot = p.rotation + p.rotationSpeed;

          if (newY > 105) {
            newY = -10;
            newX = Math.random() * 100;
          }
          if (newX < -10) newX = 110;
          if (newX > 110) newX = -10;

          return {
            ...p,
            x: newX,
            y: newY,
            rotation: newRot
          };
        })
      );
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full bg-gradient-to-br from-pink-300 via-pink-200 to-rose-300 shadow-sm"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.7}px`,
            opacity: p.opacity,
            transform: `rotate(${p.rotation}deg)`,
            borderRadius: '60% 40% 60% 40%'
          }}
        />
      ))}
    </div>
  );
};
