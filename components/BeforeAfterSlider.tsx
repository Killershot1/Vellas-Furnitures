import React, { useState, useRef } from 'react';
import { BeforeAfterSet } from '../types';

interface BeforeAfterSliderProps {
  set: BeforeAfterSet;
  onCtaClick: () => void;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ set, onCtaClick }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1) handleMove(e.clientX);
  };

  return (
    <div className="space-y-4">
      <div 
        ref={containerRef}
        className="relative w-full aspect-square rounded-[2rem] overflow-hidden shadow-2xl cursor-ew-resize select-none border border-white/5"
        onTouchMove={handleTouchMove}
        onMouseMove={handleMouseMove}
      >
        {/* After Image (Background) */}
        <div className="absolute inset-0">
          <img 
            src={set.afterUrl} 
            alt="After" 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 right-4 bg-brand-gold text-brand-green px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg z-20">After</div>
        </div>

        {/* Before Image (Foreground) */}
        <div 
          className="absolute inset-0 z-10"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <img 
            src={set.beforeUrl} 
            alt="Before" 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 bg-white/10 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">Before</div>
        </div>

        {/* Slider Handle */}
        <div 
          className="absolute top-0 bottom-0 z-30 w-1 bg-brand-gold shadow-[0_0_15px_rgba(197,160,89,0.5)]"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-brand-gold rounded-full shadow-2xl flex items-center justify-center text-brand-green border-4 border-brand-dark active:scale-125 transition-transform duration-75">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M15.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 010 1.414zm-6 0a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 011.414 1.414L5.414 10l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </div>

      {set.encouragement && (
        <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 space-y-4">
          <p className="text-slate-300 text-sm font-medium leading-relaxed italic text-center">"{set.encouragement}"</p>
          <button 
            onClick={onCtaClick}
            className="w-full py-3 bg-brand-gold/10 border border-brand-gold/30 rounded-xl text-brand-gold text-[10px] font-black uppercase tracking-[0.2em] active:scale-95 transition-all duration-75"
          >
            Enquire about this style
          </button>
        </div>
      )}
    </div>
  );
};