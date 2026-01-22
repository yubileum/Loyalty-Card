import React from 'react';
import { Coffee, CheckCircle, Gift } from 'lucide-react';
import { User } from '../types';

interface StampGridProps {
  user: User;
}

export const StampGrid: React.FC<StampGridProps> = ({ user }) => {
  const totalSlots = user.maxStamps;
  const filledSlots = user.stamps;

  return (
    <div className="w-full max-w-sm mx-auto bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-coffee-900">Your Progress</h3>
        <span className="text-sm font-medium text-coffee-800 bg-coffee-100 px-3 py-1 rounded-full">
          {filledSlots} / {totalSlots}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {Array.from({ length: totalSlots }).map((_, index) => {
          const isFilled = index < filledSlots;
          const isLast = index === totalSlots - 1;
          
          return (
            <div
              key={index}
              className={`
                aspect-square rounded-full flex items-center justify-center border-2 transition-all duration-500
                ${isFilled 
                  ? 'bg-coffee-800 border-coffee-800 text-white scale-100' 
                  : 'bg-gray-50 border-gray-200 text-gray-300 scale-95'
                }
              `}
            >
              {isFilled ? (
                isLast ? <Gift size={20} /> : <Coffee size={20} />
              ) : (
                <div className="w-2 h-2 rounded-full bg-gray-200" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 text-center text-sm text-gray-500">
        {filledSlots >= totalSlots ? (
            <span className="text-green-600 font-bold flex items-center justify-center gap-2">
                <Gift size={16}/> Reward Unlocked! Ask staff to redeem.
            </span>
        ) : (
            <span>Collect {totalSlots - filledSlots} more for a free drink!</span>
        )}
      </div>
    </div>
  );
};
