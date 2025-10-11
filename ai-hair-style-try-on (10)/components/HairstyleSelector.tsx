import React from 'react';
import type { Hairstyle } from '../types';

interface HairstyleSelectorProps {
  hairstyles: Hairstyle[];
  onHairstyleSelect: (hairstyle: Hairstyle) => void;
  selectedHairstyle: Hairstyle | null;
  isEnabled: boolean;
}

const HairstyleSelector: React.FC<HairstyleSelectorProps> = ({ hairstyles, onHairstyleSelect, selectedHairstyle, isEnabled }) => {
  return (
    <div className={`bg-white p-6 rounded-2xl shadow-lg border border-gray-200 transition-opacity duration-300 ${isEnabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
        <h2 className="text-xl font-bold mb-4 text-gray-800">3. Choose a Hairstyle</h2>
        {hairstyles.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-96 overflow-y-auto pr-2">
            {hairstyles.map((style) => (
                <div
                key={style.id}
                onClick={() => onHairstyleSelect(style)}
                className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-300 transform hover:scale-105 group ${
                    selectedHairstyle?.id === style.id ? 'border-blue-500 shadow-lg shadow-blue-500/20' : 'border-gray-200 hover:border-blue-400'
                }`}
                >
                <img src={style.imageUrl} alt={style.name} className="w-full h-24 md:h-32 object-cover" />
                <div className={`p-2 bg-gray-50 group-hover:bg-blue-50 transition-colors ${selectedHairstyle?.id === style.id ? 'bg-blue-50' : ''}`}>
                    <h3 className="text-sm font-semibold text-center text-gray-700 truncate">{style.name}</h3>
                </div>
                </div>
            ))}
            </div>
        ) : (
            <div className="text-center py-10 text-gray-500">
                <p>No hairstyles match your selection.</p>
                <p className="text-sm">Try a different face shape or gender.</p>
            </div>
        )}
    </div>
  );
};

export default HairstyleSelector;
