import React, { useState } from 'react';
import { birthdayConfig, Adventure } from '../data/birthdayConfig';
import { Sparkles, Compass, Eye, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export const AdventureCollection: React.FC = () => {
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [selectedAdventure, setSelectedAdventure] = useState<Adventure | null>(null);

  const toggleReveal = (id: string) => {
    if (!revealedIds.includes(id)) {
      setRevealedIds([...revealedIds, id]);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    }
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#FFF9FC] to-[#FCE4EC] text-slate-800 relative">
      <div className="max-w-6xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <span className="text-xs font-semibold tracking-widest text-pink-600 uppercase">
            ANIME ADVENTURE CHAPTERS
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900">
            Your Very Own Adventures
          </h2>
          <p className="text-slate-600 text-sm md:text-base max-w-xl mx-auto">
            Click any adventure card below to reveal the anime artwork and magical story details!
          </p>
        </div>

        {/* Adventures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {birthdayConfig.adventures.map((adventure: Adventure) => {
            const isRevealed = revealedIds.includes(adventure.id);
            return (
              <div
                key={adventure.id}
                onClick={() => toggleReveal(adventure.id)}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-pink-100 hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between relative"
              >
                <div>
                  <div className="relative overflow-hidden aspect-[4/3] bg-pink-900/10">
                    {isRevealed ? (
                      <img
                        src={adventure.image}
                        alt={adventure.title}
                        className="w-full h-full object-cover animate-fade-in"
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-purple-900/80 to-pink-900/80 text-white text-center">
                        <Eye className="w-10 h-10 mb-2 text-yellow-300 animate-pulse" />
                        <span className="font-bold text-sm">Click to Reveal Artwork ✨</span>
                      </div>
                    )}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-pink-600 shadow">
                      Chapter {adventure.id}
                    </div>
                  </div>

                  <div className="p-6 space-y-2">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-pink-600 transition">
                      {adventure.title}
                    </h3>
                    <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
                      {adventure.description}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between text-xs font-semibold text-pink-600">
                  <span>{isRevealed ? 'Revealed ✓' : 'Click to Reveal'}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedAdventure(adventure);
                    }}
                    className="underline hover:text-pink-800"
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Adventure Detail Modal */}
        {selectedAdventure && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-pink-200 animate-fade-in relative">
              <button
                onClick={() => setSelectedAdventure(null)}
                className="absolute top-4 right-4 z-10 bg-pink-100 text-pink-600 p-2 rounded-full hover:bg-pink-200 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/9] relative">
                <img src={selectedAdventure.image} alt={selectedAdventure.title} className="w-full h-full object-cover" />
              </div>

              <div className="p-8 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-pink-600 uppercase tracking-wider">
                  <Compass className="w-4 h-4" />
                  <span>Adventure Chapter {selectedAdventure.id}</span>
                </div>
                <h3 className="text-2xl font-black text-slate-900">{selectedAdventure.title}</h3>
                <p className="text-slate-700 text-sm leading-relaxed">{selectedAdventure.details}</p>
                <div className="pt-4 border-t border-slate-100 text-xs text-slate-400">
                  Dedicated to {birthdayConfig.recipientName} 🌸
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
