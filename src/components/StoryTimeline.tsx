import React, { useState } from 'react';
import { birthdayConfig, Chapter } from '../data/birthdayConfig';
import { Sparkles, Heart } from 'lucide-react';

export const StoryTimeline: React.FC = () => {
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const toggleFadeReveal = (id: string) => {
    if (!revealedIds.includes(id)) {
      setRevealedIds([...revealedIds, id]);
    }
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-pink-50 via-white to-pink-50 text-slate-800 relative">
      <div className="max-w-5xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-pink-700 text-xs font-semibold tracking-wider uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            <span>CHAPTERS OF JOY</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900">
            Every Beautiful Story Has Its Own Chapters
          </h2>
        </div>

        {/* Timeline list */}
        <div className="space-y-12">
          {birthdayConfig.chapters.map((chapter: Chapter) => {
            const isRevealed = revealedIds.includes(chapter.id);
            return (
              <div 
                key={chapter.id}
                onClick={() => toggleFadeReveal(chapter.id)}
                className="group bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-pink-200 flex flex-col md:flex-row gap-8 items-center cursor-pointer hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
              >
                {/* Sakura Fade Reveal Image Container (1:1 aspect ratio, full picture visible) */}
                <div className="w-full md:w-1/2 overflow-hidden rounded-2xl shadow-md aspect-square bg-pink-950 flex items-center justify-center relative">
                  <img 
                    src={chapter.image} 
                    alt={chapter.title} 
                    className={`w-full h-full object-contain transition-all duration-1000 ${
                      isRevealed ? 'opacity-100 scale-100 filter-none' : 'opacity-40 scale-105 blur-sm'
                    }`}
                  />
                  {!isRevealed && (
                    <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/40 via-purple-500/30 to-rose-400/40 backdrop-blur-xs flex flex-col items-center justify-center text-white text-center p-4 transition-opacity group-hover:opacity-90">
                      <Heart className="w-10 h-10 mb-2 text-yellow-300 fill-yellow-300 animate-bounce" />
                      <span className="font-bold text-sm tracking-wide">🌸 Click for Sakura Fade Reveal</span>
                    </div>
                  )}
                </div>

                {/* Chapter Info: Title and Happy Words only */}
                <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
                  <div className="inline-block px-3.5 py-1 rounded-full bg-pink-100 text-pink-700 text-xs font-bold tracking-wider uppercase">
                    {chapter.number}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                    {chapter.title}
                  </h3>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed italic">
                    "{chapter.description}"
                  </p>
                  <div className="pt-2 text-xs text-pink-500 font-semibold">
                    {isRevealed ? '✨ Chapter Unveiled' : '👆 Click card to reveal'}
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
