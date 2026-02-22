'use client';

interface ScoreStickyBarProps {
  totalScore: number;
  maxScore: number;
}

export const ScoreStickyBar = ({ totalScore, maxScore }: ScoreStickyBarProps) => {
  const isApproved = totalScore >= 6.0;
  const percentage = (totalScore / maxScore) * 100;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t-2 border-blue-600 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-5 flex items-center justify-between">
        <div className="flex items-center gap-6 flex-1">
          <div>
            <p className="text-xs md:text-sm text-gray-400 mb-1">Nota provável:</p>
            <p className="text-2xl md:text-3xl font-bold text-white">
              {totalScore.toFixed(2)} / {maxScore.toFixed(2)}
            </p>
            <p className="text-[10px] md:text-xs text-gray-300 mt-2 max-w-xl">
              O cálculo é elaborado com base no espelho extraoficial preparado pelos professores do MeuCurso e corresponde a uma probabilidade. Acompanhe a publicação do gabarito oficial para obter o resultado real.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="hidden md:flex flex-1 max-w-xs">
            <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  isApproved ? 'bg-green-500' : 'bg-yellow-500'
                }`}
                style={{ width: `${Math.min(percentage, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div
          className={`px-4 md:px-6 py-2 md:py-3 rounded-lg font-bold text-sm md:text-base whitespace-nowrap ${
            isApproved
              ? 'bg-green-600 text-white shadow-lg'
              : 'bg-red-600 text-white shadow-lg'
          }`}
        >
          {isApproved ? '✓ Aprovado' : '✗ Reprovado'}
        </div>
      </div>
    </div>
  );
};
