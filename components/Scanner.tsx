import React, { useRef, useEffect, useState } from 'react';
import { Camera, X } from 'lucide-react';

interface ScannerProps {
  onScan: (data: string) => void;
  onClose: () => void;
}

export const Scanner: React.FC<ScannerProps> = ({ onScan, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [permissionGranted, setPermissionGranted] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setPermissionGranted(true);
        }
      } catch (err) {
        console.error("Camera access denied or error:", err);
        setError("Camera access is required to scan.");
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleSimulateScan = () => {
    // In a real app, we would use a library like jsQR or simple-barcode-scanner here
    // checking frames from videoRef. 
    // For this demo, we simulate a successful scan of the demo user.
    onScan('user-001'); 
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      <div className="absolute top-4 right-4 z-10">
        <button onClick={onClose} className="p-2 bg-white/20 rounded-full text-white hover:bg-white/30 transition">
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 relative flex items-center justify-center bg-gray-900">
        {error ? (
          <div className="text-white text-center p-6">
            <p className="mb-4">{error}</p>
            <button onClick={onClose} className="bg-white text-black px-4 py-2 rounded">Close</button>
          </div>
        ) : (
          <>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className="w-full h-full object-cover opacity-80"
            />
            {/* Overlay for scan area */}
            <div className="absolute border-2 border-white/50 w-64 h-64 rounded-lg flex items-center justify-center">
                <div className="w-60 h-0.5 bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
            </div>
            <p className="absolute bottom-32 text-white/80 text-sm font-medium">Align QR code within frame</p>
          </>
        )}
      </div>

      <div className="bg-black p-6 flex flex-col items-center gap-4">
        <button 
          onClick={handleSimulateScan}
          className="w-full max-w-xs bg-brand-600 hover:bg-brand-500 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          <Camera size={20} />
          <span>Simulate Scan (Demo)</span>
        </button>
        <p className="text-gray-500 text-xs text-center">
            Since this is a web demo, use the button above to simulate scanning the Member's card.
        </p>
      </div>
    </div>
  );
};
