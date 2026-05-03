import { TimelineNode } from "@/types/module";

export const timeline: TimelineNode[] = [
  {
    id: "announcement",
    title: "Election Announcement",
    userView: "Government announces upcoming election date",
    systemView:
      "Election Commission publishes official notification with dates, rules, and candidate guidelines",
    importance: "high",
    order: 1,
  },
  {
    id: "registration",
    title: "Voter Registration Opens",
    userView: "You register to vote if not already enrolled",
    systemView:
      "Election Commission opens voter registration portals and processes applications",
    importance: "high",
    order: 2,
  },
  {
    id: "nomination",
    title: "Nomination Period",
    userView: "Candidates file their nomination papers",
    systemView:
      "Election officials verify candidate eligibility and documents. Scrutiny happens.",
    importance: "high",
    order: 3,
  },
  {
    id: "campaign",
    title: "Campaign Period",
    userView:
      "Candidates campaign and political parties conduct activities within regulations",
    systemView:
      "Election Commission monitors code of conduct compliance and issues guidelines",
    importance: "medium",
    order: 4,
  },
  {
    id: "silence",
    title: "Campaign Silence (48 hours)",
    userView: "No campaign activities allowed before voting",
    systemView:
      "Election Commission enforces silence period to ensure fair environment",
    importance: "medium",
    order: 5,
  },
  {
    id: "votingday",
    title: "Voting Day",
    userView: "You go to polling station and cast your vote",
    systemView:
      "Officers verify voters, manage machines, observers monitor all activities, results secured",
    importance: "high",
    order: 6,
  },
  {
    id: "counting",
    title: "Vote Counting",
    userView: "Votes are counted and results are announced",
    systemView:
      "VVPAT counted first, then EVM records verified. Observers from all parties present.",
    importance: "high",
    order: 7,
  },
  {
    id: "results",
    title: "Results Declaration",
    userView: "Official results are published. Winner is announced.",
    systemView:
      "Election Commission certifies results. Records archived for audit. Disputes can be challenged.",
    importance: "high",
    order: 8,
  },
];

export function getTimelineNode(id: string): TimelineNode | undefined {
  return timeline.find((node) => node.id === id);
}

export function getTimelineByOrder(): TimelineNode[] {
  return [...timeline].sort((a, b) => a.order - b.order);
}
