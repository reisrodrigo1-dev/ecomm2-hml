'use client';

import { EspelhoItem } from '@/types/espelho';
import { useState } from 'react';

interface ItemRowProps {
  item: EspelhoItem;
  selectedScore: number;
  onScoreChange: (score: number) => void;
}

export const ItemRow = ({
  item,
  selectedScore,
  onScoreChange
}: ItemRowProps) => {
  const isAnswered = selectedScore > 0;

  return (
    <div className="space-y-2">
      <div className="flex items-start gap-2">
        <p className="text-sm md:text-base font-medium text-gray-700 flex-1">
          {item.description}
        </p>
        {isAnswered && (
          <span className="text-lg md:text-xl text-green-500 font-bold flex-shrink-0">✓</span>
        )}
      </div>
      
      {/* Desktop: flex wrap - Mobile: grid 2 columns */}
      <div className="hidden md:flex flex-wrap gap-2">
        {item.options.map((option) => (
          <button
            key={`${item.id}-${option}`}
            onClick={() => onScoreChange(option)}
            className={`px-3 md:px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              selectedScore === option
                ? 'bg-red-600 text-white shadow-md scale-105'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {option.toFixed(2)}
          </button>
        ))}
      </div>

      {/* Mobile: grid 2 columns */}
      <div className="md:hidden grid grid-cols-2 gap-2">
        {item.options.map((option) => (
          <button
            key={`${item.id}-${option}`}
            onClick={() => onScoreChange(option)}
            className={`px-2 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
              selectedScore === option
                ? 'bg-red-600 text-white shadow-md scale-105'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {option.toFixed(2)}
          </button>
        ))}
      </div>
    </div>
  );
};
