import React from 'react';
import { birthdayConfig, Chapter } from '../data/birthdayConfig';
import { Sparkles, Calendar } from 'lucide-react';

export const StoryTimeline: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-[#FCE4EC]/50 text-slate-800 relative">
      <div className="max-w-5xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <span className="text-xs font-semibold tracking-widest text-pink-600 uppercase">
            CHAPTERS OF JOY
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900">
            Every Beautiful Story Has Its Own Chapters
          </h2>
          <p className="text-slate-600 text-sm md:text-base max-w-xl mx-auto">
            Journey through the milestones and magical moments that make {birthdayConfig.recipientName}'s story so unforgettable.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-pink-300 ml-4 md:ml-1/2 space-y-12">
          {birthdayConfig.chapters.map((chapter: Chapter, idx: number) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={chapter.id} className="relative pl-8 md:pl-12 group">
                {/* Timeline node dot */}
                <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-pink-500 border-4 border-white shadow-md group-hover:scale-125 transition-transform"></div>

                <div className="bg-white/95 backdrop-blur-md p-6 md:p-8 rounded-3xl shadow-xl border border-pink-100 flex flex-col md:flex-row gap-6 items-center hover:shadow-2xl transition-all duration-300">
                  <div className="w-full md:w-1/2 overflow-hidden rounded-2xl shadow-md aspect-[4/3]">
                    <img 
                      src={chapter.image} 
                      alt={chapter.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="w-full md:w-1/2 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-pink-600 bg-pink-50 px-3 py-1 rounded-full">
                        {chapter.number}
                      </span>
                      {chapter.date && (
                        <div className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{chapter.date}</span>
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-black text-slate-900">{chapter.title}</h3>
                    <p className="text-slate-600 text-xs md:text-sm leading-relaxed">{chapter.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
