
import React from 'react';

interface SubMenuItem {
  label: string;
  url: string;
}

interface SubMenuViewProps {
  title: string;
  items: SubMenuItem[];
  onBack: () => void;
  onHome: () => void;
}

const SubMenuView: React.FC<SubMenuViewProps> = ({ title, items, onBack, onHome }) => {
  const handleItemClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col h-full animate-fadeIn justify-between">
      <div className="flex flex-col h-full">
        <div className="w-full flex flex-col items-center mb-2">
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-[#001C31]/20">SIEMENS</h1>
          <h2 className="text-[#000B2A] font-black text-sm md:text-base mt-4 uppercase tracking-tight text-center px-2">{title}</h2>
        </div>

        <div className="flex-1 flex flex-col justify-center gap-2 md:gap-3 py-4">
          {items.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleItemClick(item.url)}
              className="w-full bg-[#000B2A] text-white py-3 md:py-3.5 px-4 rounded-xl text-center font-bold text-[10px] md:text-[11px] uppercase tracking-wide
                         shadow-[0_8px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)]
                         hover:scale-[1.02] transition-all duration-300 active:scale-95 border border-white/5 group relative overflow-hidden"
            >
              <span className="relative z-10">{item.label}</span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </button>
          ))}
        </div>

        {/* Navegación Inferior */}
        <div className="flex justify-center gap-6 md:gap-8 pb-2">
          <button 
            onClick={onBack}
            className="w-12 h-12 md:w-14 md:h-14 bg-[#000B2A] text-white rounded-full flex items-center justify-center
                       shadow-[0_8px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)]
                       hover:scale-110 hover:brightness-125 transition-all active:scale-90 border border-white/10"
            title="Volver"
          >
            <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={onHome}
            className="w-12 h-12 md:w-14 md:h-14 bg-[#000B2A] text-white rounded-full flex items-center justify-center
                       shadow-[0_8px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)]
                       hover:scale-110 hover:brightness-125 transition-all active:scale-90 border border-white/10"
            title="Inicio"
          >
            <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubMenuView;
