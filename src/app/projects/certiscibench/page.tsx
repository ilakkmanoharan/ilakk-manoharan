import type { Metadata } from "next";
import { BenchmarkProjectOverview, type BenchmarkOverview } from "@/components/benchmark-project-overview";

export const metadata: Metadata = {
  title: "CertiSciBench | Verified scientific reasoning",
  description: "An independent benchmark for scientific reasoning, mathematical verification, numerical simulation, modeling and reproducible research workflows.",
};

const benchmark: BenchmarkOverview = {
  title: "CertiSciBench",
  summary: "An AI evaluation framework for scientific reasoning, computation and reproducibility. It measures whether an agent can produce an independently checkable scientific artifact rather than a convincing but unverified answer.",
  researchQuestion: "Can AI produce scientific results that survive independent mathematical and computational verification?",
  purpose: "Scientific agents need to construct models, implement numerical methods, process data, identify false assumptions and report uncertainty honestly. CertiSciBench is designed to measure those capabilities using trusted verifiers instead of subjective answer plausibility.",
  stats: [
    { value: "10", label: "Runnable pilot tasks" },
    { value: "10/10", label: "Reference solutions accepted" },
    { value: "10/10", label: "Targeted negative controls rejected" },
    { value: "5", label: "Scientific task families" },
  ],
  validationNote: "Pilot reference controls checked in Lean and Python; the Harbor Docker oracle workflow also passed. These are verifier and reference-solver checks, not measured AI-model scores. The broader 120-task catalog is a design target, not 120 runnable evaluations.",
  capabilities: [
    { title: "Mathematical and formal reasoning", description: "Check exact statements, constructive certificates and logical counterexamples with formal or deterministic verification." },
    { title: "Numerical simulation", description: "Assess scientific solvers using reference solutions, accuracy criteria, boundary conditions and numerical invariants." },
    { title: "Scientific modeling and inference", description: "Evaluate whether inferred parameters and predictions are consistent with data, units and independently computed objectives." },
    { title: "Scientific data pipelines", description: "Test reproducible transformations, data quality and leakage prevention; later work will grade full source repair against independent inputs." },
    { title: "Hypothesis testing and falsification", description: "Distinguish valid conclusions, contradicted claims and insufficient evidence using explicit conditions and checkable counterexamples." },
  ],
  workflow: [
    { title: "Present a scientific task", description: "The agent receives a defined task, inputs and a clear output contract in a controlled environment." },
    { title: "Produce a result artifact", description: "The agent returns a structured scientific answer. The pilot consumes data artifacts rather than untrusted executable source." },
    { title: "Check independently", description: "A separate trusted verifier uses Lean, analytical solutions, numerical reference methods or deterministic scientific checks appropriate to the task." },
    { title: "Audit and score", description: "Negative controls probe known failure modes; outputs receive a correctness verdict under documented tolerances. Infrastructure failures are reported separately." },
  ],
  metrics: [
    { title: "Reference correctness", description: "Check that known-correct solutions pass and deliberately invalid results fail before using tasks to evaluate agents." },
    { title: "Formal and numerical validity", description: "Check exact claims, unit and invariant consistency, and justified numerical error thresholds." },
    { title: "Generalization and reproducibility (planned)", description: "Run independent held-out instances, replicate results under pinned dependencies, and record reproducibility across repeated trials." },
    { title: "Efficiency and calibration (planned)", description: "Track wall time, resource budgets and whether agents accurately distinguish verified and uncertain conclusions." },
  ],
  current: [
    "Ten runnable tasks spanning five scientific capability families, with reference and mutation checks.",
    "Lean 4 verification and deterministic Python numerical verifiers using NumPy and SciPy.",
    "Harbor task packages with separate artifact verifiers; local reference and GitHub Actions Docker oracle runs passed.",
    "A broader 120-task design catalog, with expanded evaluation work still pending.",
  ],
  roadmap: [
    "Expand fixed-fixture pilots into richer scientific coding and simulation workflows.",
    "Add independently audited biology, materials science and computational physics task families.",
    "Calibrate tolerances, check leakage and isolate unseen evaluation instances.",
    "Run blinded comparisons across AI models and publish an approved reproducibility protocol.",
  ],
  stack: ["Python 3.12", "Lean 4.19", "NumPy", "SciPy", "Harbor", "Docker", "GitHub Actions"],
  related: [
    { title: "LemmaPilotBench", href: "/projects/lemmapilotbench", description: "A complementary benchmark focused on compositional mathematical discovery and reusable verified knowledge." },
    { title: "LemmaPilot", href: "/projects/lemmapilot", description: "The mathematical research environment motivating certificate-first reasoning." },
  ],
};

export default function CertiSciBenchPage() {
  return <BenchmarkProjectOverview benchmark={benchmark} />;
}
