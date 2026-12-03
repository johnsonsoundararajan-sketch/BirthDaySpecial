import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  // "Happy Birthday to You" note frequencies (Hz) and durations (beats)
  // G3=196, A3=220, B3=246.94, C4=261.63, D4=293.66, E4=329.63, F4=349.23, G4=392
  const birthdayMelody = [
    { freq: 196.00, duration: 400 }, { freq: 196.00, duration: 400 },
    { freq: 220.00, duration: 800 }, { freq: 196.00, duration: 800 },
    { freq: 261.63, duration: 800 }, { freq: 246.94, duration: 1200 },

    { freq: 196.00, duration: 400 }, { freq: 196.00, duration: 400 },
    { freq: 220.00, duration: 800 }, { freq: 196.00, duration: 800 },
    { freq: 293.66, duration: 800 }, { freq: 261.63, duration: 1200 },

    { freq: 196.00, duration: 400 }, { freq: 196.00, duration: 400 },
    { freq: 392.00, duration: 800 }, { freq: 329.63, duration: 800 },
    { freq: 261.63, duration: 800 }, { freq: 246.94, duration: 800 },
    { freq: 220.00, duration: 1200 },

    { freq: 349.23, duration: 400 }, { freq: 349.23, duration: 400 },
    { freq: 329.63, duration: 800 }, { freq: 261.63, duration: 800 },
    { freq: 293.66, duration: 800 }, { freq: 261.63, duration: 1600 }
  ];

  const startHappyBirthdaySong = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    let noteIndex = 0;

    const playNextNote = () => {
      try {
        if (!audioCtxRef.current || ctx.state !== 'running') return;
        const note = birthdayMelody[noteIndex];
        
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        // Cute music box / synth voice timbre (triangle/sine blend)
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note.freq, ctx.currentTime);

        const noteDuration = note.duration / 1000;
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + noteDuration - 0.05);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + noteDuration);

        noteIndex = (noteIndex + 1) % birthdayMelody.length;
        const nextDelay = note.duration + (noteIndex === 0 ? 1000 : 50); // pause slightly at end of song

        timerRef.current = window.setTimeout(playNextNote, nextDelay);
      } catch (e) {
        console.error(e);
      }
    };

    playNextNote();
  };

  const stopMusic = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend();
    }
  };

  const toggleMusic = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      startHappyBirthdaySong();
    } else {
      setIsPlaying(false);
      stopMusic();
    }
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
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
        title={isPlaying ? 'Pause Happy Birthday Song' : 'Play Happy Birthday in Japanese Cute Voice'}
      >
        <div className="relative">
          <Music className={`w-4 h-4 ${isPlaying ? 'animate-bounce text-yellow-300' : 'text-pink-500'}`} />
        </div>
        <span className="text-xs font-bold tracking-wide">
          {isPlaying ? 'Happy Birthday 🌸' : 'Play Birthday Song'}
        </span>
        {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-50" />}
      </button>
    </div>
  );
};
