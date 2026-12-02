import React from 'react';
import { birthdayConfig } from '../data/birthdayConfig';
import { Sparkles, Heart, Moon } from 'lucide-react';

export const FinalScene: React.FC = () => {
  return (
    <footer className="relative bg-gradient-to-b from-pink-50 via-pink-100 to-pink-200 text-slate-800 py-24 px-6 overflow-hidden text-center border-t border-pink-200">
      <div className="max-w-3xl mx-auto space-y-8 relative z-10">
        <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center mx-auto text-pink-600 shadow-inner">
          <Moon className="w-6 h-6 animate-pulse" />
        </div>

        <h2 className="text-3xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-pink-600 via-purple-600 to-rose-600 bg-clip-text text-transparent">
          Happy Birthday Once Again, {birthdayConfig.recipientName}!
        </h2>

        {/* Japanese Goodbye Scene */}
        <div className="space-y-2 py-4 animate-fade-in">
          <div className="text-2xl md:text-3xl font-extrabold text-pink-700 tracking-wide font-serif">
            Sayonara 🌸
          </div>
          <div className="text-xl md:text-2xl font-light text-purple-700 font-serif tracking-widest opacity-90">
            さようなら
          </div>
          <p className="text-xs text-slate-500 uppercase tracking-widest pt-1">
            (Goodbye)
          </p>
        </div>

        <p className="text-slate-600 text-sm md:text-base max-w-lg mx-auto">
          May your story always be filled with magic, wonder, and endless joy.
        </p>

        <div className="pt-8 border-t border-pink-300 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <span className="flex items-center gap-1">
            <span>Made with love, just for {birthdayConfig.recipientName}.</span>
            <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500" />
          </span>
          <span className="font-semibold tracking-wider text-pink-700">🌸 {birthdayConfig.websiteTitle}</span>
        </div>
      </div>
    </footer>
  );
};
