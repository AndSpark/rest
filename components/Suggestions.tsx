
import React from 'react';
import { RestSuggestion } from '../types';
import BackgroundOrbit from './BackgroundOrbit';

interface SuggestionsProps {
  suggestion: RestSuggestion | null;
  isLoading: boolean;
}

const Suggestions: React.FC<SuggestionsProps> = ({ suggestion, isLoading }) => {
  if (isLoading || !suggestion) {
    return (
      <div className="relative h-screen w-full flex items-center justify-center bg-pearl">
        <BackgroundOrbit opacity={0.05} />
        <div className="flex flex-col items-center gap-6 animate-pulse-slow">
          <div className="w-16 h-16 rounded-full border border-stone-100 flex items-center justify-center">
             <span className="material-symbols-outlined text-stone-300 text-3xl">auto_awesome</span>
          </div>
          <p className="text-[12px] tracking-[0.4em] text-stone-400 font-light uppercase">寻找灵感中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full flex flex-col bg-background-light overflow-y-auto no-scrollbar">
      <div className="fixed inset-0 pointer-events-none">
        <BackgroundOrbit opacity={0.08} />
      </div>
      
      <div className="relative z-50 h-full flex flex-col pt-16 px-10">
        <div className="shrink-0 w-full flex flex-col justify-center items-center py-12">
          <div className="text-center">
            <span className="text-[10px] text-slate-400 tracking-[0.25em] uppercase font-light font-space">CURRENT ENERGY</span>
            <div className="text-4xl font-extralight text-slate-800 mt-3 tracking-[0.1em] font-serif-sc">{suggestion.energyLevel}</div>
          </div>
        </div>

        <div className="flex-1 space-y-12">
          <div className="space-y-4">
            <h3 className="text-[11px] font-medium text-primary/40 tracking-[0.3em] uppercase border-l-2 border-primary/20 pl-4 font-space">灵感之源</h3>
            <p className="text-[15px] font-light leading-[1.8] text-slate-500 font-serif-sc text-justify">
              {suggestion.source}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-[11px] font-medium text-primary/40 tracking-[0.3em] uppercase border-l-2 border-primary/20 pl-4 font-space">行动指南</h3>
            <p className="text-[15px] font-light leading-[1.8] text-slate-500 font-serif-sc text-justify">
              {suggestion.action}
            </p>
          </div>

          <div className="pt-10 pb-16 flex justify-center">
            <div className="max-w-[80%] text-center">
              <div className="w-8 h-[1px] bg-slate-200 mx-auto mb-6"></div>
              <p className="text-[13px] italic text-slate-400 font-light leading-relaxed font-serif-sc">
                “ {suggestion.quote} ”
              </p>
            </div>
          </div>
        </div>
        
        {/* Adjusted bottom spacer for lower NavBar */}
        <div className="h-[100px] shrink-0"></div>
      </div>
    </div>
  );
};

export default Suggestions;
