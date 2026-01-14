
import React from 'react';
import { AppView } from '../types';

interface NavBarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const NavBar: React.FC<NavBarProps> = ({ currentView, setView }) => {
  const tabs = [
    { view: AppView.ASSESSMENT, icon: 'radio_button_checked', label: '状态' },
    { view: AppView.SUGGESTIONS, icon: 'auto_awesome', label: '建议' },
    { view: AppView.RIVER, icon: 'waves', label: '长河' },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full h-[85px] pointer-events-none z-[100] flex justify-center">
      {/* Planetary Horizon Base - Flattened Arc for lower height */}
      <div className="absolute bottom-[-560px] w-[1400px] h-[650px] bg-white/95 border-t border-slate-200/60 rounded-[100%] z-0 pointer-events-auto shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
        {/* Sharper Horizon Edge Glow */}
      </div>
      
      <nav className="relative w-full max-w-[430px] h-full flex justify-around items-center px-6 pt-2 z-10 pointer-events-none">
        {tabs.map((tab) => {
          const isActive = currentView === tab.view;
          return (
            <button 
              key={tab.view}
              onClick={() => setView(tab.view)}
              className={`relative flex flex-col items-center gap-1 transition-all duration-300 outline-none pointer-events-auto ${
                isActive ? 'text-primary' : 'text-slate-400'
              }`}
            >
              {/* Refined Selection Core */}
              {isActive && (
                <div className="absolute -inset-4 bg-primary/5 rounded-full blur-xl z-0"></div>
              )}
              
              <span className={`material-symbols-outlined text-[22px] z-10 transition-all duration-300 ${isActive ? 'scale-110 drop-shadow-[0_2px_4px_rgba(19,91,236,0.2)]' : 'scale-100 opacity-80'}`}>
                {tab.icon}
              </span>
              <span className={`text-[9px] tracking-[0.2em] font-medium z-10 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                {tab.label}
              </span>

              {/* Orbital Indicator Point */}
              <div className={`mt-1 h-1 w-1 rounded-full bg-primary transition-all duration-300 transform ${
                isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
              }`}></div>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default NavBar;
