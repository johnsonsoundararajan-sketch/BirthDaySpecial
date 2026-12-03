import React, { useState, useEffect, useRef } from 'react';
import { birthdayConfig, Adventure } from '../data/birthdayConfig';
import { Sparkles } from 'lucide-react';

export const AdventureCollection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const items = birthdayConfig.adventures;
  const touchStartX = useRef<number>(0);

  // Fully automatic continuous scroll every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % items.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [items.length]);

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    touchStartX.current = 'touches' in e ? e.touches[0].clientX : e.clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent | React.MouseEvent) => {
    const endX = 'changedTouches' in e ? e.changedTouches[0].clientX : e.clientX;
    const diff = touchStartX.current - endX;
    if (diff > 50) {
      setCurrentIndex(prev => (prev + 1) % items.length);
    } else if (diff < -50) {
      setCurrentIndex(prev => (prev - 1 + items.length) % items.length);
    }
  };

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-pink-50 via-white to-pink-50 text-slate-800 relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-200/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-pink-700 text-xs font-semibold tracking-wider uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            <span>ANIME ADVENTURE CHAPTERS</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900">
            Your Very Own Adventures
          </h2>
        </div>

        {/* 3D Coverflow Carousel Container */}
        <div 
          className="relative h-[560px] md:h-[620px] flex items-center justify-center select-none"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleTouchStart}
          onMouseUp={handleTouchEnd}
        >
          {items.map((item, index) => {
            let offset = index - currentIndex;
            if (offset < -Math.floor(items.length / 2)) offset += items.length;
            if (offset > Math.floor(items.length / 2)) offset -= items.length;

            const absOffset = Math.abs(offset);
            const isActive = offset === 0;

            const translateX = offset * 240;
            const translateZ = -absOffset * 100;
            const rotateY = offset * -20;
            const scale = isActive ? 1 : Math.max(0.75, 1 - absOffset * 0.15);
            const opacity = absOffset > 2 ? 0 : Math.max(0.35, 1 - absOffset * 0.3);
            const zIndex = 50 - absOffset;

            return (
              <div
                key={item.id}
                onClick={() => !isActive && setCurrentIndex(index)}
                className={`absolute transition-all duration-700 ease-out group ${
                  isActive ? 'cursor-default' : 'cursor-pointer hover:opacity-90'
                }`}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity: opacity,
                  zIndex: zIndex,
                  perspective: '1200px',
                }}
              >
                <div className={`w-[240px] md:w-[280px] aspect-[9/16] rounded-3xl overflow-hidden bg-slate-950 border-2 transition-all duration-500 shadow-2xl ${
                  isActive 
                    ? 'border-pink-400 shadow-[0_0_50px_rgba(244,114,182,0.4)] ring-4 ring-pink-300/30' 
                    : 'border-pink-200/50 shadow-md'
                }`}>
                  <div className="w-full h-full relative bg-slate-950 flex items-center justify-center overflow-hidden rounded-3xl">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 rounded-3xl"
                    />
                  </div>

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-90 pointer-events-none rounded-3xl"></div>

                  {/* Title on Card */}
                  <div className="absolute bottom-0 inset-x-0 p-5 text-center space-y-1 z-10">
                    <h3 className="text-base md:text-lg font-bold text-white drop-shadow-md">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
