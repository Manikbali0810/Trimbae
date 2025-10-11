import React, { useState, useCallback, useMemo } from 'react';
import ImageUploader from '../components/ImageUploader';
import HairstyleSelector from '../components/HairstyleSelector';
import ResultDisplay from '../components/ResultDisplay';
import Spinner from '../components/Spinner';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { editImageWithHairstyle } from '../services/geminiService';
import type { Hairstyle, Gender, FaceShape } from '../types';
import type { Page } from '../App';
import { HAIRSTYLES } from '../constants';
import StyleFilters from '../components/StyleFilters';

interface TryOnPageProps {
  onNavigate: (page: Page) => void;
}

const TryOnPage: React.FC<TryOnPageProps> = ({ onNavigate }) => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [selectedHairstyle, setSelectedHairstyle] = useState<Hairstyle | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedGender, setSelectedGender] = useState<Gender | null>(null);
  const [selectedFaceShape, setSelectedFaceShape] = useState<FaceShape | null>(null);


  const handleImageUpload = useCallback((imageDataUrl: string) => {
    setOriginalImage(imageDataUrl);
    setEditedImage(null);
    setError(null);
  }, []);

  const handleGenderChange = useCallback((gender: Gender) => {
    setSelectedGender(gender);
    setSelectedFaceShape(null); // Reset face shape when gender changes
    setSelectedHairstyle(null); // Reset hairstyle
  }, []);

  const handleFaceShapeChange = useCallback((faceShape: FaceShape | null) => {
    setSelectedFaceShape(faceShape);
    setSelectedHairstyle(null); // Reset hairstyle
  }, []);

  const handleHairstyleSelect = useCallback((hairstyle: Hairstyle) => {
    setSelectedHairstyle(hairstyle);
    setError(null);
  }, []);

  const filteredHairstyles = useMemo(() => {
    if (!selectedGender) return [];
    
    let styles = HAIRSTYLES.filter(
      style => style.gender === selectedGender || style.gender === 'Unisex'
    );

    if (selectedFaceShape) {
      styles = styles.filter(style => 
        style.suitableFaceShapes.includes(selectedFaceShape)
      );
    }
    
    return styles;
  }, [selectedGender, selectedFaceShape]);

  const handleTryOn = async () => {
    if (!originalImage || !selectedHairstyle) {
      setError("Please upload an image and select a hairstyle.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      let prompt = `Give the person in the image a ${selectedHairstyle.name} hairstyle. Make it look natural and realistic, matching their face shape and the lighting.`;
      if(selectedFaceShape) {
          prompt = `Give the person in the image a ${selectedHairstyle.name} hairstyle. This hairstyle is for someone with a ${selectedFaceShape} face shape. Make it look natural and realistic, adapting the style to flatter their features and match the lighting.`
      }
      const result = await editImageWithHairstyle(originalImage, prompt);
      setEditedImage(result);
    } catch (err) {
      setError((err as Error).message || "Failed to generate hairstyle. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col font-sans">
        <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
             <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="text-xl font-bold text-gray-900" onClick={() => onNavigate('home')} style={{cursor: 'pointer'}}>
                    TRIMBAE
                </div>
                <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    Back to Home
                </button>
            </div>
        </header>
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Virtual Hair Salon
            </h1>
            <p className="text-lg text-gray-500 mt-2">Upload your photo, pick a style, and let AI work its magic!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
            <div className="space-y-8">
                <ImageUploader onImageUpload={handleImageUpload} />
                <StyleFilters
                    selectedGender={selectedGender}
                    onGenderChange={handleGenderChange}
                    selectedFaceShape={selectedFaceShape}
                    onFaceShapeChange={handleFaceShapeChange}
                    isGenderEnabled={!!originalImage}
                    isFaceShapeEnabled={!!selectedGender}
                />
                <HairstyleSelector 
                    hairstyles={filteredHairstyles}
                    onHairstyleSelect={handleHairstyleSelect} 
                    selectedHairstyle={selectedHairstyle}
                    isEnabled={!!selectedGender}
                />
            </div>
            
            <div className="sticky top-24">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
                    <h2 className="text-xl font-bold mb-4 text-gray-800">See Your New Look</h2>
                    <ResultDisplay
                        originalImage={originalImage}
                        editedImage={editedImage}
                        isLoading={isLoading}
                    />
                    {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
                </div>

                <div className="pt-6">
                     <button
                        onClick={handleTryOn}
                        disabled={!originalImage || !selectedHairstyle || isLoading}
                        className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white font-bold py-4 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                         {isLoading ? (
                            <>
                                <Spinner />
                                Generating...
                            </>
                         ) : (
                            <>
                                <SparklesIcon />
                                Try It On!
                            </>
                         )}
                     </button>
                 </div>
            </div>
        </div>
      </main>
    </div>
  );
};

export default TryOnPage;
