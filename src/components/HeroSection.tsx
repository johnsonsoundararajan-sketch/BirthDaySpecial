import React from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import confetti from 'canvas-confetti';
import heroImage from '../assets/images/anime_sakura_hero_1796242047273.jpg';

export const HeroSection: React.FC = () => {
  const handleCelebrate = () => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 }
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#171B3D] text-white">
      {/* Background Anime Illustration */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage}
          alt="Japanese anime cherry blossom scenery" 
          className="w-full h-full object-cover opacity-60 scale-105 animate-pulse duration-[10000ms]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171B3D] via-[#171B3D]/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#171B3D]/80 via-transparent to-[#171B3D]/80"></div>
      </div>

      {/* Hero Section Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6 pt-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-pink-200 text-xs font-semibold tracking-wider uppercase shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" />
          <span>The Best BabySitter</span>
        </div>

        <h1 className="text-4xl md:text-7xl font-black tracking-tight drop-shadow-lg bg-gradient-to-r from-pink-300 via-purple-300 to-pink-200 bg-clip-text text-transparent">
          {birthdayConfig.mainGreeting}
        </h1>

        <p className="text-lg md:text-2xl font-light text-pink-100/90 max-w-2xl mx-auto leading-relaxed drop-shadow">
          {birthdayConfig.subtitle}
        </p>

        <div className="pt-6">
          <button
            onClick={handleCelebrate}
            className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold px-8 py-4 rounded-full shadow-2xl hover:shadow-pink-500/50 transform hover:-translate-y-1 active:translate-y-0 transition-all duration-300 text-base"
          >
            <Heart className="w-5 h-5 text-yellow-300 fill-yellow-300 animate-bounce" />
            <span>Celebrate</span>
          </button>
        </div>
      </div>

      {/* Bottom atmospheric fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#171B3D] to-transparent pointer-events-none"></div>
    </section>
  );
};
