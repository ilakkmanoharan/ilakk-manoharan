import type { Metadata } from "next";
import { BenchmarkProjectOverview, type BenchmarkOverview } from "@/components/benchmark-project-overview";

export const metadata: Metadata = {
  title: "CryptographyBench | Verified cryptographic reasoning",
  description: "A standalone cryptographic mathematics benchmark with exact-answer grading, formal arithmetic certificates and a roadmap for blinded AI evaluation.",
};

const benchmark: BenchmarkOverview = {
  title: "CryptographyBench",
  summary: "Can an AI reason correctly about the mathematics underlying cryptography? CryptographyBench is a standalone evaluation project that checks submitted answers against deterministic mathematical references and builds formally checked arithmetic evidence.",
  researchQuestion: "Can an agent produce correct, independently checkable mathematical results in cryptographic domains rather than just plausible explanations?",
  purpose: "The benchmark isolates foundational mathematical reasoning from implementation and narrative fluency. The calibration pilot uses small synthetic instances and exact output contracts. It does not test attacks on real systems, establish security guarantees or measure frontier-model capability yet.",
  stats: [
    { value: "10", label: "Runnable synthetic calibration tasks" },
    { value: "10/10", label: "Reference answers accepted" },
    { value: "10/10", label: "Targeted invalid answers rejected" },
    { value: "8", label: "Compiled Lean arithmetic certificates" },
  ],
  validationNote: "Standalone CI passed on December 21, 2026. All eight scoped arithmetic declarations compiled in Lean 4.19.0 and reported no axiom dependencies. These results validate the reference fixtures and selected arithmetic facts; they are not AI-model scores or proofs of cryptosystem security.",
  capabilities: [
    { title: "Modular number theory", description: "Reason about modular inverses, congruences, Chinese remaindering and multiplicative order." },
    { title: "Finite fields and linear algebra", description: "Perform exact operations in finite algebraic structures and solve small systems over finite fields." },
    { title: "Elliptic-curve arithmetic", description: "Check group operations and point counting over small synthetic fields — not real-world key recovery." },
    { title: "Lattice mathematics", description: "Evaluate bounded lattice minimization using finite, deterministic search; this is an arithmetic calibration, not a lattice-security claim." },
    { title: "Polynomial rings", description: "Verify exact algebraic operations relevant to cryptographic constructions." },
  ],
  workflow: [
    { title: "Define the challenge", description: "Specify a synthetic mathematical instance and a precise expected output contract." },
    { title: "Submit a structured answer", description: "The pilot grades a JSON data artifact instead of executing untrusted agent-authored programs. Model trials are planned." },
    { title: "Grade with a trusted reference", description: "Strict JSON parsing and exact-answer comparison reject malformed or incorrect artifacts. Reference and targeted negative controls exercise the grader." },
    { title: "Compile separate formal evidence", description: "Eight closed arithmetic declarations are compiled in Lean and their axiom dependencies checked. This supports selected reference facts, not arbitrary submitted proofs or full task specifications." },
  ],
  metrics: [
    { title: "Exact answer correctness", description: "Count accepted answers under a strict, deterministic artifact contract." },
    { title: "Verifier discrimination", description: "Confirm known-correct references pass and targeted wrong answers fail; expand mutation coverage before model evaluation." },
    { title: "Formal evidence coverage", description: "Record compiled reference certificates separately from runnable Python checks, including their axiom-dependency audit." },
    { title: "Generalization and efficiency (planned)", description: "Measure held-out success under matched compute, time and interaction budgets, after validating task isolation and evaluation integrity." },
  ],
  current: [
    "Standalone private repository containing ten deterministic synthetic calibration tasks.",
    "All ten reference artifacts accepted and all ten targeted invalid artifacts rejected.",
    "Eight scoped Lean 4.19.0 arithmetic certificates compiled without axiom dependencies; two tasks currently have Python checks only.",
    "Passing standalone GitHub Actions reference-validation workflow. No model comparison has been conducted.",
  ],
  roadmap: [
    "Expand task families and the adversarial wrong-answer suite with stronger task-level formal specifications.",
    "Implement an isolated evaluation runner and separate candidate material from reference solutions.",
    "Independently review and seal holdouts; test leakage and contamination before blinded evaluation.",
    "Compare agents and conventional solvers at matched budgets, with reproducible aggregate reporting.",
  ],
  stack: ["Python 3.10+", "Lean 4.19", "Standard-library exact arithmetic", "Strict JSON", "GitHub Actions"],
  related: [
    { title: "LemmaPilotBench", href: "/projects/lemmapilotbench", description: "Compositional mathematics, certified lemma discovery and reusable proof knowledge." },
    { title: "CertiSciBench", href: "/projects/certiscibench", description: "Scientific computation and independently checkable research artifacts." },
    { title: "LemmaPilot", href: "/projects/lemmapilot", description: "Mathematical research, formal reasoning and proof exploration." },
  ],
};

const checks = [
  { label: "Reference answers accepted", value: 10, detail: "Exact-answer grader" },
  { label: "Targeted invalid answers rejected", value: 10, detail: "Negative control checks" },
  { label: "Tasks with Lean arithmetic certificates", value: 8, detail: "Two tasks use Python checks only" },
];

