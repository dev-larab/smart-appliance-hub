
import React from 'react';
import { View } from '../types';

interface MainMenuViewProps {
  onNavigate: (view: View) => void;
  onBack: () => void;
  onHome: () => void;
}

const MainMenuView: React.FC<MainMenuViewProps> = ({ onNavigate, onBack, onHome }) => {
  const items = [
    { label: "Prestaciones", view: View.PRESTACIONES },
    { label: "Instala tu aparato", view: View.INSTALACION },
    { label: "Manuales y documentos", view: View.MANUALES },
    { label: "Mantenimiento", view: View.MANTENIMIENTO },
    { label: "Servicios", view: View.SERVICIOS },
  ];

  return (
    <div className="flex flex-col h-full animate-fadeIn justify-between">
      <div className="flex flex-col h-full">
        <div className="flex flex-col items-center mb-2">
          <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-[#001C31]/20">SIEMENS</h1>
          <h2 className="text-[#000B2A] font-black text-sm md:text-base mt-2 uppercase tracking-tight">Conoce los detalles</h2>
        </div>

        {/* Botones con gap adaptable */}
        <div className="flex-1 flex flex-col justify-center gap-3 md:gap-4 py-4">
          {items.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onNavigate(item.view)}
              className="w-full bg-[#000B2A] text-white py-3.5 md:py-4 px-6 rounded-xl text-center
                         shadow-[0_8px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)]
                         hover:scale-[1.03] transition-all duration-300 active:scale-95 border border-white/5"
            >
              <span className="font-bold text-[11px] md:text-xs uppercase tracking-widest">{item.label}</span>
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
            title="Atrás"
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

export default MainMenuView;
