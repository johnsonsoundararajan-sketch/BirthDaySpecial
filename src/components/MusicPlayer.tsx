import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  // Peaceful Japanese anime-inspired pentatonic scale frequencies (C pentatonic / Kumoi scale vibes)
  const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33];

  const startAmbientMusic = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    // Play a gentle soothing chord loop
    const playNote = () => {
      if (!isPlaying) return;
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        const note = notes[Math.floor(Math.random() * notes.length)];
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note, ctx.currentTime);

        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.8);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.5);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 3.6);
      } catch (e) {
        console.error(e);
      }
    };

    playNote();
    timerRef.current = window.setInterval(playNote, 1800);
  };

  const stopAmbientMusic = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend();
    }
  };

  const toggleMusic = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      startAmbientMusic();
    } else {
      setIsPlaying(false);
      stopAmbientMusic();
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={toggleMusic}
        className={`flex items-center gap-2 px-4 py-3 rounded-full shadow-lg backdrop-blur-md border transition-all duration-300 ${
          isPlaying
            ? 'bg-pink-600/90 text-white border-pink-400 shadow-pink-500/30 scale-105'
            : 'bg-white/90 text-slate-700 border-pink-200 hover:bg-pink-50'
        }`}
        title={isPlaying ? 'Pause Background Melody' : 'Play Peaceful Anime Melody'}
      >
        <div className="relative">
          <Music className={`w-4 h-4 ${isPlaying ? 'animate-bounce text-yellow-300' : 'text-pink-500'}`} />
        </div>
        <span className="text-xs font-bold tracking-wide">
          {isPlaying ? 'Playing Melody 🌸' : 'Play Anime OST'}
        </span>
        {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-50" />}
      </button>
    </div>
  );
};
