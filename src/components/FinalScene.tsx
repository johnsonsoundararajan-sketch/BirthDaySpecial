import React from 'react';
import { birthdayConfig } from '../data/birthdayConfig';
import { Sparkles, Heart, Moon } from 'lucide-react';

export const FinalScene: React.FC = () => {
  return (
    <footer className="relative border-t border-pink-200 bg-gradient-to-b from-white via-pink-50 to-pink-100 px-4 py-16 text-center text-slate-800 sm:px-6 md:py-24">
      <div className="max-w-3xl mx-auto space-y-8 relative z-10">
        <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center mx-auto text-pink-600 shadow-inner">
          <Moon className="w-6 h-6 animate-pulse" />
        </div>

        <h2 className="section-heading bg-gradient-to-r from-pink-600 via-purple-600 to-rose-600 bg-clip-text text-transparent">
          Happy birthday once again, {birthdayConfig.recipientName}!
        </h2>

        {/* Japanese Goodbye Scene */}
        <div className="space-y-2 py-4 animate-fade-in">
          <div className="decorative-script font-semibold text-pink-700">
            Sayonara 🌸
          </div>
          <div className="decorative-script text-purple-700 opacity-90">
            さようなら
          </div>
          <p className="small-copy ui-label pt-1 text-slate-500">
            (Goodbye)
          </p>
        </div>

        <p className="body-copy mx-auto max-w-lg text-slate-600">
          May your story always be filled with magic, wonder, and endless joy.
        </p>

        <div className="small-copy pt-8 border-t border-pink-300 flex flex-col sm:flex-row items-center justify-between text-slate-500 gap-4">
          <span className="small-copy flex items-center gap-1">
            <span>Made with love, just for {birthdayConfig.recipientName}.</span>
            <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500" />
          </span>
          <span className="ui-label text-pink-700">🌸 {birthdayConfig.websiteTitle}</span>
        </div>
      </div>
    </footer>
  );
};