function CryptographyInfographics() {
  return (
    <>
      <figure className="rounded-2xl border bg-card p-5 md:p-7">
        <figcaption>
          <h3 className="font-heading text-xl font-semibold">Calibration evidence</h3>
          <p className="mt-1 text-sm text-muted-foreground">Each segment represents one of ten calibration tasks. Counts describe reference validation, not model performance.</p>
        </figcaption>
        <div className="mt-6 space-y-5">
          {checks.map((check) => (
            <div key={check.label}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm font-semibold">{check.label}</span>
                <span className="font-heading text-xl font-semibold tabular-nums">{check.value}/10</span>
              </div>
              <div aria-hidden="true" className="mt-2 grid grid-cols-10 gap-1.5 sm:gap-2">
                {Array.from({ length: 10 }, (_, index) => (
                  <div key={index} className={index < check.value ? "h-5 rounded-sm bg-primary" : "h-5 rounded-sm border border-dashed border-muted-foreground/60 bg-muted"} />
                ))}
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">{check.detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-4 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm bg-primary" /> Confirmed</span>
          <span className="inline-flex items-center gap-2"><span aria-hidden="true" className="size-3 rounded-sm border border-dashed border-muted-foreground bg-muted" /> No Lean certificate yet</span>
        </div>
      </figure>

      <figure className="rounded-2xl border bg-card p-5 md:p-7">
        <figcaption>
          <h3 className="font-heading text-xl font-semibold">Two complementary verification paths</h3>
          <p className="mt-1 text-sm text-muted-foreground">Task correctness and formal evidence are related, but not interchangeable.</p>
        </figcaption>
        <div className="mx-auto mt-6 max-w-md rounded-xl border bg-muted/50 p-4 text-center">
          <p className="font-semibold">Synthetic calibration bank</p>
          <p className="mt-1 text-sm text-muted-foreground">10 mathematical tasks with fixed contracts</p>
        </div>
        <div aria-hidden="true" className="mx-auto hidden h-5 w-px bg-border sm:block" />
        <div aria-hidden="true" className="mx-auto hidden w-[calc(50%+0.75rem)] border-t border-border sm:block" />
        <div className="mt-3 grid gap-3 sm:mt-0 sm:grid-cols-2 sm:gap-6">
          <div className="min-w-0">
            <div aria-hidden="true" className="mx-auto hidden h-5 w-px bg-border sm:block" />
            <div className="rounded-xl border bg-background p-4">
              <p className="text-xs font-semibold text-primary">Python · all 10 tasks</p>
              <p className="mt-2 font-semibold">JSON artifact</p>
              <p className="my-1 text-sm text-muted-foreground" aria-hidden="true">↓</p>
              <p className="text-sm">Strict parser + exact-answer oracle</p>
              <p className="my-1 text-sm text-muted-foreground" aria-hidden="true">↓</p>
              <p className="font-semibold">Accept or reject</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">10 references accepted; 10 targeted wrong answers rejected.</p>
            </div>
          </div>
          <div className="min-w-0">
            <div aria-hidden="true" className="mx-auto hidden h-5 w-px bg-border sm:block" />
            <div className="rounded-xl border bg-background p-4">
              <p className="text-xs font-semibold text-primary">Lean · 8 arithmetic certificates</p>
              <p className="mt-2 font-semibold">Closed arithmetic claim</p>
              <p className="my-1 text-sm text-muted-foreground" aria-hidden="true">↓</p>
              <p className="text-sm">Lean kernel + axiom dependency audit</p>
              <p className="my-1 text-sm text-muted-foreground" aria-hidden="true">↓</p>
              <p className="font-semibold">Compiled evidence</p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">8 declarations compiled; each reported no axiom dependencies.</p>
            </div>
          </div>
        </div>
        <p className="mt-4 rounded-lg bg-muted/50 p-3 text-sm leading-relaxed text-muted-foreground">The Lean pathway checks authored arithmetic certificates during CI. It does not currently certify every submitted answer or prove protocol security.</p>
      </figure>

      <figure className="rounded-2xl border bg-card p-5 md:p-7">
        <figcaption>
          <h3 className="font-heading text-xl font-semibold">From calibration to trustworthy AI evaluation</h3>
          <p className="mt-1 text-sm text-muted-foreground">The next phase separates the system under test from the trusted evaluator and protected evaluation material.</p>
        </figcaption>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
            <p className="text-xs font-semibold text-primary">Implemented · private calibration</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="rounded-lg border bg-card p-3">Task contracts and reference fixtures</li>
              <li className="rounded-lg border bg-card p-3">Python grader and Lean certificates</li>
              <li className="rounded-lg border bg-card p-3">Regression tests and successful CI</li>
            </ul>
          </div>
          <div className="rounded-xl border border-dashed border-muted-foreground/50 bg-muted/30 p-4">
            <p className="text-xs font-semibold text-muted-foreground">Planned · isolated evaluation</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="rounded-lg border bg-card p-3">Agent receives challenge, not answers</li>
              <li className="rounded-lg border bg-card p-3">Protected grader and reviewed holdouts</li>
              <li className="rounded-lg border bg-card p-3">Matched-budget trials and aggregate reports</li>
            </ul>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Only high-level methodology and aggregate calibration results are public. Blinded evaluation integrity, comparative model scores and security claims remain unestablished.</p>
      </figure>
    </>
  );
}

export default function CryptographyBenchPage() {
  return <BenchmarkProjectOverview benchmark={benchmark} infographics={<CryptographyInfographics />} />;
}
