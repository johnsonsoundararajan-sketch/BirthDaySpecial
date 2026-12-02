import React from 'react';
import { birthdayConfig } from '../data/birthdayConfig';
import { Sparkles, Heart, Moon } from 'lucide-react';

export const FinalScene: React.FC = () => {
  return (
    <footer className="relative bg-[#171B3D] text-white py-24 px-6 overflow-hidden text-center">
      <div className="absolute inset-0 z-0 opacity-40">
        <img 
          src="/src/assets/images/anime_kyoto_walk_1796242048403.jpg" 
          alt="Nighttime Kyoto anime scenery" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171B3D] via-[#171B3D]/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto space-y-6">
        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto text-yellow-300 backdrop-blur-md">
          <Moon className="w-6 h-6 animate-pulse" />
        </div>

        <h2 className="text-3xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-white via-pink-200 to-pink-400 bg-clip-text text-transparent">
          Happy Birthday Once Again, {birthdayConfig.recipientName}!
        </h2>

        <p className="text-pink-200 text-sm md:text-base">
          May your story always be filled with magic, wonder, and endless joy.
        </p>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-pink-300 gap-4">
          <span className="flex items-center gap-1">
            <span>Made with love, just for {birthdayConfig.recipientName}.</span>
            <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400" />
          </span>
          <span className="font-semibold tracking-wider">🌸 {birthdayConfig.websiteTitle}</span>
        </div>
      </div>
    </footer>
  );
};
