import type { Metadata } from "next";
import { BenchmarkProjectOverview, type BenchmarkOverview } from "@/components/benchmark-project-overview";

export const metadata: Metadata = {
  title: "DistributedSpatialIntelligenceBench | TOMO-inspired spatial AI evaluation",
  description: "An independent benchmark for persistent spatial reasoning, multi-agent coordination, resilient synchronization and verified industrial missions.",
};

const benchmark: BenchmarkOverview = {
  title: "DistributedSpatialIntelligenceBench",
  summary: "An independent AI benchmark inspired by TOMO: can agents maintain a trustworthy map of a changing physical environment, coordinate multiple robots, and complete tasks despite missing observations and unreliable connectivity?",
  researchQuestion: "Can distributed physical AI maintain correct, actionable spatial knowledge under partial observability, network interruptions and resource constraints?",
  purpose: "TOMO separates site-level world knowledge from robot-level perception and movement. This benchmark turns the underlying research questions into model-neutral measurable challenges. Agents can use centralized, distributed, symbolic or learned architectures; the grader checks behavior, not the design choice.",
  stats: [
    { value: "120", label: "Scenario designs" },
    { value: "24", label: "Runnable development tasks" },
    { value: "24/24", label: "Reference solutions accepted" },
    { value: "24/24", label: "Targeted negative controls rejected" },
  ],
  validationNote: "The foundational pilot uses small deterministic synthetic scenarios and separately checked JSON artifacts. All 24 development reference solutions and targeted wrong answers were tested locally, and all 24 Harbor task schemas validated. The original ten also passed separate-verifier Docker oracle trials. The remaining 96 protected scenarios are designs awaiting implementation and review, not executable evaluation results. No AI-model scores or physical robot safety certification are claimed.",
  capabilities: [
    { title: "Multi-view spatial reconstruction", description: "Align observations in common coordinates, recover geometry and identities, and reason about traversability and uncertainty." },
    { title: "Persistent spatial memory", description: "Maintain time-qualified world state as objects move and observations arrive late, become stale or contradict each other." },
    { title: "Multi-agent coordination", description: "Allocate work, plan collision-free routes, handle handoffs and respect shared resources under bounded budgets." },
    { title: "Network partitions and recovery", description: "Reconcile distributed replicas, preserve concurrent updates and deliver necessary evidence despite intermittent links." },
    { title: "Industrial mission execution", description: "Plan safe simulated inspections, track energy and deadlines, and distinguish evidence-backed completion from unconfirmed progress." },
  ],
  workflow: [
    { title: "Define an observable scenario", description: "The pilot presents synthetic grid geometry, timestamped observations, robot capabilities and discrete connectivity constraints. Richer RGB/depth and 3D simulation is planned." },
    { title: "Emit an actionable artifact", description: "Agents return a structured graph, path, assignment, synchronization plan or mission-action sequence under an explicit contract." },
    { title: "Replay against independent constraints", description: "Trusted code checks spatial transforms, shortest paths, entity revisions, resource bounds, collision constraints, causal updates and event delivery." },
    { title: "Audit evidence and score", description: "Completion is credited only when the artifact passes the required checks; invalid moves, stale claims or unsupported completion are rejected. Later studies will compare different agents under matched budgets." },
  ],
  metrics: [
    { title: "Geometric and temporal correctness", description: "Measure spatial accuracy, world-state consistency, valid evidence and freshness at relevant time cutoffs." },
    { title: "Coordination and mission validity", description: "Check assignments, collision-free simulated motion, deadline and energy constraints, and verified completion." },
    { title: "Resilience and bandwidth (planned expansion)", description: "Measure delivery, recovery and communication overhead under repeatable fault and network-partition episodes." },
    { title: "Efficiency and generalization (planned)", description: "Compare successful verified tasks per energy unit, time and communication budget on separately reviewed unseen scenario families." },
  ],
  current: [
    "A 120-scenario design catalog across five research families; development and evaluation design banks remain private.",
    "Twenty-four runnable foundational development tasks and independent Python deterministic graders.",
    "Twenty-four accepted authored reference solutions, 24 rejected targeted negative controls, and 15 regression test groups.",
    "A shared synthetic greenhouse environment with two robots, local site memory, network outages, versioned observations, battery and water accounting, and collision-checked discrete action replay.",
  ],
  roadmap: [
    "Extend the greenhouse grid and event replay into procedural 2D/3D scenes, controlled camera/depth observations and richer site-to-site synchronization.",
    "Implement and independently audit the remaining scenario specifications, including structurally distinct evaluation environments.",
    "Compare conventional centralized planning, local-first rule-based planning and model-driven agents under equal observability and resource limits.",
    "Release authorized development material and reproducible evaluation methodology after appropriate review.",
  ],
  stack: ["Python 3.12", "Deterministic spatial replay", "Temporal world graphs", "Vector clocks", "Harbor", "Docker", "GitHub Actions"],
  related: [
    { title: "TOMO — Shared Knowledge for Robots", href: "/projects/tomo", description: "The federated world graph and local autonomy research that motivates the benchmark." },
    { title: "CertiSciBench", href: "/projects/certiscibench", description: "A complementary benchmark for independently verified scientific computation." },
    { title: "LemmaPilotBench", href: "/projects/lemmapilotbench", description: "A complementary benchmark for certified mathematical reasoning and reusable knowledge." },
  ],
};

export default function DistributedSpatialIntelligenceBenchPage() {
  return <BenchmarkProjectOverview benchmark={benchmark} />;
}
