"use client";

import React, { useState } from "react";

export interface StepListProps {
  steps: string[];
  descriptions?: string[];
}

export const StepList: React.FC<StepListProps> = ({ steps, descriptions }) => {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {steps.map((step, idx) => (
        <button
          key={idx}
          onClick={() =>
            setExpandedIdx(expandedIdx === idx ? null : idx)
          }
          className="w-full text-left p-4 bg-white border-l-4 border-blue-500 hover:bg-blue-50 hover:shadow-lg transition-all duration-200 rounded group"
          aria-expanded={expandedIdx === idx}
          aria-label={`Step ${idx + 1}: ${step}`}
        >
          <div className="flex items-start gap-3">
            <span className="flex-shrink-0 inline-flex items-center justify-center h-8 w-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white font-semibold text-sm group-hover:scale-110 transition-transform">
              {idx + 1}
            </span>
            <span className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
              {step}
            </span>
            <span className="ml-auto text-blue-500 text-xl group-hover:translate-x-1 transition-transform">
              {expandedIdx === idx ? "−" : "+"}
            </span>
          </div>

          {expandedIdx === idx && (
            <div className="mt-4 ml-11 text-sm text-gray-700 space-y-3 animate-slide-in-down">
              {descriptions?.[idx] && (
                <p className="leading-relaxed">{descriptions[idx]}</p>
              )}
              <div className="p-3 bg-orange-50 border-l-4 border-orange-400 rounded">
                <p className="text-sm text-orange-800 font-medium">
                  ⚠️ If you skip this: Voting process may be delayed or invalid.
                </p>
              </div>
            </div>
          )}
        </button>
      ))}
    </div>
  );
};

