
import React from 'react';
import { HistoryRecord } from '../types';
import BackgroundOrbit from './BackgroundOrbit';

interface RiverViewProps {
  history: HistoryRecord[];
}

const RiverView: React.FC<RiverViewProps> = ({ history }) => {
  const displayRecords = history.length > 0 ? history : [
    { id: 'd1', date: '今日', label: '静候初见', color: 'bg-blue-100', values: {} },
    { id: 'd2', date: '12 Oct', label: '宁静致远', color: 'bg-indigo-100', values: {} },
    { id: 'd3', date: '11 Oct', label: '思维跃迁', color: 'bg-purple-100', values: {} },
    { id: 'd4', date: '10 Oct', label: '深度沉浸', color: 'bg-emerald-100', values: {} },
  ];

  const itemHeight = 220;
  const totalHeight = Math.max(displayRecords.length * itemHeight + 500, 1100);

  const getXForY = (y: number) => 50 + Math.sin(y / 160) * 20;

  return (
    <div className="relative h-full w-full bg-[#F9FBFF] overflow-y-auto no-scrollbar">
      <div className="fixed inset-0 pointer-events-none">
        <BackgroundOrbit opacity={0.06} />
      </div>
      
      <div className="relative w-full" style={{ height: `${totalHeight}px` }}>
        
        {/* Sharp River Path SVG */}
        <svg 
          className="absolute inset-x-0 top-0 w-full h-full z-10 pointer-events-none" 
          preserveAspectRatio="none" 
          viewBox={`0 0 100 ${totalHeight}`}
        >
          <defs>
            <linearGradient id="sharp-river-grad" x1="0%" x2="0%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="#135bec" stopOpacity="0" />
              <stop offset="5%" stopColor="#135bec" stopOpacity="0.1" />
              <stop offset="25%" stopColor="#135bec" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#135bec" stopOpacity="0.3" />
              <stop offset="75%" stopColor="#135bec" stopOpacity="0.2" />
              <stop offset="95%" stopColor="#135bec" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#135bec" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          <path 
            d={generateRiverPath(totalHeight)}
            fill="none" 
            stroke="url(#sharp-river-grad)" 
            strokeWidth="1.2" 
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-50 pt-20 flex flex-col items-center">
          <div className="text-center mb-36 select-none">
            <h2 className="text-[10px] uppercase tracking-[0.6em] text-slate-400 font-light font-space">CHRONICLES OF FLOW</h2>
            <h1 className="text-[34px] font-extralight text-slate-800 mt-2 tracking-[0.15em] font-serif-sc">曲径通幽</h1>
          </div>

          <div className="w-full relative px-10">
            {displayRecords.map((item, i) => {
              const topY = 320 + i * itemHeight;
              const pathX = getXForY(topY);
              const isRight = i % 2 === 0;
              
              return (
                <div 
                  key={item.id} 
                  className={`absolute -translate-y-1/2 flex items-center gap-8 transition-all duration-1000 ease-out group`}
                  style={{ 
                    top: `${topY}px`, 
                    left: `${pathX}%`,
                    flexDirection: isRight ? 'row' : 'row-reverse',
                    transform: `translate(${isRight ? '-4px' : 'calc(-100% + 4px)'}, -50%)`
                  }}
                >
                  <div className={`relative shrink-0 w-2 h-2 rounded-full border border-white/50 bg-primary/60 group-hover:bg-primary group-hover:scale-125 transition-all duration-500 shadow-[0_0_8px_rgba(19,91,236,0.1)]`}>
                    <div className={`absolute inset-[-4px] rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors`} />
                  </div>
                  
                  <div className={`flex flex-col whitespace-nowrap ${isRight ? 'text-left' : 'text-right'}`}>
                    <span className="text-[10px] font-light text-slate-400 font-space tracking-[0.2em] mb-1 uppercase">{item.date}</span>
                    <span className="text-[14px] tracking-[0.12em] text-slate-600 font-light font-serif-sc group-hover:text-primary transition-colors">{item.label}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="absolute w-full text-center px-10" style={{ top: `${totalHeight - 200}px` }}>
            <p className="text-[11px] font-light text-slate-300 tracking-[0.3em] leading-relaxed italic max-w-[200px] mx-auto">
              “ 时间如流水，在此刻汇成静谧的长河。 ”
            </p>
          </div>
        </div>
      </div>
      
      {/* Reduced bottom spacer for lower NavBar */}
      <div className="h-[100px] shrink-0"></div>
    </div>
  );
};

function generateRiverPath(height: number): string {
  let d = "M 50 0";
  const step = 200;
  for (let y = step; y <= height + step; y += step) {
    const x = 50 + Math.sin(y / 160) * 20;
    const prevY = y - step;
    const prevX = 50 + Math.sin(prevY / 160) * 20;
    const cpY1 = prevY + step / 2;
    const cpY2 = prevY + step / 2;
    d += ` C ${prevX} ${cpY1}, ${x} ${cpY2}, ${x} ${y}`;
  }
  return d;
}

export default RiverView;
