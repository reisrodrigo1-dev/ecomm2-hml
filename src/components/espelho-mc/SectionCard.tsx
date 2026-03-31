'use client';

import { EspelhoSection, EspelhoScores } from '@/types/espelho';
import { ItemRow } from './ItemRow';
import { Check } from 'lucide-react';

interface SectionCardProps {
  section: EspelhoSection;
  scores: EspelhoScores;
  onScoreChange: (itemId: string, score: number) => void;
  onOpenResourceModal: (itemId: string) => void;
  hasSavedResource: (itemId: string) => boolean;
}

export const SectionCard = ({
  section,
  scores,
  onScoreChange,
  onOpenResourceModal,
  hasSavedResource
}: SectionCardProps) => {
  const sectionScore = section.items.reduce((sum, item) => {
    return sum + (scores[item.id] || 0);
  }, 0);

  const isQuestion = section.id.includes('_q');
  const isCompleted = sectionScore === section.maxScore;
  const percentage = (sectionScore / section.maxScore) * 100;

  // Determine progress bar color
  const getProgressColor = () => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 50) return 'bg-yellow-500';
    if (percentage > 0) return 'bg-orange-500';
    return 'bg-gray-300';
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-md p-4 md:p-6 mb-4 transition-all hover:shadow-lg">
      <div className="flex items-start justify-between mb-4 w-full">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h3 className="text-lg md:text-xl font-bold text-gray-800">
              {section.title}
            </h3>
            {isCompleted && (
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-100 flex-shrink-0">
                <Check className="w-4 h-4 text-green-600" />
              </span>
            )}
          </div>
        </div>
        
        <div className="text-right flex-shrink-0 ml-4">
          <span className="text-sm text-gray-600">Pontuação:</span>
          <p className={`text-xl md:text-2xl font-bold transition-colors whitespace-nowrap ${
            sectionScore > 0 ? 'text-red-600' : 'text-gray-400'
          }`}>
            {sectionScore.toFixed(2)} / {section.maxScore.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4 w-full">
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${getProgressColor()}`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1 text-right">
          {percentage.toFixed(0)}% concluído
        </p>
      </div>

      <div className={`space-y-3 md:space-y-4 w-full ${isQuestion ? 'border-l-4 border-red-300 pl-4' : ''}`}>
        {section.items.map((item) => (
          <ItemRow
            key={item.id}
            item={item}
            selectedScore={scores[item.id] || 0}
            onScoreChange={(score: number) => onScoreChange(item.id, score)}
            onOpenResource={() => onOpenResourceModal(item.id)}
            hasSavedResource={hasSavedResource(item.id)}
          />
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 w-full">
        <div className="flex justify-end">
          <div className="text-sm text-gray-600 flex-shrink-0">
            Máximo desta seção: <span className="font-bold text-gray-800">{section.maxScore.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
