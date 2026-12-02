import React, { useState, useEffect } from 'react';
import { Mail, Heart, Sparkles, X } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';

export const BirthdayLetter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const fullText = birthdayConfig.letterContent;

  useEffect(() => {
    if (isOpen) {
      setDisplayedText('');
      let i = 0;
      const timer = setInterval(() => {
        if (i < fullText.length) {
          setDisplayedText(prev => prev + fullText.charAt(i));
          i++;
        } else {
          clearInterval(timer);
        }
      }, 20);
      return () => clearInterval(timer);
    }
  }, [isOpen, fullText]);

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#171B3D] to-[#30245C] text-white relative overflow-hidden">
      <div className="max-w-3xl mx-auto text-center space-y-12">
        <div className="space-y-3">
          <span className="text-xs font-semibold tracking-widest text-pink-300 uppercase">
            A HEARTFELT MESSAGE
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            A Little Letter From the Heart
          </h2>
          <p className="text-pink-200/80 text-sm md:text-base">
            Click the envelope below to open your personalized birthday parchment.
          </p>
        </div>

        {/* Envelope trigger */}
        {!isOpen ? (
          <div 
            onClick={() => setIsOpen(true)}
            className="group cursor-pointer inline-flex flex-col items-center justify-center bg-gradient-to-tr from-pink-600 to-purple-600 p-8 rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300 border border-pink-400/40 relative"
          >
            <div className="absolute -top-3 -right-3 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-slate-900 shadow-lg animate-bounce">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-white/30 transition shadow-inner">
              <Mail className="w-10 h-10 text-white animate-pulse" />
            </div>
            <span className="font-bold text-lg tracking-wide">Open Your Letter 💌</span>
            <span className="text-xs text-pink-200 mt-1">Prepared exclusively for {birthdayConfig.recipientName}</span>
          </div>
        ) : (
          /* Opened Letter Modal / Card */
          <div className="bg-[#FFF9FC] text-slate-800 p-8 md:p-12 rounded-3xl shadow-2xl border-4 border-pink-200 relative text-left animate-fade-in">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 bg-pink-100 text-pink-600 p-2 rounded-full hover:bg-pink-200 transition"
              title="Close Letter"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-6 text-pink-600">
              <Heart className="w-5 h-5 fill-pink-500" />
              <span className="font-bold tracking-wide text-xs uppercase">Special Birthday Parchement</span>
            </div>

            <div className="font-serif text-base md:text-lg leading-relaxed whitespace-pre-line text-slate-700 min-h-[260px]">
              {displayedText}
              {displayedText.length < fullText.length && (
                <span className="inline-block w-2 h-5 bg-pink-500 ml-1 animate-pulse"></span>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-pink-100 flex justify-end items-center text-xs text-slate-400">
              <span className="font-bold text-pink-600 text-sm">~ For {birthdayConfig.recipientName} 🌸</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
