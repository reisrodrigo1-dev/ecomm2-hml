'use client';

interface ScoreStickyBarProps {
  probableScore: number;
  resourceScore: number;
  recursalMargin: number;
  scoreWithAppeal: number;
  maxScore: number;
  hasFilledItems: boolean;
}

export const ScoreStickyBar = ({
  probableScore,
  resourceScore,
  recursalMargin,
  scoreWithAppeal,
  maxScore,
  hasFilledItems
}: ScoreStickyBarProps) => {
  const isApproved = probableScore >= 6.0;
  const hasAppealApprovalChance = scoreWithAppeal >= 6.0 && probableScore < 6.0;
  const percentage = (probableScore / maxScore) * 100;
  const appealProgress = (scoreWithAppeal / 6.0) * 100;

  // Probabilidade de aprovação com recurso:
  // - Se nota provável >= 6.0: probabilidade muito alta.
  // - Se nota com provimento >= 6.0: existe chance real, com piso mínimo.
  // - Se nota com provimento < 6.0: chance limitada por não alcançar a nota de corte.
  const approvalProbability = (() => {
    if (!hasFilledItems) {
      return 0;
    }

    const clamp = (value: number, min: number, max: number) =>
      Math.max(min, Math.min(max, value));

    const baseProgress = clamp(probableScore / 6.0, 0, 1);
    const optimisticProgress = clamp(scoreWithAppeal / 6.0, 0, 1);
    const resourceStrength = clamp(resourceScore / 2.0, 0, 1);
    const aboveCutoff = clamp((scoreWithAppeal - 6.0) / 2.0, 0, 1);

    if (probableScore >= 6.0) {
      return 97;
    }

    let value: number;

    if (scoreWithAppeal >= 6.0) {
      // Chance real de aprovação: aumenta com folga acima de 6.0,
      // sustentação da nota base e robustez do recurso.
      value = Math.round(
        62 + aboveCutoff * 22 + baseProgress * 10 + resourceStrength * 6
      );
    } else {
      // Ainda abaixo da nota de corte mesmo com provimento.
      value = Math.round(
        20 + optimisticProgress * 35 + baseProgress * 10 + resourceStrength * 5
      );
      value = Math.min(value, 64);
    }

    return clamp(value, 5, 99);
  })();

  // Determine progress color based on score
  const getProgressColor = () => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-blue-500';
    if (percentage >= 40) return 'bg-yellow-500';
    if (percentage > 0) return 'bg-orange-500';
    return 'bg-gray-500';
  };

  // Determine text color
  const getStatusTextColor = () => {
    if (percentage >= 80) return 'text-green-400';
    if (percentage >= 60) return 'text-blue-400';
    if (percentage >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t-2 border-red-600 bg-gray-900 shadow-2xl">
      <div className="mx-auto w-full max-w-7xl px-4 py-3 md:py-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-5">
          <div className="rounded-lg bg-gray-800/70 p-2.5">
            <p className="text-[11px] text-gray-400">Nota provável</p>
            <p className={`text-lg font-bold ${getStatusTextColor()}`}>{probableScore.toFixed(2)}</p>
          </div>

          <div className="rounded-lg bg-gray-800/70 p-2.5">
            <p className="text-[11px] text-gray-400">Nota de recurso</p>
            <p className="text-lg font-bold text-white">{resourceScore.toFixed(2)}</p>
          </div>

          <div className="rounded-lg bg-gray-800/70 p-2.5">
            <p className="text-[11px] text-gray-400">Margem recursal</p>
            <p className="text-lg font-bold text-white">{recursalMargin.toFixed(2)}</p>
          </div>

          <div className="rounded-lg bg-gray-800/70 p-2.5">
            <p className="text-[11px] text-gray-400">Com provimento</p>
            <p className="text-lg font-bold text-white">{scoreWithAppeal.toFixed(2)}</p>
          </div>

          <div className="col-span-2 md:col-span-4 lg:col-span-1 rounded-lg bg-gray-800/70 p-2.5">
            <p className="text-[11px] text-gray-400">Chance recursal</p>
            <p className="text-lg font-bold text-white">{approvalProbability}%</p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs text-gray-300">
              <span>Progresso para 6.0 com recurso</span>
              <span>{Math.min(appealProgress, 100).toFixed(0)}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-700">
              <div
                className={`h-full transition-all duration-300 ${getProgressColor()}`}
                style={{ width: `${Math.min(appealProgress, 100)}%` }}
              />
            </div>
          </div>

          <div
            className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-bold whitespace-nowrap ${
              isApproved
                ? 'bg-green-600 text-white'
                : hasAppealApprovalChance
                ? 'bg-blue-600 text-white'
                : approvalProbability >= 60
                ? 'bg-yellow-600 text-white'
                : 'bg-red-600 text-white'
            }`}
          >
            {isApproved
              ? '✓ Aprovado'
              : hasAppealApprovalChance
              ? '↗ Chance com recurso'
              : approvalProbability >= 60
              ? '⚠ Em disputa'
              : '✗ Reprovado'}
          </div>
        </div>

        <p className="mt-2 text-[10px] text-gray-400 md:text-xs">
          Probabilidade estimada por modelo interno: nota provável, nota com provimento e força do recurso pleiteado.
        </p>
      </div>
    </div>
  );
};
