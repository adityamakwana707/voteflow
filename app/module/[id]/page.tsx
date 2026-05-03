"use client";

import { useParams } from "next/navigation";
import { getModuleById, getNextModule, getPreviousModule } from "@/lib/modules";
import { ProgressBar } from "@/components/ProgressBar";
import { StepList } from "@/components/StepList";
import { SystemTrace } from "@/components/SystemTrace";
import { DoubtBox } from "@/components/DoubtBox";
import { TabsSection } from "@/components/TabsSection";
import { modules } from "@/lib/modules";
import Link from "next/link";
import { useMemo } from "react";

export default function ModulePage() {
  const params = useParams();
  const moduleId = params?.id as string;

  const moduleData = useMemo(() => getModuleById(moduleId), [moduleId]);
  const nextModule = useMemo(() => getNextModule(moduleId), [moduleId]);
  const prevModule = useMemo(() => getPreviousModule(moduleId), [moduleId]);
  const currentIndex = useMemo(
    () => modules.findIndex((m) => m.id === moduleId),
    [moduleId]
  );

  if (!moduleData) {
    return (
      <div className="text-center py-12 space-y-6 animate-fade-in">
        <h1 className="text-3xl font-bold text-gray-900">Module not found</h1>
        <Link href="/learn">
          <button className="btn-primary">
            Back to Learning
          </button>
        </Link>
      </div>
    );
  }

  const tabs = [
    {
      label: "Steps",
      content: (
        <div className="space-y-4">
          <StepList steps={moduleData.steps} />
        </div>
      ),
    },
    {
      label: "Behind the Scenes",
      content: (
        <div className="space-y-4">
          <p className="text-sm text-gray-600 mb-4 italic">
            This is what happens internally when you complete this module:
          </p>
          <SystemTrace steps={moduleData.systemFlow} />
        </div>
      ),
    },
    {
      label: "Why It's Safe",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3">
            {moduleData.safety.map((point, idx) => (
              <div
                key={idx}
                className="p-4 bg-green-50/50 backdrop-blur-sm border-l-4 border-green-500 rounded-r-lg shadow-sm"
              >
                <p className="font-semibold text-green-900 flex items-center gap-2">
                  <span className="text-green-600 text-xl">✓</span> {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-12 animate-fade-in max-w-5xl mx-auto">
      {/* Module Header */}
      <section className="space-y-4 text-center">
        <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-bold tracking-wide uppercase">
          Module {currentIndex + 1} of {modules.length}
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          {moduleData.title}
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          {moduleData.description}
        </p>

        {/* Progress Bar Container */}
        <div className="pt-8 max-w-3xl mx-auto">
          <ProgressBar
            current={currentIndex}
            total={modules.length}
            labels={modules.map((m) => m.title)}
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="glass-effect p-6 md:p-10 shadow-xl ring-1 ring-black/5 animate-slide-in-up">
        <TabsSection tabs={tabs} />
      </section>

      {/* Concepts */}
      {moduleData.concepts && moduleData.concepts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-900">Key Concepts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {moduleData.concepts.map((concept, idx) => (
              <div
                key={idx}
                className="p-6 bg-white border border-blue-100 rounded-2xl card-hover shadow-sm hover:shadow-md"
              >
                <h4 className="text-xl font-bold text-blue-900 mb-2">{concept.term}</h4>
                <p className="text-gray-700 leading-relaxed">
                  {concept.definition}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Doubts Section */}
      <section className="glass-effect p-8 shadow-lg border-blue-100/50">
        <DoubtBox doubts={moduleData.doubts} />
      </section>

      {/* Navigation */}
      <section className="flex flex-col sm:flex-row gap-4 justify-between items-center py-12 border-t border-gray-200">
        {prevModule ? (
          <Link href={`/module/${prevModule.id}`} className="w-full sm:w-auto">
            <button className="w-full btn-secondary flex items-center justify-center gap-2">
              <span>←</span> {prevModule.title}
            </button>
          </Link>
        ) : (
          <div className="hidden sm:block w-40" />
        )}

        <Link href="/learn" className="w-full sm:w-auto order-last sm:order-none">
          <button className="w-full px-6 py-3 text-gray-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
            Back to Modules
          </button>
        </Link>

        {nextModule ? (
          <Link href={`/module/${nextModule.id}`} className="w-full sm:w-auto">
            <button className="w-full btn-primary flex items-center justify-center gap-2">
              {nextModule.title} <span>→</span>
            </button>
          </Link>
        ) : (
          <div className="hidden sm:block w-40" />
        )}
      </section>

      {/* Completion Message */}
      {!nextModule && (
        <section className="bg-gradient-to-br from-green-500/10 via-blue-500/10 to-purple-500/10 rounded-3xl p-10 md:p-16 border border-blue-100 text-center space-y-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-green-500/10 rounded-full blur-3xl group-hover:bg-green-500/20 transition-colors" />
          <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">🎉 Great Work!</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto py-4">
              You&apos;ve completed all modules. You now have a comprehensive understanding
              of the election process.
            </p>
            <Link href="/timeline">
              <button className="btn-primary px-10 py-4 text-lg">
                View Full Timeline →
              </button>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
