
import React from 'react';

const BackgroundOrbit: React.FC<{ opacity?: number }> = ({ opacity = 0.2 }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden animate-orbit-rotate">
      <div className="absolute rounded-full border border-stone-300 pointer-events-none" 
           style={{ width: '180px', height: '180px', opacity: opacity * 1.2 }}></div>
      <div className="absolute rounded-full border border-stone-300 pointer-events-none" 
           style={{ width: '340px', height: '340px', opacity: opacity }}></div>
      <div className="absolute rounded-full border border-stone-300 pointer-events-none" 
           style={{ width: '520px', height: '520px', opacity: opacity * 0.8 }}></div>
      <div className="absolute rounded-full border border-stone-300 pointer-events-none" 
           style={{ width: '740px', height: '740px', opacity: opacity * 0.6 }}></div>
      <div className="absolute rounded-full border border-stone-300 pointer-events-none" 
           style={{ width: '1000px', height: '1000px', opacity: opacity * 0.4 }}></div>
      <div className="absolute rounded-full border border-stone-300 pointer-events-none" 
           style={{ width: '1300px', height: '1300px', opacity: opacity * 0.2 }}></div>
      
      {/* Decorative stars/points on orbits */}
      <div className="absolute w-[520px] h-[520px] pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary/20 rounded-full blur-[1px]"></div>
      </div>
      <div className="absolute w-[740px] h-[740px] pointer-events-none rotate-[45deg]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary/10 rounded-full blur-[1px]"></div>
      </div>
    </div>
  );
};

export default BackgroundOrbit;
