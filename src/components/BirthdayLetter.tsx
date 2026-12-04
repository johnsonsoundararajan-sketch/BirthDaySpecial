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
    <section className="relative bg-gradient-to-b from-white via-pink-50 to-pink-100 px-4 py-16 text-slate-800 sm:px-6 md:py-24">
      <div className="max-w-3xl mx-auto text-center space-y-12">
        <div className="space-y-3">
          <div className="ui-label inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-100 px-4 py-2 text-pink-700 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            <span>A heartfelt message</span>
          </div>
          <h2 className="section-heading text-slate-900">
            A little letter from the heart
          </h2>
          <p className="small-copy text-slate-600">
            Click the envelope below to open your personalized birthday parchment.
          </p>
        </div>

        {/* Envelope trigger */}
        {!isOpen ? (
          <div 
            onClick={() => setIsOpen(true)}
            className="font-ui group cursor-pointer inline-flex flex-col items-center justify-center bg-gradient-to-tr from-pink-500 via-rose-500 to-purple-600 text-white p-8 rounded-3xl shadow-2xl hover:scale-105 transition-all duration-300 border border-pink-400/40 relative"
          >
            <div className="absolute -top-3 -right-3 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-slate-900 shadow-lg animate-bounce">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-white/30 transition shadow-inner">
              <Mail className="w-10 h-10 text-white animate-pulse" />
            </div>
            <span className="button-copy font-bold">Open your letter 💌</span>
            <span className="small-copy mt-1 text-pink-100">Prepared exclusively for {birthdayConfig.recipientName}</span>
          </div>
        ) : (
          /* Opened Letter Modal / Card */
          <div className="relative rounded-3xl border-4 border-pink-300 bg-[#FFF9FC] p-5 text-left text-slate-800 shadow-2xl animate-fade-in sm:p-8 md:p-12">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 bg-pink-100 text-pink-600 p-2 rounded-full hover:bg-pink-200 transition"
              title="Close letter"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-6 text-pink-600">
              <Heart className="w-5 h-5 fill-pink-500" />
              <span className="ui-label">A little letter from the heart</span>
            </div>

            <div className="body-copy min-h-[300px] whitespace-pre-line text-slate-700">
              {displayedText}
              {displayedText.length < fullText.length && (
                <span className="inline-block w-2 h-5 bg-pink-500 ml-1 animate-pulse"></span>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
