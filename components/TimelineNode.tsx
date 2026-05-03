"use client";

import React, { useState } from "react";
import { TimelineNode as TimelineNodeType } from "@/types/module";

export interface TimelineNodeProps {
  node: TimelineNodeType;
}

export const TimelineNode: React.FC<TimelineNodeProps> = ({ node }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const importanceColor = {
    high: "bg-red-100 border-red-500",
    medium: "bg-yellow-100 border-yellow-500",
    low: "bg-blue-100 border-blue-500",
  };

  const importanceBadge = {
    high: "🔴 High",
    medium: "🟡 Medium",
    low: "🔵 Low",
  };

  return (
    <div className="flex gap-6 pb-8">
      <div className="flex flex-col items-center">
        <div
          className={`w-4 h-4 rounded-full border-2 border-blue-500 bg-white`}
          aria-hidden="true"
        />
        <div className="w-1 h-16 bg-gray-200 mt-2" aria-hidden="true" />
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`flex-1 p-4 rounded-lg border-l-4 ${importanceColor[node.importance]} hover:shadow-md transition-shadow cursor-pointer text-left`}
        aria-expanded={isExpanded}
        aria-label={`Timeline: ${node.title}`}
      >
        <div className="flex items-start justify-between">
          <div>
            <h4 className="font-bold text-gray-900 text-lg">{node.title}</h4>
            <span className="text-xs font-semibold mt-1 inline-block">
              {importanceBadge[node.importance]}
            </span>
          </div>
          <span className="text-blue-500 text-xl">{isExpanded ? "−" : "+"}</span>
        </div>

        {isExpanded && (
          <div className="mt-4 space-y-3 text-sm text-gray-700">
            <div>
              <p className="font-semibold text-gray-900">👤 You do:</p>
              <p className="ml-4 mt-1">{node.userView}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-900">⚙️ System does:</p>
              <p className="ml-4 mt-1">{node.systemView}</p>
            </div>
          </div>
        )}
      </button>
    </div>
  );
};
