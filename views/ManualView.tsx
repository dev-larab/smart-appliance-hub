
import React, { useState } from 'react';

interface ManualViewProps {
  onBack: () => void;
}

const ManualView: React.FC<ManualViewProps> = ({ onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const documents = [
    { title: 'User Manual (EN)', type: 'PDF', size: '2.4 MB' },
    { title: 'Installation Guide', type: 'PDF', size: '1.8 MB' },
    { title: 'Quick Start Guide', type: 'PDF', size: '0.9 MB' },
    { title: 'Home Connect Setup', type: 'PDF', size: '1.2 MB' },
  ];

  return (
    <div className="flex flex-col h-full bg-white animate-slideUp">
      <header className="px-6 py-4 flex items-center border-b sticky top-0 bg-white z-10">
        <button onClick={onBack} className="p-2 -ml-2 text-gray-600 hover:text-black transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="flex-1 text-center font-bold text-lg text-gray-800 pr-8">Manuals & Docs</h2>
      </header>

      <div className="p-6 space-y-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search within documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-100 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
          />
          <span className="absolute right-5 top-4 text-gray-400">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
             </svg>
          </span>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider px-2">Available Downloads</h3>
          {documents.map((doc, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer group">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-red-50 text-red-600 rounded-xl flex items-center justify-center font-bold text-xs">
                  {doc.type}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">{doc.title}</h4>
                  <p className="text-xs text-gray-400">{doc.size}</p>
                </div>
              </div>
              <button className="text-gray-400 group-hover:text-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManualView;
