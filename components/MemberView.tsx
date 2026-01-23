import React, { useEffect, useState } from 'react';
import QRCode from 'react-qr-code';
import { User } from '../types';
import { getUserById } from '../services/storage';
import { StampGrid } from './StampGrid';
import { Sparkles, History, LogOut, RefreshCw, User as UserIcon, Coffee } from 'lucide-react';
import { getRewardInsight } from '../services/geminiService';

interface MemberViewProps {
  currentUser: User;
  onLogout: () => void;
}

export const MemberView: React.FC<MemberViewProps> = ({ currentUser, onLogout }) => {
  const [user, setUser] = useState<User>(currentUser);
  const [aiInsight, setAiInsight] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState<boolean>(false);

  useEffect(() => {
    setUser(currentUser);
    const handleStorageChange = () => {
      const updated = getUserById(currentUser.id);
      if (updated) {
        setUser(updated);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [currentUser.id]);

  const handleAskAi = async () => {
    setLoadingAi(true);
    const text = await getRewardInsight(user);
    setAiInsight(text);
    setLoadingAi(false);
  };

  return (
    <div className="min-h-screen bg-coffee-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-coffee-900">
             <div className="w-8 h-8 bg-coffee-900 rounded-lg flex items-center justify-center">
                 <Coffee size={18} className="text-white" />
             </div>
             <h1 className="font-bold text-lg tracking-tight">StampLink</h1>
          </div>
          <button 
            onClick={onLogout} 
            className="p-2 -mr-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all flex items-center gap-1.5 text-sm font-bold"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-md w-full mx-auto p-6 flex flex-col gap-6">
        {/* Identity Card */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200 flex flex-col items-center gap-6">
           <div className="p-3 bg-white rounded-2xl shadow-inner border border-gray-100">
            <QRCode
              value={user.id}
              size={160}
              level="H"
              className="rounded-lg mix-blend-multiply opacity-90"
              fgColor="#2d241e"
            />
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-black text-gray-900 tracking-tight mb-1">{user.name}</h2>
            <div className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-600">
                <UserIcon size={12} />
                <span>{user.username}</span>
            </div>
          </div>
        </div>

        {/* Stamps */}
        <StampGrid user={user} />

        {/* AI Insight */}
        <div className="bg-brand-50 rounded-2xl p-6 border border-brand-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
              <Sparkles size={100} className="text-brand-500" />
          </div>
          <div className="flex items-start gap-3 relative z-10">
            <div className="p-2.5 bg-brand-500 rounded-xl text-white shadow-lg shadow-brand-500/30 shrink-0">
              <Sparkles size={20} />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">Loyalty Assistant</h3>
              <p className="text-sm text-gray-700 leading-relaxed font-medium">
                {aiInsight || "Want to know how close you are to your next reward? Ask me!"}
              </p>
              
              {!aiInsight && (
                <button 
                  onClick={handleAskAi}
                  disabled={loadingAi}
                  className="mt-3 text-xs font-bold text-brand-700 bg-white border border-brand-200 hover:bg-brand-100 px-3 py-2 rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50"
                >
                  {loadingAi ? (
                    <>
                       <RefreshCw className="animate-spin" size={12} /> Analyzing...
                    </>
                  ) : (
                    "Get Update"
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* History */}
        <div className="space-y-3 pb-8">
            <h3 className="font-bold text-gray-900 flex items-center gap-2 text-sm uppercase tracking-wide opacity-60 ml-1">
                <History size={16} /> Recent Activity
            </h3>
            <div className="bg-white rounded-2xl border border-gray-200 divide-y divide-gray-100 shadow-sm overflow-hidden">
                {user.history.slice(0, 3).map(evt => (
                    <div key={evt.id} className="p-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                        <div>
                            <p className="font-bold text-gray-900 text-sm">
                                {evt.type === 'add' ? 'Stamp Added' : 'Reward Redeemed'}
                            </p>
                            <p className="text-xs font-medium text-gray-400 mt-0.5">
                                {new Date(evt.timestamp).toLocaleDateString()}
                            </p>
                        </div>
                        <span className={`text-sm font-black px-2 py-1 rounded ${evt.type === 'add' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-600'}`}>
                            {evt.type === 'add' ? `+${evt.amount}` : 'USED'}
                        </span>
                    </div>
                ))}
                {user.history.length === 0 && (
                    <div className="p-8 text-center text-sm font-medium text-gray-400">No activity recorded yet.</div>
                )}
            </div>
        </div>
      </main>
    </div>
  );
};