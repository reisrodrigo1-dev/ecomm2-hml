'use client';

import { useState, useMemo } from 'react';
import { EspelhoArea, EspelhoScores, EspelhoSection } from '@/types/espelho';
import { espelhoMCData } from '@/constants/espelho-mc-data';
import { AreaSelector } from './AreaSelector';
import { SectionCard } from './SectionCard';
import { ScoreStickyBar } from './ScoreStickyBar';

export const EspelhoMC = () => {
  const [selectedAreaId, setSelectedAreaId] = useState<string | null>(null);
  const [scores, setScores] = useState<EspelhoScores>({});


//teste 



  const selectedArea = useMemo(() => { 

    return espelhoMCData.find((area) => area.id === selectedAreaId);
  }, [selectedAreaId]);

  const totalScore = useMemo(() => {
    return Object.values(scores).reduce((sum, score) => sum + score, 0);
  }, [scores]);

  const handleAreaChange = (areaId: string) => {
    setSelectedAreaId(areaId);
    setScores({});
  };

  const handleScoreChange = (itemId: string, score: number) => {
    setScores((prev) => ({
      ...prev,
      [itemId]: score
    }));
  };

  return (
    <div className="w-screen min-h-screen bg-gray-50 pb-32" style={{ scrollbarGutter: 'stable' }}>
      {/* Header */}
      <div className="sticky top-0 z-40 bg-gradient-to-r from-gray-900 to-gray-800 border-b-4 border-red-600 shadow-xl w-screen -ml-[calc((100vw-100%)/2)]">
        <div className="w-full px-4 md:px-6 py-6 md:py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Calculadora Espelho OAB 2ª Fase 45
          </h1>
          <p className="text-gray-300 text-sm md:text-base">
            2ª Fase - Avalie sua prova prático-profissional
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-4 md:px-6 py-8">
        {/* Area Selector */}
        <div className="mb-8 w-full">
          <AreaSelector
            areas={espelhoMCData}
            selectedAreaId={selectedAreaId}
            onAreaChange={handleAreaChange}
          />
        </div>

        {/* Sections Content */}
        <div className="w-full">
          {selectedArea ? (
            <div className="w-full">
              {selectedArea.sections.map((section: EspelhoSection) => (
                <SectionCard
                  key={section.id}
                  section={section}
                  scores={scores}
                  onScoreChange={handleScoreChange}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center w-full">
              <p className="text-xl text-gray-600">
                👉 Selecione uma área na 2ª Fase para começar
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Score Bar */}
      <ScoreStickyBar totalScore={totalScore} maxScore={10.0} />
    </div>
  );
};
