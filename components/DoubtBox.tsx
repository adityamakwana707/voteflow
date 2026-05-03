"use client";

import React, { useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { Doubt } from "@/types/module";

export interface DoubtBoxProps {
  doubts: Doubt[];
  title?: string;
}

export const DoubtBox: React.FC<DoubtBoxProps> = ({
  doubts,
  title = "Common Doubts",
}) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-gray-900">{title}</h3>

      <Accordion.Root type="single" collapsible className="space-y-2">
        {doubts.map((doubt, idx) => (
          <Accordion.Item
            key={idx}
            value={`doubt-${idx}`}
            className="border border-gray-200 rounded-lg"
          >
            <Accordion.Trigger className="w-full px-4 py-3 text-left font-semibold text-gray-900 hover:bg-gray-50 transition-colors flex items-center justify-between">
              <span>❓ {doubt.question}</span>
              <span className="text-blue-500">+</span>
            </Accordion.Trigger>

            <Accordion.Content className="px-4 py-3 bg-gray-50 border-t border-gray-200 text-gray-700">
              <p>{doubt.answer}</p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
};
