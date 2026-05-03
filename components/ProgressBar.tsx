import React from "react";

export interface ProgressBarProps {
  current: number;
  total: number;
  labels: string[];
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  total,
  labels,
}) => {
  const percentage = ((current + 1) / total) * 100;

  return (
    <div className="w-full space-y-4">
      <div className="relative w-full h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-blue-600 to-green-500 transition-all duration-500 rounded-full shadow-lg"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={current + 1}
          aria-valuemin={1}
          aria-valuemax={total}
          aria-label={`Progress: ${current + 1} of ${total}`}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 bg-gradient-to-br from-blue-500 to-green-500 rounded-full shadow-lg transition-all duration-500"
          style={{ left: `${percentage}%` }}
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-wrap gap-2 justify-between text-xs">
        {labels.map((label, idx) => (
          <div
            key={idx}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
              idx <= current
                ? "text-green-600 font-bold bg-green-50 shadow-sm"
                : idx === current + 1
                ? "text-blue-600 font-bold bg-blue-50"
                : "text-gray-500 bg-gray-50"
            }`}
          >
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white font-bold text-xs">
              {idx <= current ? "✓" : idx + 1}
            </span>
            <span className="hidden sm:inline">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

