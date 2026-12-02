import React, { useState } from 'react';
import { birthdayConfig } from '../data/birthdayConfig';
import { Gift, Sparkles, Heart, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

export const BirthdaySurprise: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenGift = () => {
    setIsOpened(true);
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.5 }
    });
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#FCE4EC] to-[#30245C] text-white relative overflow-hidden">
      <div className="max-w-3xl mx-auto text-center space-y-12">
        <div className="space-y-3">
          <span className="text-xs font-semibold tracking-widest text-pink-300 uppercase">
            THE GRAND FINALE SURPRISE
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            One Last Surprise...
          </h2>
          <p className="text-pink-100 text-sm md:text-base">
            Click the magical Japanese gift box below to reveal your final birthday blessing!
          </p>
        </div>

        {!isOpened ? (
          <div 
            onClick={handleOpenGift}
            className="group cursor-pointer inline-flex flex-col items-center justify-center p-10 bg-gradient-to-tr from-pink-600 via-purple-600 to-indigo-600 rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-pink-300 relative"
          >
            <div className="absolute -top-4 -right-4 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-slate-900 shadow-lg animate-bounce">
              <Sparkles className="w-5 h-5" />
            </div>

            <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-xl mb-6 border-2 border-white/30 group-hover:rotate-6 transition-transform">
              <img 
                src="/src/assets/images/anime_gift_box_1796242048048.jpg" 
                alt="Magical Gift Box" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center gap-2 text-xl font-extrabold text-yellow-300 mb-1">
              <Gift className="w-6 h-6 animate-pulse" />
              <span>Unwrap the Magic ✨</span>
            </div>
            <span className="text-xs text-pink-200">Prepared with love for {birthdayConfig.recipientName}</span>
          </div>
        ) : (
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12 rounded-3xl shadow-2xl space-y-6 animate-fade-in text-center">
            <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto text-slate-900 shadow-lg text-3xl animate-bounce">
              🌸
            </div>
            <div className="flex items-center justify-center gap-2 text-pink-300 text-xs font-bold tracking-widest uppercase">
              <PartyPopper className="w-4 h-4" />
              <span>Surprise Unwrapped Successfully!</span>
            </div>
            <p className="font-serif text-lg md:text-2xl text-pink-100 leading-relaxed max-w-xl mx-auto italic">
              "{birthdayConfig.finalSurpriseMessage}"
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={() => {
                  confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
                }}
                className="bg-gradient-to-r from-yellow-400 to-pink-500 text-slate-900 font-bold px-6 py-3 rounded-full text-xs shadow-lg hover:opacity-95 transition"
              >
                🎉 Launch More Fireworks!
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
