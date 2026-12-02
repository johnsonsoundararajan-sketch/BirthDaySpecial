import React from 'react';
import { birthdayConfig } from './data/birthdayConfig';
import { SakuraParticles } from './components/SakuraParticles';
import { MusicPlayer } from './components/MusicPlayer';
import { HeroSection } from './components/HeroSection';
import { BirthdayLetter } from './components/BirthdayLetter';
import { StoryTimeline } from './components/StoryTimeline';
import { AdventureCollection } from './components/AdventureCollection';
import { BirthdaySurprise } from './components/BirthdaySurprise';
import { FinalScene } from './components/FinalScene';

export default function App() {
  return (
    <div className="min-h-screen bg-[#171B3D] text-slate-800 font-sans antialiased selection:bg-pink-500 selection:text-white">
      {/* Sakura falling petals animation */}
      <SakuraParticles />

      {/* Background Music Player */}
      <MusicPlayer />

      {/* Main Content Sections */}
      <main>
        <HeroSection />

        <div id="letter">
          <BirthdayLetter />
        </div>

        <div id="story">
          <StoryTimeline />
        </div>

        <div id="adventures">
          <AdventureCollection />
        </div>

        <div id="surprise">
          <BirthdaySurprise />
        </div>
      </main>

      <FinalScene />
    </div>
  );
}
