import React from "react";

export interface SystemTraceProps {
  steps: string[];
}

export const SystemTrace: React.FC<SystemTraceProps> = ({ steps }) => {
  return (
    <div className="space-y-0">
      {steps.map((step, idx) => (
        <React.Fragment key={idx}>
          <div
            className="p-5 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 hover:bg-gradient-to-r hover:from-blue-100 hover:to-cyan-100 transition-all duration-300 group"
            role="listitem"
            aria-label={`System step ${idx + 1}: ${step}`}
          >
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 text-white flex items-center justify-center font-bold text-sm group-hover:scale-110 transition-transform shadow-lg">
                {idx + 1}
              </div>
              <p className="font-semibold text-gray-800 group-hover:text-blue-700 transition-colors">
                {step}
              </p>
            </div>
          </div>

          {idx < steps.length - 1 && (
            <div className="flex justify-center py-1">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-300 to-cyan-300 rounded-full animate-pulse" aria-hidden="true" />
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};
