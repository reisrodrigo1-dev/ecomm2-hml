'use client';

import { EspelhoItem } from '@/types/espelho';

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
  return (
    <div className="space-y-2">
      <p className="text-sm md:text-base font-medium text-gray-700">
        {item.description}
      </p>
      
      <div className="flex flex-wrap gap-2">
        {item.options.map((option) => (
          <button
            key={`${item.id}-${option}`}
            onClick={() => onScoreChange(option)}
            className={`px-3 md:px-4 py-2 md:py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              selectedScore === option
                ? 'bg-blue-600 text-white shadow-md scale-105'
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
