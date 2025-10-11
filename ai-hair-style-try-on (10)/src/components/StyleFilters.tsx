import React from 'react';
import { GENDERS, FACE_SHAPES } from '../constants';
import type { Gender, FaceShape } from '../types';

interface StyleFiltersProps {
  selectedGender: Gender | null;
  onGenderChange: (gender: Gender) => void;
  selectedFaceShape: FaceShape | null;
  onFaceShapeChange: (faceShape: FaceShape | null) => void;
  isGenderEnabled: boolean;
  isFaceShapeEnabled: boolean;
}

const FilterButton: React.FC<{
    onClick: () => void;
    isActive: boolean;
    children: React.ReactNode;
}> = ({ onClick, isActive, children }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 text-sm font-semibold rounded-lg border transition-all duration-200 ${
            isActive
                ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100 hover:border-gray-400'
        }`}
    >
        {children}
    </button>
);

const StyleFilters: React.FC<StyleFiltersProps> = ({
  selectedGender,
  onGenderChange,
  selectedFaceShape,
  onFaceShapeChange,
  isGenderEnabled,
  isFaceShapeEnabled,
}) => {
  return (
    <div className="space-y-6">
        {/* Gender Selection */}
        <div className={`bg-white p-6 rounded-2xl shadow-lg border border-gray-200 transition-opacity duration-300 ${isGenderEnabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
            <h2 className="text-xl font-bold mb-4 text-gray-800">1. Select a Gender</h2>
            <div className="flex flex-wrap gap-3">
                {GENDERS.map(gender => (
                    <FilterButton
                        key={gender}
                        onClick={() => onGenderChange(gender)}
                        isActive={selectedGender === gender}
                    >
                        {gender}
                    </FilterButton>
                ))}
            </div>
        </div>
        
        {/* Face Shape Selection */}
         <div className={`bg-white p-6 rounded-2xl shadow-lg border border-gray-200 transition-opacity duration-300 ${isFaceShapeEnabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
            <h2 className="text-xl font-bold mb-4 text-gray-800">2. Select Your Face Shape (Optional)</h2>
             <div className="flex flex-wrap gap-3">
                {FACE_SHAPES.map(shape => (
                    <FilterButton
                        key={shape}
                        onClick={() => onFaceShapeChange(shape)}
                        isActive={selectedFaceShape === shape}
                    >
                        {shape}
                    </FilterButton>
                ))}
             </div>
             {selectedFaceShape && (
                <button 
                    onClick={() => onFaceShapeChange(null)}
                    className="text-xs text-gray-500 hover:text-blue-600 mt-3"
                >
                    Clear selection
                </button>
             )}
        </div>
    </div>
  );
};

export default StyleFilters;
