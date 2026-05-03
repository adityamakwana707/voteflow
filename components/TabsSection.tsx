import React from "react";
import * as Tabs from "@radix-ui/react-tabs";

export interface TabsSectionProps {
  tabs: Array<{
    label: string;
    content: React.ReactNode;
  }>;
}

export const TabsSection: React.FC<TabsSectionProps> = ({ tabs }) => {
  return (
    <Tabs.Root defaultValue={`tab-0`} className="w-full">
      <Tabs.List
        className="flex border-b border-gray-200 mb-4 gap-0"
        aria-label="Module sections"
      >
        {tabs.map((tab, idx) => (
          <Tabs.Trigger
            key={idx}
            value={`tab-${idx}`}
            className="px-4 py-3 font-semibold text-gray-700 border-b-2 border-transparent hover:border-blue-300 transition-colors data-[state=active]:border-blue-500 data-[state=active]:text-blue-600"
          >
            {tab.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {tabs.map((tab, idx) => (
        <Tabs.Content key={idx} value={`tab-${idx}`} className="space-y-4">
          {tab.content}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
};
