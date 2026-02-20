'use client';

import { EspelhoSection, EspelhoScores } from '@/types/espelho';
import { ItemRow } from './ItemRow';

interface SectionCardProps {
  section: EspelhoSection;
  scores: EspelhoScores;
  onScoreChange: (itemId: string, score: number) => void;
}

export const SectionCard = ({
  section,
  scores,
  onScoreChange
}: SectionCardProps) => {
  const sectionScore = section.items.reduce((sum, item) => {
    return sum + (scores[item.id] || 0);
  }, 0);

  const isQuestion = section.id.includes('_q');

  return (
    <div className="bg-white rounded-xl shadow-md p-4 md:p-6 mb-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg md:text-xl font-bold text-gray-800">
          {section.title}
        </h3>
        <div className="text-right">
          <span className="text-sm text-gray-600">Pontuação:</span>
          <p className="text-xl md:text-2xl font-bold text-blue-600">
            {sectionScore.toFixed(2)} / {section.maxScore.toFixed(2)}
          </p>
        </div>
      </div>

      <div className={`space-y-3 md:space-y-4 ${isQuestion ? 'border-l-4 border-blue-300 pl-4' : ''}`}>
        {section.items.map((item) => (
          <ItemRow
            key={item.id}
            item={item}
            selectedScore={scores[item.id] || 0}
            onScoreChange={(score: number) => onScoreChange(item.id, score)}
          />
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-end">
          <div className="text-sm text-gray-600">
            Máximo desta seção: <span className="font-bold text-gray-800">{section.maxScore.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
