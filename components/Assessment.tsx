
import React from 'react';
import { AssessmentState } from '../types';
import { WORD_PAIRS } from '../constants';
import CylinderSlider from './CylinderSlider';
import BackgroundOrbit from './BackgroundOrbit';

interface AssessmentProps {
  state: AssessmentState;
  onUpdate: (id: string, val: number) => void;
  onConfirm: () => void;
  isSubmitting: boolean;
}

const Assessment: React.FC<AssessmentProps> = ({ state, onUpdate, onConfirm, isSubmitting }) => {
  return (
    <div className="relative h-full w-full flex flex-col max-w-[430px] mx-auto px-6 pt-16 bg-pearl overflow-y-auto no-scrollbar">
      <BackgroundOrbit opacity={0.06} />
      
      <div className="mb-12 text-center relative z-10">
        <p className="text-[11px] tracking-[0.5em] font-light text-stone-400 select-none uppercase font-space">MIND FULL PRESENCE</p>
        <h1 className="text-2xl font-extralight text-stone-700 mt-2 tracking-widest font-serif-sc">此刻状态</h1>
      </div>

      <main className="flex-1 flex flex-col justify-center gap-[16px] relative z-10">
        {WORD_PAIRS.map((pair, idx) => (
          <CylinderSlider 
            key={pair.id} 
            pair={pair} 
            index={idx}
            value={state[pair.id] || 50} 
            onChange={(val) => onUpdate(pair.id, val)}
          />
        ))}
      </main>

      <div className="mt-12 flex flex-col items-center relative z-10">
        <button 
          onClick={onConfirm}
          disabled={isSubmitting}
          className={`w-14 h-14 rounded-full flex items-center justify-center bg-white shadow-[0_4px_24px_rgba(19,91,236,0.1)] border border-white/80 text-primary transition-all duration-500 hover:scale-105 active:scale-95 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
          ) : (
            <span className="material-symbols-outlined text-[24px] font-light">east</span>
          )}
        </button>
      </div>

      {/* Reduced bottom spacer to match new 85px NavBar */}
      <div className="h-[120px] shrink-0"></div>
    </div>
  );
};

export default Assessment;
