import React from "react";
import Link from "next/link";
import { Module } from "@/types/module";

export interface ModuleCardProps {
  module: Module;
  isActive?: boolean;
  className?: string;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({
  module,
  isActive = false,
  className = "",
}) => {
  return (
    <Link href={`/module/${module.id}`}>
      <div
        className={`group p-6 rounded-2xl border-2 transition-all duration-500 cursor-pointer transform hover:-translate-y-2 ${
          isActive
            ? "border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100/50 shadow-blue-100 shadow-xl"
            : "glass-effect hover:border-blue-400 hover:shadow-2xl shadow-lg"
        } ${className}`}
        role="article"
        aria-label={`Module: ${module.title}`}
      >
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-bold text-xl text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">
            {module.title}
          </h3>
          <div className="flex-shrink-0 p-2 rounded-full bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
            <span className="text-xl font-bold">→</span>
          </div>
        </div>
        <p className="text-gray-600 mb-6 leading-relaxed line-clamp-2">{module.description}</p>

        <div className="flex items-center justify-between pt-5 border-t border-gray-100/50">
          <div className="flex gap-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
            <span className="flex items-center gap-1.5"><span className="text-lg">📝</span> {module.steps.length} steps</span>
            <span className="flex items-center gap-1.5"><span className="text-lg">❓</span> {module.doubts.length} FAQs</span>
          </div>
          <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">
            ✓
          </div>
        </div>
      </div>
    </Link>
  );
};

