import React from 'react';
import { Sparkles } from 'lucide-react';
import { birthdayConfig } from '../data/birthdayConfig';
import confetti from 'canvas-confetti';
import heroImage from '../assets/images/Hero.png';

export const HeroSection: React.FC = () => {
  const greetingPrefix = birthdayConfig.mainGreeting
    .replace(birthdayConfig.recipientName, '')
    .trimEnd();

  const handleCelebrate = () => {
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 }
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#DDEEFF] text-[#393047]">
      {/* Background Anime Illustration */}
      <div className="absolute inset-0 z-0">
        <img 
            src={heroImage}
          alt="Japanese anime cherry blossom scenery" 
          className="hero-background-motion h-full w-full object-cover opacity-90 ]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFF8FD]/25 via-white/10 to-[#C084FC]/15"></div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[min(60vh,34rem)] w-[min(90vw,60rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF8FD]/20 blur-[80px]"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
        <Sparkles className="absolute left-[12%] top-[25%] h-5 w-5 animate-float text-[#FFF8FD] drop-shadow-[0_0_12px_rgba(255,105,180,0.8)]" />
        <Sparkles className="absolute right-[14%] top-[34%] h-4 w-4 animate-float text-[#FFF8FD] drop-shadow-[0_0_12px_rgba(192,132,252,0.9)]" />
        <Sparkles className="absolute bottom-[22%] left-[20%] h-4 w-4 animate-float text-[#FFF8FD] drop-shadow-[0_0_12px_rgba(255,105,180,0.8)]" />
      </div>

      {/* Hero Section Content */}
      <div className="relative z-10 mx-auto max-w-6xl space-y-8 px-5 pt-16 text-center md:space-y-10 md:px-8">
        <div className="ui-label inline-flex animate-float items-center gap-2 rounded-full border border-white/50 bg-white/30 px-5 py-3 text-transparent shadow-[0_8px_32px_rgba(109,40,217,0.15)] backdrop-blur-xl">
          <Sparkles className="h-5 w-5 text-[#8B5CF6]" />
          <span className="bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] bg-clip-text">
            Certified Babysitter
          </span>
        </div>

        <h1 className="mx-auto max-w-full drop-shadow-[0_4px_18px_rgba(255,105,180,0.32)]">
          <span className="hero-heading font-ui block bg-gradient-to-r from-[#FF65B8] via-[#C471ED] to-[#8B5CF6] bg-clip-text text-black">
            {greetingPrefix}
          </span>
          <span className="hero-name font-name block whitespace-nowrap bg-gradient-to-r from-[#FF65B8] via-[#C471ED] to-[#8B5CF6] bg-clip-text text-black drop-shadow-[0_0_16px_rgba(139,92,246,0.4)]">
            {birthdayConfig.recipientName}
          </span>
        </h1>

        <p className="hero-subtitle body-copy mx-auto max-w-2xl text-[#393047] drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]">
          {birthdayConfig.subtitle}
        </p>

        <div className="celebrate-heart-float flex justify-center pt-6">
          <button
            type="button"
            onClick={handleCelebrate}
            aria-label={`Celebrate ${birthdayConfig.recipientName}'s birthday`}
            className="celebrate-heart"
          >
            <span className="relative z-10 flex flex-col items-center gap-1">
              <span className="button-copy font-extrabold leading-[1.35] drop-shadow-sm">Celebrate</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
