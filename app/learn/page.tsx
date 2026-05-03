"use client";

import { useState } from "react";
import { ProgressBar } from "@/components/ProgressBar";
import { ModuleCard } from "@/components/ModuleCard";
import { modules } from "@/lib/modules";
import Link from "next/link";

type LearningPath = "first-time" | "full-process" | null;

export default function LearnPage() {
  const [selectedPath, setSelectedPath] = useState<LearningPath>(null);

  const firstTimeModules = modules.slice(0, 4);
  const fullProcessModules = modules;
  const currentModules =
    selectedPath === "first-time" ? firstTimeModules : fullProcessModules;

  return (
    <div className="space-y-12">
      {/* Header */}
      <section className="text-center space-y-4 animate-slide-in-down">
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
          Your Learning Journey
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Choose your personalized learning path and explore at your own pace
        </p>
      </section>

      {/* Scenario Selector */}
      <section className="space-y-8 max-w-6xl mx-auto">
        <div className="flex justify-center">
          <div className="inline-block px-6 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-black uppercase tracking-widest shadow-sm">
            Step 1: Select Your Path
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <button
            onClick={() => setSelectedPath("first-time")}
            className={`group p-10 rounded-3xl border-2 transition-all duration-500 text-left relative overflow-hidden ${
              selectedPath === "first-time"
                ? "border-blue-500 bg-gradient-to-br from-blue-50 to-white shadow-2xl scale-[1.02] z-10"
                : "glass-effect border-white/40 hover:border-blue-300 hover:shadow-xl hover:scale-[1.01]"
            }`}
            aria-pressed={selectedPath === "first-time"}
          >
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors" />
            <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">👤</div>
            <h3 className="text-3xl font-black text-gray-900 group-hover:text-blue-600 transition-colors mb-3">
              First-Time Voter
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Quick introduction to essential voting concepts and steps.
              Perfect for beginners who want the essentials to feel confident at the booth.
            </p>
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-100/50 rounded-full w-fit">
              <span className="text-sm font-black text-blue-700 uppercase tracking-tight">
                ⏱️ {firstTimeModules.length} modules • ~15 minutes
              </span>
            </div>
          </button>

          <button
            onClick={() => setSelectedPath("full-process")}
            className={`group p-10 rounded-3xl border-2 transition-all duration-500 text-left relative overflow-hidden ${
              selectedPath === "full-process"
                ? "border-green-500 bg-gradient-to-br from-green-50 to-white shadow-2xl scale-[1.02] z-10"
                : "glass-effect border-white/40 hover:border-green-300 hover:shadow-xl hover:scale-[1.01]"
            }`}
            aria-pressed={selectedPath === "full-process"}
          >
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-green-500/5 rounded-full blur-2xl group-hover:bg-green-500/10 transition-colors" />
            <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300">🔍</div>
            <h3 className="text-3xl font-black text-gray-900 group-hover:text-green-600 transition-colors mb-3">
              Full Process Deep Dive
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Complete understanding of the entire election system with
              transparency, safety, and technical details included for maximum clarity.
            </p>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-100/50 rounded-full w-fit">
              <span className="text-sm font-black text-green-700 uppercase tracking-tight">
                ⏱️ {fullProcessModules.length} modules • ~30 minutes
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Progress Bar */}
      {selectedPath && (
        <section className="space-y-6 animate-slide-in-up">
          <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
            Step 2: Track Your Progress
          </div>
          <ProgressBar
            current={0}
            total={currentModules.length}
            labels={currentModules.map((m) => m.title)}
          />
        </section>
      )}

      {/* Module Grid */}
      {selectedPath && (
        <section className="space-y-6 animate-slide-in-up">
          <div className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
            Step 3: Start Learning
          </div>
          <h2 className="text-3xl font-bold text-gray-900">
            {selectedPath === "first-time" ? "Essential Modules" : "All Modules"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {currentModules.map((module, idx) => (
              <div
                key={module.id}
                className="animate-slide-in-up"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <ModuleCard key={module.id} module={module} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Call to Action */}
      {selectedPath && (
        <section className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-12 text-center text-white space-y-8 shadow-2xl animate-slide-in-up relative overflow-hidden">
          <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px]" />
          <div className="relative z-10">
            <h2 className="text-4xl font-black tracking-tight">Ready to Start?</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto py-4">
              Click on any module above to begin. You can navigate between modules
              anytime.
            </p>
            <Link href={`/module/${currentModules[0].id}`}>
              <button className="px-12 py-5 bg-white text-blue-600 font-black rounded-xl hover:shadow-[0_20px_50px_rgba(255,255,255,0.4)] transform hover:-translate-y-1 transition-all duration-300 text-lg uppercase tracking-widest">
                🚀 Start with {currentModules[0].title}
              </button>
            </Link>
          </div>
        </section>
      )}

      {!selectedPath && (
        <section className="text-center py-16">
          <div className="text-6xl mb-4">👆</div>
          <p className="text-gray-600 text-xl">Select a learning path above to get started</p>
        </section>
      )}
    </div>
  );
}

