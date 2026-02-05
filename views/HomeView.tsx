
import React from 'react';
import { View } from '../types';

interface HomeViewProps {
  onNavigate: (view: View) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const menuItems = [
    { label: "Your Cooktop", view: View.COOKTOP },
    { label: "Cooking with Frying Sensor", view: View.FRYING_SENSOR },
    /* Fixed: Changed View.MANUALS to View.MANUALES which exists in types.ts */
    { label: "Manual and Documents", view: View.MANUALES, hasArrow: true },
    /* Fixed: Changed View.INSTALLATION to View.INSTALACION which exists in types.ts */
    { label: "How install your appliance", view: View.INSTALACION },
    { label: "Setting up Home Connect", view: View.HOME_CONNECT },
    { label: "Cooking Assistant", view: View.ASSISTANT },
    { label: "Cleaning and Care", view: View.CLEANING },
    /* Fixed: Changed View.INSTALLATION to View.INSTALACION which exists in types.ts */
    { label: "Install your appliance", view: View.INSTALACION },
  ];

  return (
    <div className="flex flex-col items-center px-6 py-4 animate-fadeIn">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold italic tracking-tighter text-gray-800 italic uppercase">
          3EBC976LH / 01
        </h1>
        <p className="text-gray-500 font-medium text-sm mt-1">FD: 0501</p>
      </header>

      <nav className="w-full space-y-3">
        {menuItems.map((item, idx) => (
          <button
            key={idx}
            onClick={() => onNavigate(item.view)}
            className="w-full bg-gray-100 hover:bg-gray-200 active:scale-[0.98] transition-all py-5 px-6 rounded-2xl text-lg font-medium text-gray-800 flex items-center justify-center relative shadow-sm border border-transparent hover:border-gray-300"
          >
            {item.label}
            {item.hasArrow && (
              <span className="absolute right-6 text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            )}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default HomeView;
