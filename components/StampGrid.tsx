import React from 'react';
import { Coffee, Gift } from 'lucide-react';
import { User } from '../types';

interface StampGridProps {
  user: User;
}

export const StampGrid: React.FC<StampGridProps> = ({ user }) => {
  const totalSlots = user.maxStamps;
  const filledSlots = user.stamps;

  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-2xl shadow-xl p-6 border border-gray-100 ring-1 ring-gray-200/50">
      <div className="flex justify-between items-end mb-6">
        <div>
           <h3 className="text-xl font-bold text-coffee-950 leading-none">Your Card</h3>
           <p className="text-xs text-gray-500 font-medium mt-1">Get 10 stamps for a free latte</p>
        </div>
        <span className="text-sm font-bold text-coffee-900 bg-coffee-100 px-3 py-1.5 rounded-lg border border-coffee-200">
          {filledSlots} / {totalSlots}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-3 sm:gap-4">
        {Array.from({ length: totalSlots }).map((_, index) => {
          const isFilled = index < filledSlots;
          const isLast = index === totalSlots - 1;
          
          return (
            <div
              key={index}
              className={`
                aspect-square rounded-full flex items-center justify-center border-2 transition-all duration-500 relative
                ${isFilled 
                  ? 'bg-coffee-900 border-coffee-900 text-white shadow-md shadow-coffee-900/30 scale-100' 
                  : 'bg-gray-50 border-gray-300 text-gray-300 scale-95'
                }
              `}
            >
              {isFilled ? (
                isLast ? <Gift size={22} className="animate-pulse" /> : <Coffee size={22} />
              ) : (
                <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 text-center text-sm font-medium">
        {filledSlots >= totalSlots ? (
            <div className="p-3 bg-green-50 text-green-800 rounded-xl border border-green-200 flex items-center justify-center gap-2 animate-bounce">
                <Gift size={18}/> 
                <span className="font-bold">Reward Unlocked! Redeem now.</span>
            </div>
        ) : (
            <div className="text-gray-600">
                Collect <span className="font-bold text-coffee-900">{totalSlots - filledSlots}</span> more for a free drink!
            </div>
        )}
      </div>
    </div>
  );
};