import { Module } from "@/types/module";

export const modules: Module[] = [
  {
    id: "intro",
    title: "Introduction to Elections",
    description: "Understand what an election is and why transparency matters.",
    steps: [
      "Elections are processes where citizens choose representatives",
      "Voting is a fundamental democratic right",
      "Every vote counts equally",
      "Transparency ensures fair outcomes",
    ],
    systemFlow: [
      "Government announces election",
      "Election Commission sets rules",
      "Registration period opens",
      "Nomination process begins",
      "Campaign period starts",
      "Voting day is scheduled",
      "Counting happens under observation",
    ],
    safety: [
      "Every vote is secret (no one knows who you voted for)",
      "Multiple observers watch the process",
      "Electronic records are maintained",
      "Cross-verification happens at every stage",
    ],
    doubts: [
      {
        question: "Is my vote really secret?",
        answer:
          "Yes. The EVM (Electronic Voting Machine) records your choice without identifying you. No person can link your face to your vote.",
      },
      {
        question: "What if I make a mistake while voting?",
        answer:
          "You can ask the polling officer for a NOTA (None of the Above) option or request a new ballot if you spoil your vote.",
      },
      {
        question: "Can elections be hacked?",
        answer:
          "No. EVMs are not connected to the internet. Results are verified using VVPAT (paper trail) independently.",
      },
    ],
    concepts: [
      { term: "EVM", definition: "Electronic Voting Machine that records your vote securely" },
      {
        term: "VVPAT",
        definition: "Voter Verified Paper Audit Trail for cross-verification",
      },
      {
        term: "NOTA",
        definition: "None of the Above option if you don't want to vote for anyone",
      },
    ],
  },
  {
    id: "eligibility",
    title: "Voter Eligibility",
    description: "Find out if you can vote in elections.",
    steps: [
      "You must be 18 years or older",
      "You must be a citizen of the country",
      "You must not be disqualified by law",
      "Residency requirements must be met",
    ],
    systemFlow: [
      "Voter submits eligibility proof",
      "Election officials verify documents",
      "Name is added to voter rolls",
      "Voter gets registration confirmation",
      "Voter ID is issued",
    ],
    safety: [
      "Duplicate registrations are detected",
      "Verification prevents ineligible voters",
      "Records are maintained for audit",
    ],
    doubts: [
      {
        question: "Can I vote if I just turned 18?",
        answer: "Yes, as long as you turn 18 before election day and are registered.",
      },
      {
        question: "What if I moved to a new city?",
        answer:
          "Re-register at your new location. Your old registration will be removed to prevent duplicate voting.",
      },
      {
        question: "Can I vote from abroad?",
        answer:
          "Some countries allow overseas voting. Check local rules or contact your election commission.",
      },
    ],
  },
  {
    id: "registration",
    title: "Voter Registration",
    description: "How to register to vote and what documents you need.",
    steps: [
      "Collect required documents (ID, proof of residence)",
      "Visit election office or apply online",
      "Submit registration form with documents",
      "Wait for verification (usually 2-4 weeks)",
      "Receive voter ID confirmation",
    ],
    systemFlow: [
      "Application submitted to Election Commission",
      "Data entry in voter database",
      "Background verification against records",
      "Duplicate check across districts",
      "Approval and voter roll update",
    ],
    safety: [
      "Multi-level verification prevents fraud",
      "Cross-database checks ensure accuracy",
      "Voter receipt confirms registration",
      "Addresses are geocoded for precision",
    ],
    doubts: [
      {
        question: "How long does registration take?",
        answer: "Usually 2-4 weeks from submission to approval.",
      },
      {
        question: "What if my name has a typo?",
        answer: "Contact the election office with proof. Corrections are usually processed within days.",
      },
      {
        question: "Can I check my registration status?",
        answer:
          "Yes. Most election commissions have online portals where you can search by name or ID.",
      },
    ],
  },
  {
    id: "voting",
    title: "The Voting Process",
    description: "Step-by-step guide to casting your vote on election day.",
    steps: [
      "Go to your assigned polling station with valid ID",
      "Wait in queue and let officials check your name",
      "Officials verify you in voter roll and mark your thumb",
      "You receive ballot (or use EVM)",
      "You vote in the voting booth (secret)",
      "You verify your choice (if using paper)",
      "Your vote is recorded",
    ],
    systemFlow: [
      "Voter enters polling station",
      "Name verification against voter roll",
      "Ink mark applied (to prevent duplicate voting)",
      "Voter enters booth",
      "Vote recorded on EVM or ballot",
      "VVPAT generates paper receipt",
      "Data transmitted to counting center",
    ],
    safety: [
      "Voters marked with ink to prevent voting twice",
      "Booths are curtained for privacy",
      "Poll observers from all parties are present",
      "VVPAT creates physical verification",
      "Electronic records are encrypted",
    ],
    doubts: [
      {
        question: "What happens if my name is not on the voter roll?",
        answer:
          "Inform the polling officer. You may be allowed to vote conditionally, and it will be verified later.",
      },
      {
        question: "Can someone force me to vote for someone?",
        answer:
          "No. Your booth is private and curtained. You choose freely. If threatened, tell the polling officer immediately.",
      },
      {
        question: "What if I accidentally vote for the wrong candidate?",
        answer:
          "If using EVM, you can correct your choice before submission. If paper, ask for a new ballot from the officer.",
      },
    ],
    concepts: [
      { term: "Polling Station", definition: "Official place where voting happens" },
      {
        term: "Voter Roll",
        definition: "Official list of eligible voters for an area",
      },
    ],
  },
  {
    id: "counting",
    title: "Vote Counting & Results",
    description: "How votes are counted securely and results are announced.",
    steps: [
      "After voting ends, polling stations are sealed",
      "Votes are counted at counting centers under observation",
      "VVPAT records are physically counted first",
      "EVM records are matched with VVPAT",
      "Results are declared and published",
      "Official notification confirms winner",
    ],
    systemFlow: [
      "Sealed EVMs transported to counting center",
      "Observers from all parties present",
      "VVPAT bags opened and counted manually",
      "Results recorded on official forms",
      "EVM results printed and compared",
      "Discrepancies investigated",
      "Final tally transmitted to election commission",
      "Official results published",
    ],
    safety: [
      "Counting happens in public view",
      "Multiple observers verify independently",
      "VVPAT provides paper backup",
      "Results are published immediately",
      "Records are archived for audit",
    ],
    doubts: [
      {
        question: "Can voting machines be tampered with?",
        answer:
          "EVMs are checked before voting and sealed afterward. VVPAT provides a paper trail for verification.",
      },
      {
        question: "Why count VVPAT before EVM?",
        answer:
          "VVPAT is the physical evidence. Counting it first ensures the EVM records match the paper trail.",
      },
      {
        question: "How long do results take?",
        answer:
          "Usually same day or next day. All votes must be physically verified before declaring results.",
      },
    ],
  },
  {
    id: "transparency",
    title: "System Transparency",
    description: "How the election system ensures openness and prevents fraud.",
    steps: [
      "Election rules are published publicly",
      "Candidates and observers can verify each step",
      "Records are maintained at every stage",
      "Results can be independently verified",
      "Disputes can be challenged in court",
    ],
    systemFlow: [
      "Election code published",
      "Observers registered",
      "Machines tested publicly",
      "Voting day supervised",
      "Counting verified",
      "Results published",
      "Records archived",
    ],
    safety: [
      "Complete transparency in process",
      "Independent observers from all parties",
      "Technology audited by experts",
      "Paper trail provides verification",
      "Legal remedies for disputes",
    ],
    doubts: [
      {
        question: "Who checks if elections are fair?",
        answer:
          "Multiple observers: official election commission, candidates, civil society, and media.",
      },
      {
        question: "Can I see the machines before voting?",
        answer: "Yes. Machines are publicly tested and displayed before voting begins.",
      },
      {
        question: "What if I suspect fraud?",
        answer:
          "Report to polling officer immediately or election commission. Disputes can go to court for verification.",
      },
    ],
  },
];

export function getModuleById(id: string): Module | undefined {
  return modules.find((m) => m.id === id);
}

export function getModuleIndex(id: string): number {
  return modules.findIndex((m) => m.id === id);
}

export function getNextModule(id: string): Module | undefined {
  const index = getModuleIndex(id);
  return index !== -1 && index < modules.length - 1
    ? modules[index + 1]
    : undefined;
}

export function getPreviousModule(id: string): Module | undefined {
  const index = getModuleIndex(id);
  return index > 0 ? modules[index - 1] : undefined;
}
