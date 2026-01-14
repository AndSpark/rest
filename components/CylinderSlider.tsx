
import React, { useState, useRef, useEffect } from 'react';
import { WordPair } from '../types';

interface CylinderSliderProps {
  pair: WordPair;
  index: number;
  value: number;
  onChange: (val: number) => void;
}

const CylinderSlider: React.FC<CylinderSliderProps> = ({ pair, index, value, onChange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleInteraction = (clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const newValue = Math.min(Math.max(0, (x / rect.width) * 100), 100);
      onChange(newValue);
    }
  };

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleInteraction(e.clientX);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    handleInteraction(e.touches[0].clientX);
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (isDragging) handleInteraction(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (isDragging) handleInteraction(e.touches[0].clientX);
    };
    const onEnd = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('touchend', onEnd);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [isDragging]);

  // Staggering effect based on index
  const staggerStyles = [
    { width: '94%', marginLeft: '3%' },
    { width: '88%', marginLeft: '0%' },
    { width: '96%', marginLeft: '4%' },
    { width: '84%', marginLeft: '8%' },
    { width: '92%', marginLeft: '1%' },
    { width: '90%', marginLeft: '10%' },
    { width: '98%', marginLeft: '0%' },
    { width: '86%', marginLeft: '5%' },
  ];

  const currentStagger = staggerStyles[index % staggerStyles.length];

  return (
    <div 
      ref={containerRef}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      className="h-[56px] rounded-full relative overflow-hidden flex items-center px-10 cursor-pointer border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)] select-none"
      style={{
        ...currentStagger,
        background: `linear-gradient(${pair.gradient.angle}deg, ${pair.gradient.start}, ${pair.gradient.end})`
      }}
    >
      {/* The "Fluid Wash" Overlay */}
      <div 
        className="absolute top-0 left-0 h-full bg-white/40 backdrop-blur-[1px] border-r border-white/60 transition-all duration-700 ease-out pointer-events-none z-[2]"
        style={{ 
          width: `${value}%`,
          boxShadow: '6px 0 20px rgba(255,255,255,0.4)'
        }}
      />

      <span className={`text-[11px] font-medium tracking-[0.5em] z-10 transition-all duration-500 ${value < 40 ? 'scale-110 text-stone-800 font-bold' : 'text-stone-400 font-normal'}`}>
        {pair.left}
      </span>
      <div className="flex-1"></div>
      <span className={`text-[11px] font-medium tracking-[0.5em] z-10 transition-all duration-500 ${value > 60 ? 'scale-110 text-stone-800 font-bold' : 'text-stone-400 font-normal'}`}>
        {pair.right}
      </span>
    </div>
  );
};

export default CylinderSlider;
