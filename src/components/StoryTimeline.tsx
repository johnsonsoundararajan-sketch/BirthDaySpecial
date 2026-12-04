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
    <section className="relative bg-gradient-to-b from-white via-pink-50 to-pink-100 px-4 py-16 text-slate-800 sm:px-6 md:py-24">
      <div className="max-w-5xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <div className="ui-label inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-100 px-4 py-2 text-pink-700 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            <span>Chapters of joy</span>
          </div>
          <h2 className="section-heading text-slate-900">
            Every beautiful story has its own chapters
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
                className="group relative flex flex-col items-center gap-6 rounded-3xl border border-pink-200 bg-white/90 p-5 shadow-xl backdrop-blur-md transition-all duration-500 hover:shadow-2xl sm:gap-8 sm:p-8 md:flex-row"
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
                      <span className="small-copy font-semibold">🌸 Click for sakura fade reveal</span>
                    </div>
                  )}
                </div>

                {/* Chapter Info: Title and Happy Words only */}
                <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
                  <div className="ui-label inline-block rounded-full bg-pink-100 px-3.5 py-1.5 text-pink-700">
                    {chapter.number}
                  </div>
                  <h3 className="chapter-heading text-slate-900">
                    {chapter.title}
                  </h3>
                  <p className="body-copy italic text-slate-600">
                    "{chapter.description}"
                  </p>
                  <div className="small-copy pt-2 font-semibold text-pink-500">
                    {isRevealed ? '✨ Chapter unveiled' : '👆 Click card to reveal'}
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
