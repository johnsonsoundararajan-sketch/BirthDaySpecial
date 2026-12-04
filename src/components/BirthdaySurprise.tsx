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
    <section className="relative bg-gradient-to-b from-white via-pink-50 to-pink-100 px-4 py-16 text-slate-800 sm:px-6 md:py-24">
      <div className="max-w-3xl mx-auto text-center space-y-12">
        <div className="space-y-3">
          <div className="ui-label inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-100 px-4 py-2 text-pink-700 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            <span>The grand finale surprise</span>
          </div>
          <h2 className="section-heading text-slate-900">
            One last surprise...
          </h2>
          <p className="body-copy text-slate-600">
            Click the magical Japanese gift card below to reveal your final birthday blessing!
          </p>
        </div>

        {!isOpened ? (
          <div 
            onClick={handleOpenGift}
            className="font-ui group relative mx-auto max-w-lg cursor-pointer overflow-hidden rounded-[32px] border border-purple-300/40 bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-600 p-6 text-white shadow-[0_20px_50px_rgba(236,72,153,0.3)] backdrop-blur-md transition-all duration-500 hover:scale-105 hover:shadow-[0_25px_60px_rgba(236,72,153,0.4)] sm:p-10 md:p-14"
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
              <h3 className="card-heading text-yellow-300 drop-shadow">
                Unwrap the magic ✨
              </h3>
              <p className="small-copy text-pink-100 font-medium">
                Prepared with love for {birthdayConfig.recipientName}
              </p>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-xl space-y-6 rounded-[32px] border border-pink-200 bg-white p-6 text-center shadow-2xl animate-fade-in sm:p-8 md:p-12">
            <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto shadow-inner text-3xl animate-bounce">
              🌸
            </div>
            <div className="ui-label flex items-center justify-center gap-2 text-pink-600">
              <PartyPopper className="w-4 h-4" />
              <span>Surprise unwrapped successfully!</span>
            </div>
            <p className="body-copy text-slate-800 italic">
              "{birthdayConfig.finalSurpriseMessage}"
            </p>
            <div className="pt-4 flex justify-center">
              <button
                onClick={() => {
                  confetti({ particleCount: 150, spread: 100, origin: { y: 0.6 } });
                }}
                className="rounded-full bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-3 font-bold text-white shadow-lg transition hover:opacity-95"
              >
                🎉 Launch more fireworks!
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
