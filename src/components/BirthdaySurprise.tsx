import React, { useState } from 'react';
import { birthdayConfig } from '../data/birthdayConfig';
import { Sparkles, PartyPopper, Gift } from 'lucide-react';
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
    <section className="py-24 px-6 bg-gradient-to-b from-pink-50 via-white to-pink-50 text-slate-800 relative overflow-hidden">
      <div className="max-w-3xl mx-auto text-center space-y-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100 border border-pink-200 text-pink-700 text-xs font-semibold tracking-wider uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            <span>THE GRAND FINALE SURPRISE</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900">
            One Last Surprise...
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Click the magical Japanese gift card below to reveal your final birthday blessing!
          </p>
        </div>

        {!isOpened ? (
          <div 
            onClick={handleOpenGift}
            className="group cursor-pointer relative max-w-lg mx-auto p-10 md:p-14 bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-600 text-white rounded-[32px] shadow-[0_20px_50px_rgba(236,72,153,0.3)] hover:shadow-[0_25px_60px_rgba(236,72,153,0.4)] hover:scale-105 transition-all duration-500 border border-purple-300/40 backdrop-blur-md overflow-hidden"
          >
            {/* Background glowing particles & golden sparkles */}
            <div className="absolute top-4 right-4 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-slate-900 shadow-lg animate-bounce">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pink-400/20 rounded-full blur-2xl"></div>

            {/* CSS/SVG Gift Box Illustration */}
            <div className="relative w-28 h-28 mx-auto mb-8 bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/30 shadow-inner flex items-center justify-center group-hover:rotate-6 transition-transform duration-500">
              <div className="relative">
                <Gift className="w-16 h-16 text-yellow-300 animate-pulse" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-pink-300 rounded-full animate-ping"></div>
              </div>
            </div>

            <div className="space-y-2 relative z-10">
              <h3 className="text-2xl md:text-3xl font-black tracking-tight text-yellow-300 drop-shadow">
                Unwrap the Magic ✨
              </h3>
              <p className="text-xs md:text-sm text-pink-100 font-medium">
                Prepared with love for {birthdayConfig.recipientName}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-white p-8 md:p-12 rounded-[32px] shadow-2xl border border-pink-200 space-y-6 animate-fade-in text-center max-w-xl mx-auto">
            <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto shadow-inner text-3xl animate-bounce">
              🌸
            </div>
            <div className="flex items-center justify-center gap-2 text-pink-600 text-xs font-bold tracking-widest uppercase">
              <PartyPopper className="w-4 h-4" />
              <span>Surprise Unwrapped Successfully!</span>
            </div>
            <p className="font-serif text-lg md:text-2xl text-slate-800 leading-relaxed italic">
              "{birthdayConfig.finalSurpriseMessage}"
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={() => {
                  confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
                }}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold px-6 py-3 rounded-full text-xs shadow-lg hover:opacity-95 transition"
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
