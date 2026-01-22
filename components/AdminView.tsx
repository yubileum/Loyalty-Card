import React, { useState } from 'react';
import { QrCode, ArrowLeft, Check, AlertCircle } from 'lucide-react';
import { Scanner } from './Scanner';
import { addStamp, getStoredUser } from '../services/storage';
import { User } from '../types';

interface AdminViewProps {
  onBack: () => void;
}

export const AdminView: React.FC<AdminViewProps> = ({ onBack }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [lastScannedUser, setLastScannedUser] = useState<User | null>(null);
  const [scanStatus, setScanStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleScan = (data: string) => {
    // In a real app, 'data' would be the User ID from the QR code
    setIsScanning(false);
    
    // Attempt to add stamp
    const updatedUser = addStamp(data);

    if (updatedUser) {
        setLastScannedUser(updatedUser);
        setScanStatus('success');
        setStatusMessage(`Stamp added for ${updatedUser.name}!`);
    } else {
        setScanStatus('error');
        setStatusMessage('User not found or invalid QR code.');
    }

    // Reset status after 3 seconds
    setTimeout(() => {
        setScanStatus('idle');
        setStatusMessage('');
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
       <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={onBack} className="p-2 -ml-2 text-gray-400 hover:text-white transition">
            <ArrowLeft size={20} />
          </button>
          <h1 className="font-bold text-lg">Admin Console</h1>
          <div className="w-8" />
        </div>
      </header>

      <main className="flex-1 max-w-md w-full mx-auto p-6 flex flex-col justify-center items-center gap-8">
        
        {/* Status Indicator */}
        {scanStatus !== 'idle' && (
            <div className={`
                w-full p-4 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300
                ${scanStatus === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'bg-red-500/20 text-red-400 border border-red-500/50'}
            `}>
                <div className={`p-2 rounded-full ${scanStatus === 'success' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                    {scanStatus === 'success' ? <Check size={20}/> : <AlertCircle size={20}/>}
                </div>
                <div>
                    <p className="font-bold text-sm">{scanStatus === 'success' ? 'Success' : 'Error'}</p>
                    <p className="text-xs opacity-90">{statusMessage}</p>
                </div>
            </div>
        )}

        {/* Main Action */}
        <div className="text-center space-y-6">
            <div className="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-700">
                <QrCode size={40} className="text-gray-400" />
            </div>
            
            <h2 className="text-2xl font-bold">Ready to Scan</h2>
            <p className="text-gray-400 max-w-xs mx-auto text-sm">
                Tap the button below to open the camera and scan a member's QR code to add a stamp.
            </p>

            <button 
                onClick={() => setIsScanning(true)}
                className="w-full bg-brand-600 hover:bg-brand-500 active:scale-95 transition-all text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-brand-900/50 flex items-center justify-center gap-3"
            >
                <QrCode size={24} />
                <span>Scan QR Code</span>
            </button>
        </div>

        {/* Recent Stats (Mock) */}
        {lastScannedUser && (
             <div className="w-full bg-gray-800 rounded-xl p-6 border border-gray-700 mt-8">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">Last Transaction</h3>
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-bold text-white">{lastScannedUser.name}</p>
                        <p className="text-sm text-gray-400">Total Stamps: {lastScannedUser.stamps}</p>
                    </div>
                    <div className="h-10 w-10 rounded-full bg-brand-900/50 flex items-center justify-center text-brand-400 font-bold border border-brand-700">
                        +1
                    </div>
                </div>
            </div>
        )}

      </main>

      {isScanning && (
        <Scanner 
            onScan={handleScan} 
            onClose={() => setIsScanning(false)} 
        />
      )}
    </div>
  );
};
