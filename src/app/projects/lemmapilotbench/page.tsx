import type { Metadata } from "next";
import { BenchmarkProjectOverview, type BenchmarkOverview } from "@/components/benchmark-project-overview";

export const metadata: Metadata = {
  title: "LemmaPilotBench | Compositional mathematical discovery",
  description: "An independent Lean-verified benchmark for lemma composition, conjecture discovery, mathematical reductions, and transfer of verified knowledge.",
};

const benchmark: BenchmarkOverview = {
  title: "LemmaPilotBench",
  summary: "An independent benchmark inspired by mathematical research as a puzzle: select existing lemmas, discover new building blocks, connect them into certified reasoning, and investigate whether reusable discoveries improve future problem solving.",
  researchQuestion: "Can an AI agent solve new mathematical problems more effectively by constructing and reusing verified knowledge?",
  purpose: "The benchmark is distinct from the LemmaPilot research product. It aims to evaluate compositional mathematical reasoning in any agent, using Lean-checkable contracts and, in later episodes, comparing a frozen learned lemma library with matched no-memory and retrieval-only controls.",
  stats: [
    { value: "120", label: "Lean-checked reference contracts" },
    { value: "127", label: "Audited proof obligations" },
    { value: "10", label: "Runnable pilot tasks" },
    { value: "10/10", label: "Targeted negative controls rejected" },
  ],
  validationNote: "All 120 foundational reference contracts and 127 proof obligations passed the local Lean audit with standard approved axioms. Ten reference certificates passed their runnable graders. The remaining contracts need full task-specific agent runners; there are no frontier-model comparison scores.",
  capabilities: [
    { title: "Lemma selection", description: "Identify useful mathematical premises in a library that may contain distractors." },
    { title: "Lemma composition", description: "Connect compatible reasoning steps into a certified proof of a fixed target statement." },
    { title: "Missing lemma discovery", description: "Formulate an intermediate fact that bridges a proof gap, prove it and demonstrate its actual use." },
    { title: "Conjecture generation", description: "Infer candidate laws from mathematical observations, then distinguish a checked result from an unsupported conjecture." },
    { title: "Hypothesis discovery", description: "Identify sufficient or necessary assumptions, including minimal conditions when formally specified." },
    { title: "Mathematical reduction", description: "Reduce a claim to a simpler sufficient condition or establish a verified equivalence in both directions." },
    { title: "Proof formalization", description: "Translate mathematical reasoning into precise formal statements and prove the intended theorem without weakening it." },
    { title: "Counterexample discovery", description: "Construct a checkable witness refuting a proposed statement while satisfying all side conditions." },
    { title: "Proof-state compression", description: "Certify equivalent proof states or sound subsumption before removing redundant search states." },
    { title: "Knowledge transfer", description: "Measure whether a newly verified lemma library helps solve unseen problems; blinded multi-stage studies are planned." },
  ],
  workflow: [
    { title: "Supply a mathematical challenge", description: "Give the agent a fixed goal, problem context and permitted building blocks, with explicit evaluation rules." },
    { title: "Assemble a certificate", description: "The pilot accepts structured choices, proof pieces or mathematical witnesses, and the trusted verifier reconstructs the relevant Lean obligations." },
    { title: "Check formal correctness", description: "Compile the frozen target and auxiliary obligations in Lean, audit transitive axiom dependence and reject incomplete or altered claims. The current pilot does not execute arbitrary agent-authored Lean." },
    { title: "Evaluate reuse across problems (planned)", description: "Build and freeze the verified library, reveal unseen goals, audit actual proof dependencies and compare matched-budget runs with and without learned knowledge." },
  ],
  metrics: [
    { title: "Formal proof acceptance", description: "Check the exact statement in Lean with permitted axioms; do not reward weakened claims, unapproved assumptions or incomplete proofs." },
    { title: "Sound intermediate results", description: "Measure valid bridges, reductions, counterexamples and equivalence certificates; assess actual proof dependencies in richer tasks." },
    { title: "Held-out transfer uplift (planned)", description: "Compare success rates on unseen problems under matched budgets, counting the cost of library construction." },
    { title: "Search efficiency (planned)", description: "Record valid proof search expansions, wall time, compute, memory and state elimination, without trading soundness for speed." },
  ],
  current: [
    "A 120-contract foundational bank across ten capability tracks; 127 Lean proof obligations audited.",
    "Ten runnable closed-certificate pilots, with passing oracle checks and rejected negative controls.",
    "Harbor-format task packages, automated local regression tests and successful reference validation CI.",
    "Preliminary reference correctness only; the private candidate bank is not a validated frontier-difficulty or contamination-free evaluation set.",
  ],
  roadmap: [
    "Implement expressive, safely isolated agent-authored Lean proof and lemma submission.",
    "Develop multi-stage proof graphs, dependency checks and independent expert-reviewed task families.",
    "Test frozen-library transfer on unseen theorem families with no-memory and retrieval-only controls.",
    "Measure proof-state compression, mathematical generalization and comparative model performance.",
  ],
  stack: ["Lean 4.19", "Python 3.12", "Structured proof certificates", "Harbor", "Docker", "GitHub Actions"],
  related: [
    { title: "LemmaPilot", href: "/projects/lemmapilot", description: "Mathematical research, proof exploration and verified building blocks." },
    { title: "CertiSciBench", href: "/projects/certiscibench", description: "A complementary benchmark for broader scientific computation, modeling and reproducibility." },
  ],
};

export default function LemmaPilotBenchPage() {
  return <BenchmarkProjectOverview benchmark={benchmark} />;
}
