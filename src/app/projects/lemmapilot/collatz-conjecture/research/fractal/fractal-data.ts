import record from "../fractal-conjectures-index.json";
import type { Reference } from "../research-ui";

export type MathlibReference = {
  number: number;
  url: string;
  status: string;
  scope: string;
};

export type AtlasProof = {
  declaration: string;
  scope: string;
  axioms: readonly string[];
  source: string;
  report?: string;
  version?: string;
  commit?: string;
  status: string;
  pr?: string;
  lean?: string;
};

export type AtlasReduction = {
  id: string;
  title: string;
  scope: string;
  status: string;
  proofIds: readonly string[];
  papers: readonly Reference[];
  mathlib: readonly MathlibReference[];
};

export type Conjecture = {
  id: string;
  number: number;
  title: string;
  formula: { modulus: number; exact: string; source: string; coefficientData?: string };
  targetCycle: { length: number; containsOne: boolean; display: string };
  leftToSolve: { url: string; number: number; state: string; source: string };
  definition: { declaration: string; url: string; lean?: string };
  hypotheses: readonly { id: string; title: string; statement: string; state: string; source: string }[];
  reductions: readonly AtlasReduction[];
  sharedReductionIds: readonly string[];
  proofIds: readonly string[];
  papers: readonly Reference[];
  mathlib: readonly MathlibReference[];
  computationalEvidence: {
    source: string;
    minSeed: number;
    maxSeed: number;
    maxEntryTime: number;
    firstMaximizingSeed: number;
    competingPeriodCutoff: number;
    status: string;
    periodAuditSource?: string;
  };
};

const data = record as unknown as {
  entries: readonly Conjecture[];
  leanEvidence: Record<string, AtlasProof>;
  sharedReductions: Record<string, AtlasReduction>;
  coverage: { conjectures: number; open: number; withMapSpecificReduction: number };
};

export const atlas = data.entries;
export const atlasCoverage = data.coverage;
export const atlasProofs = data.leanEvidence;
export const atlasReductions = data.sharedReductions;
