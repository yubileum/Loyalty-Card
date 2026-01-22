import React, { useState } from 'react';
import { AppRole } from './types';
import { MemberView } from './components/MemberView';
import { AdminView } from './components/AdminView';
import { Users, ShieldCheck, Coffee } from 'lucide-react';

const App: React.FC = () => {
  const [role, setRole] = useState<AppRole>(AppRole.NONE);

  if (role === AppRole.MEMBER) {
    return <MemberView onBack={() => setRole(AppRole.NONE)} />;
  }

  if (role === AppRole.ADMIN) {
    return <AdminView onBack={() => setRole(AppRole.NONE)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-coffee-900 to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Hero Section */}
        <div className="bg-coffee-100 p-8 text-center border-b border-coffee-100">
          <div className="w-16 h-16 bg-coffee-800 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Coffee size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-coffee-900 mb-2">StampLink</h1>
          <p className="text-coffee-800/80 font-medium">Customer Loyalty Program</p>
        </div>

        {/* Selection */}
        <div className="p-8 space-y-4">
            <p className="text-center text-gray-500 mb-6 text-sm">Select your role to continue</p>
            
            <button
              onClick={() => setRole(AppRole.MEMBER)}
              className="w-full group relative flex items-center gap-4 p-4 rounded-xl border-2 border-gray-100 hover:border-coffee-800 transition-all hover:bg-coffee-50 bg-white"
            >
              <div className="p-3 bg-gray-100 rounded-full text-gray-600 group-hover:bg-coffee-800 group-hover:text-white transition-colors">
                <Users size={24} />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-gray-900">I am a Member</h3>
                <p className="text-xs text-gray-500">View stamp card & rewards</p>
              </div>
            </button>

            <button
              onClick={() => setRole(AppRole.ADMIN)}
              className="w-full group relative flex items-center gap-4 p-4 rounded-xl border-2 border-gray-100 hover:border-brand-600 transition-all hover:bg-brand-50 bg-white"
            >
               <div className="p-3 bg-gray-100 rounded-full text-gray-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                <ShieldCheck size={24} />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-gray-900">I am an Admin</h3>
                <p className="text-xs text-gray-500">Scan codes & issue stamps</p>
              </div>
            </button>
        </div>
        
        <div className="bg-gray-50 p-4 text-center">
            <p className="text-xs text-gray-400">
                Demo Mode • Local Storage Persistence
            </p>
        </div>
      </div>
    </div>
  );
};

export default App;
