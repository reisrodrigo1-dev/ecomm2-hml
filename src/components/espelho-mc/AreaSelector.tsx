'use client';

import { EspelhoArea } from '@/types/espelho';
import { useSession } from 'next-auth/react';

interface AreaSelectorProps {
  areas: EspelhoArea[];
  selectedAreaId: string | null;
  onAreaChange: (areaId: string) => void;
}

export const AreaSelector = ({
  areas,
  selectedAreaId,
  onAreaChange
}: AreaSelectorProps) => {
  const { data: session } = useSession();
  const sortedAreas = [...areas].sort((a, b) => a.name.localeCompare(b.name));

  const handleClick = (areaId: string) => {
    onAreaChange(areaId);
  };

  return (
    <div className="w-full">
      <h2 className="text-sm font-semibold text-gray-300 mb-3 px-4 md:px-0">
        Selecione a Área da 2ª Fase:
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 px-4 md:px-0">
        {sortedAreas.map((area) => (
          <button
            key={area.id}
            onClick={() => handleClick(area.id)}
            disabled={area.name === 'Penal - Em Breve'}
            className={`py-2 md:py-3 px-2 md:px-4 rounded-lg font-medium text-sm md:text-base transition-all duration-200 ${
              area.name === 'Penal - Em Breve'
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed opacity-50'
                : selectedAreaId === area.id
                  ? 'bg-red-600 text-white shadow-lg ring-2 ring-red-400'
                  : 'bg-gray-700 text-gray-200 hover:bg-gray-600'
            }`}
            title={area.name === 'Penal - Em Breve' ? 'Área em breve' : ''}
          >
            {area.name}
          </button>
        ))}
      </div>
    </div>
  );
};
