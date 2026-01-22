import React, { useEffect, useState } from 'react';
import QRCode from 'react-qr-code';
import { User } from '../types';
import { getStoredUser } from '../services/storage';
import { StampGrid } from './StampGrid';
import { Sparkles, History, ArrowLeft, RefreshCw } from 'lucide-react';
import { getRewardInsight } from '../services/geminiService';

interface MemberViewProps {
  onBack: () => void;
}

export const MemberView: React.FC<MemberViewProps> = ({ onBack }) => {
  const [user, setUser] = useState<User>(getStoredUser());
  const [aiInsight, setAiInsight] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState<boolean>(false);

  // Poll for updates (in case storage event doesn't trigger on same tab if we were using that method, 
  // but strictly listening to storage event is best for cross-tab. 
  // For same-tab demo where Admin and Member might switch views, we re-fetch on mount).
  
  useEffect(() => {
    const handleStorageChange = () => {
      const updated = getStoredUser();
      setUser(updated);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleAskAi = async () => {
    setLoadingAi(true);
    const text = await getRewardInsight(user);
    setAiInsight(text);
    setLoadingAi(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <button onClick={onBack} className="p-2 -ml-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft size={20} />
          </button>
          <h1 className="font-bold text-lg text-gray-800">My Card</h1>
          <div className="w-8" /> {/* Spacer for centering */}
        </div>
      </header>

      <main className="flex-1 max-w-md w-full mx-auto p-6 flex flex-col gap-8">
        {/* QR Section */}
        <div className="flex flex-col items-center gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <QRCode
              value={user.id}
              size={180}
              level="H"
              className="rounded-lg"
              fgColor="#2d241e" // coffee-900
            />
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-gray-500 text-sm">Member ID: {user.id}</p>
          </div>
        </div>

        {/* Stamps */}
        <StampGrid user={user} />

        {/* AI Insight */}
        <div className="bg-gradient-to-br from-brand-50 to-white rounded-xl p-6 border border-brand-100 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-brand-100 rounded-lg text-brand-600">
              <Sparkles size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Reward Insights</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {aiInsight || "Curious about your next reward? Ask our AI assistant!"}
              </p>
              
              {!aiInsight && (
                <button 
                  onClick={handleAskAi}
                  disabled={loadingAi}
                  className="mt-3 text-xs font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1 disabled:opacity-50"
                >
                  {loadingAi ? (
                    <>
                       <RefreshCw className="animate-spin" size={12} /> Thinking...
                    </>
                  ) : (
                    "Ask Assistant"
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* History */}
        <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                <History size={18} /> Recent Activity
            </h3>
            <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50 overflow-hidden">
                {user.history.slice(0, 3).map(evt => (
                    <div key={evt.id} className="p-4 flex justify-between items-center">
                        <div>
                            <p className="font-medium text-gray-900 text-sm">
                                {evt.type === 'add' ? 'Stamp Added' : 'Reward Redeemed'}
                            </p>
                            <p className="text-xs text-gray-400">
                                {new Date(evt.timestamp).toLocaleDateString()}
                            </p>
                        </div>
                        <span className={`text-sm font-bold ${evt.type === 'add' ? 'text-green-600' : 'text-orange-500'}`}>
                            {evt.type === 'add' ? `+${evt.amount}` : 'Redeemed'}
                        </span>
                    </div>
                ))}
                {user.history.length === 0 && (
                    <div className="p-6 text-center text-sm text-gray-400">No history yet.</div>
                )}
            </div>
        </div>
      </main>
    </div>
  );
};
