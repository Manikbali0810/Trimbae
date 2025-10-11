import React from 'react';
import Spinner from './Spinner';
import { DownloadIcon } from './icons/DownloadIcon';

interface ResultDisplayProps {
  originalImage: string | null;
  editedImage: string | null;
  isLoading: boolean;
}

const ImageBox: React.FC<{ src: string | null; label: string; isLoading?: boolean }> = ({ src, label, isLoading = false }) => (
    <div className="relative w-full aspect-square bg-gray-100 rounded-lg flex flex-col items-center justify-center overflow-hidden border border-gray-200">
        <h3 className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
            {label}
        </h3>
        {isLoading ? (
            <Spinner />
        ) : src ? (
            <img src={src} alt={label} className="w-full h-full object-cover" />
        ) : (
            <span className="text-gray-400 text-sm p-4 text-center">Your {label.toLowerCase()} image will appear here</span>
        )}
    </div>
);


const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, editedImage, isLoading }) => {
    
    const handleDownload = () => {
        if (!editedImage) return;

        fetch(editedImage)
            .then(res => res.blob())
            .then(blob => {
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;

                // Dynamically determine file extension from mime type
                const mimeType = blob.type;
                const extension = mimeType.split('/')[1] || 'png';
                link.download = `new-hairstyle.${extension}`;
                
                document.body.appendChild(link);
                link.click();
                
                // Clean up by removing the link and revoking the object URL
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
            })
            .catch(error => {
                console.error('Error downloading the image:', error);
                alert('Sorry, there was an error downloading the image.');
            });
    };

    return (
        <div className="w-full p-4 bg-white/50 rounded-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ImageBox src={originalImage} label="Original" />
                <div className="flex flex-col gap-2">
                    <ImageBox src={editedImage} label="New Style" isLoading={isLoading} />
                    {editedImage && !isLoading && (
                        <button
                            onClick={handleDownload}
                            className="w-full flex items-center justify-center gap-2 bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                        >
                            <DownloadIcon />
                            Download Image
                        </button>
                    )}
                </div>
            </div>
            {!originalImage && !isLoading && (
                <div className="mt-4 text-center text-gray-500">
                    <p>Get started by uploading your photo and selecting a hairstyle!</p>
                </div>
            )}
        </div>
    );
};

export default ResultDisplay;
