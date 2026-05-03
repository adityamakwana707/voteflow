export interface Doubt {
  question: string;
  answer: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  steps: string[];
  systemFlow: string[];
  safety: string[];
  doubts: Doubt[];
  concepts?: { term: string; definition: string }[];
}

export interface TimelineNode {
  id: string;
  title: string;
  userView: string;
  systemView: string;
  importance: "high" | "medium" | "low";
  order: number;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  modules: string[];
}

export interface GeminiResponse {
  answer: string;
  relatedModuleId?: string;
}
