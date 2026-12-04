import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import birthdaySong from '../assets/audio/Kiai-Happy-Birthday.mp3';

export const MusicPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      console.error('Unable to play the birthday audio.', error);
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch((error: unknown) => {
          if (error instanceof DOMException && error.name === 'NotAllowedError') {
            return;
          }
          console.error('Unable to autoplay the birthday audio.', error);
        });
    }

    return () => {
      audio?.pause();
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <audio ref={audioRef} src={birthdaySong} loop preload="none" />
      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        aria-pressed={isPlaying}
        className={`music-control flex items-center gap-2 px-4 py-3 rounded-full shadow-lg backdrop-blur-md border transition-all duration-300 ${
          isPlaying
            ? 'bg-pink-600/90 text-white border-pink-400 shadow-pink-500/30 scale-105'
            : 'bg-white/90 text-slate-700 border-pink-200 hover:bg-pink-50'
        }`}
        title={isPlaying ? 'Pause birthday music' : 'Play birthday music'}
      >
        <div className="music-control__icon relative">
          <Music className={`music-control__music-icon w-4 h-4 ${isPlaying ? 'animate-bounce text-yellow-300' : 'text-pink-500'}`} />
        </div>
        <span className="music-control__label font-ui button-copy font-bold">
          {isPlaying ? 'Happy birthday 🌸' : 'Play birthday song'}
        </span>
        {isPlaying
          ? <Volume2 className="music-control__volume w-4 h-4" />
          : <VolumeX className="music-control__volume w-4 h-4 opacity-50" />}
      </button>
    </div>
  );
};
