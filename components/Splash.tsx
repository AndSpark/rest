
import React from 'react';
import BackgroundOrbit from './BackgroundOrbit';

interface SplashProps {
  onStart: () => void;
}

const Splash: React.FC<SplashProps> = ({ onStart }) => {
  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-between py-24 bg-pearl overflow-hidden">
      <BackgroundOrbit opacity={0.1} />
      
      <div className="h-24"></div>
      
      <div className="relative z-10 flex flex-col items-center text-center px-10">
        <div className="mb-10 opacity-30">
          <div className="w-[1px] h-12 bg-neutral-400 mx-auto"></div>
        </div>
        <h1 className="text-[26px] font-extralight tracking-[0.3em] text-neutral-800 leading-relaxed font-serif-sc">
          此刻
        </h1>
        <div className="my-4 h-[0.5px] w-4 bg-neutral-300"></div>
        <h2 className="text-[26px] font-extralight tracking-[0.35em] text-neutral-800 leading-relaxed font-serif-sc">
          感知真实的律动
        </h2>
        <p className="mt-8 text-[10px] tracking-[0.4em] text-neutral-400 font-light uppercase">
          Mindful Presence
        </p>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-6 w-full">
        <button 
          onClick={onStart}
          className="w-20 h-20 rounded-full flex items-center justify-center bg-white/80 backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-neutral-200/50 text-neutral-600 transition-all duration-500 hover:scale-110 active:scale-95 group"
        >
          <span className="text-sm font-light tracking-[0.2em] text-neutral-700 font-serif-sc group-hover:text-primary transition-colors">开始</span>
        </button>
        <button className="text-[11px] tracking-[0.3em] text-neutral-400 font-light px-6 py-2 transition-colors hover:text-neutral-600 uppercase">
          跳过
        </button>
      </div>
      
      <div className="fixed inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(255,255,255,0.6)] z-0"></div>
    </div>
  );
};

export default Splash;
