export type EvidenceLink = { label: string; url: string };

export type Milestone = {
  id: string;
  title: string;
  status: "complete" | "open";
  scope: string;
  detail: string;
  links: EvidenceLink[];
};

export type ResearchProblem = {
  id: string;
  title: string;
  scope: string;
  exactStatus: string;
  researchStatus: string;
  statement: string;
  summary: string;
  milestones: Milestone[];
  links: EvidenceLink[];
};

export type ResearchNode = {
  id: string;
  title: string;
  kind: string;
  detail: string;
  links: EvidenceLink[];
};

export type ResearchMap = {
  nodes: ResearchNode[];
  edges: { from: string; to: string; kind: string; label: string }[];
  fullGraph: EvidenceLink;
};

export type ResearchProgress = {
  asOf: string;
  author: { name: string; affiliation: string; orcid: string };
  methodology: string;
  problems: ResearchProblem[];
  collatzMap: ResearchMap;
};
