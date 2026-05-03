"use client";

import { TimelineNode } from "@/components/TimelineNode";
import { getTimelineByOrder } from "@/lib/timeline";
import Link from "next/link";

export default function TimelinePage() {
  const timelineNodes = getTimelineByOrder();

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold text-gray-900">
          Election Timeline
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          View the complete election lifecycle from announcement to results.
          Click each stage to learn what happens both from your perspective and
          behind the scenes.
        </p>
      </section>

      {/* Timeline */}
      <section className="relative">
        <div className="space-y-6">
          {timelineNodes.map((node, idx) => (
            <TimelineNode key={node.id} node={node} />
          ))}
        </div>
      </section>

      {/* Summary */}
      <section className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-8 border border-blue-200 space-y-4 mt-12">
        <h2 className="text-2xl font-bold text-gray-900">
          The Complete Cycle
        </h2>
        <p className="text-gray-700">
          Elections follow a well-defined cycle to ensure transparency,
          fairness, and participation. Every stage involves verification,
          observation, and documentation to maintain trust in the democratic
          process.
        </p>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>
            <strong>🟢 High Importance:</strong> Critical stages that directly
            affect your voting rights
          </li>
          <li>
            <strong>🟡 Medium Importance:</strong> Important stages that shape
            the overall process
          </li>
          <li>
            <strong>🔵 Low Importance:</strong> Supporting stages that ensure
            smooth operations
          </li>
        </ul>
      </section>

      {/* Related Modules CTA */}
      <section className="bg-white rounded-lg p-8 border border-gray-200 text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">
          Want to Dive Deeper?
        </h2>
        <p className="text-gray-600">
          Learn detailed information about specific stages through our interactive
          modules.
        </p>
        <Link href="/learn">
          <button className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
            Explore Modules →
          </button>
        </Link>
      </section>
    </div>
  );
}
