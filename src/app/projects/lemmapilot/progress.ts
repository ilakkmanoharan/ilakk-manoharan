import { repo } from "./problems";

export const stages: Record<string, string> = {
  claimed: "Desk claim recorded",
  "live-confirmed": "Claim observed on Left to Solve Live",
  "statement-reviewed": "Statement and literature reviewed",
  "lemmas-passed": "Supporting lemmas passed Lean and axiom checks",
  "lemmas-failed": "Supporting lemma check failed",
  "final-passed": "Exact proof passed the upstream checker",
  "final-failed": "Exact proof failed the upstream checker",
  submitted: "Submitted upstream",
  "upstream-accepted": "Upstream proof accepted and merged",
  "outreach-ready": "Paper, video, and X draft ready",
  "desk-stopped": "Desk ended the lease",
  released: "Problem returned to the desk",
};

export type Progress = {
  title: string;
  statement: string;
  history: { stage: string; at: string }[];
  research_url?: string;
  proof_url?: string;
  accepted_proof_url?: string;
  live_url?: string;
};

export async function getProgress(): Promise<Record<string, Progress>> {
  try {
    const response = await fetch(
      "https://raw.githubusercontent.com/ilakkmanoharan/LemmaPilot-evidence/main/activity/progress.json",
      { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) },
    );
    if (response.ok) return await response.json();
  } catch (error) {
    console.error("LemmaPilot progress is unavailable", error);
  }
  return {};
}

export function trackedProblem(slug: string, progress: Progress) {
  const latest = progress.history.at(-1);
  return {
    slug,
    title: progress.title,
    phase: "in-progress",
    status: latest ? stages[latest.stage] ?? latest.stage : "Tracking started",
    team: "LemmaPilot · Left to Solve",
    statement: progress.statement,
    approach: "Review the source, develop proof steps and check the exact Lean target.",
    activity: "See the dated workflow milestones below.",
    result: latest ? stages[latest.stage] ?? latest.stage : "Tracking started",
    source: "https://lefttosolve.com/p/" + encodeURIComponent(slug),
    evidence: progress.research_url ?? repo + "/tree/main/activity",
  };
}
