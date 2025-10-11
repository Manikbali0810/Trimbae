import React, { useState, useRef } from 'react';
import { CameraIcon } from './icons/CameraIcon';
import { VideoCameraIcon } from './icons/VideoCameraIcon'; // New Icon

interface ImageUploaderProps {
  onImageUpload: (imageDataUrl: string) => void;
}

const CameraModal: React.FC<{onCapture: (dataUrl: string) => void, onClose: () => void}> = ({ onCapture, onClose }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    React.useEffect(() => {
        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Error accessing camera:", err);
                alert("Could not access camera. Please ensure permissions are granted.");
                onClose();
            }
        };
        startCamera();

        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [onClose]);

    const handleCapture = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
            const dataUrl = canvas.toDataURL('image/jpeg');
            onCapture(dataUrl);
            onClose();
        }
    };
    
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
            <div className="bg-white p-4 rounded-lg shadow-xl">
                <video ref={videoRef} autoPlay playsInline className="rounded-md w-full max-w-lg"></video>
                <canvas ref={canvasRef} className="hidden"></canvas>
                <div className="flex justify-center mt-4 space-x-4">
                     <button onClick={handleCapture} className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition">Capture</button>
                     <button onClick={onClose} className="bg-gray-300 text-gray-800 py-2 px-6 rounded-lg hover:bg-gray-400 transition">Cancel</button>
                </div>
            </div>
        </div>
    );
};


const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        onImageUpload(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleCapture = (imageDataUrl: string) => {
    setImagePreview(imageDataUrl);
    onImageUpload(imageDataUrl);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
      />
      <div
        className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center transition-all duration-300"
      >
        {imagePreview ? (
          <img src={imagePreview} alt="User upload preview" className="mx-auto max-h-60 rounded-lg object-contain" />
        ) : (
          <div className="flex flex-col items-center text-gray-500">
             <div className="bg-gray-100 rounded-full p-3 mb-4">
                <CameraIcon />
             </div>
            <p className="font-semibold">Upload a photo</p>
            <p className="text-xs mt-1">PNG, JPG, WEBP accepted</p>
          </div>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4 mt-4">
          <button onClick={handleUploadClick} className="w-full text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors">
            {imagePreview ? 'Change Photo' : 'Upload from Device'}
          </button>
          <button onClick={() => setShowCamera(true)} className="w-full flex items-center justify-center gap-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-colors">
            <VideoCameraIcon/>
            Use Camera
          </button>
      </div>

       {showCamera && <CameraModal onCapture={handleCapture} onClose={() => setShowCamera(false)} />}
    </div>
  );
};

export default ImageUploader;