# Adaptive variable ordering and the SAT boundary

Lean 4.33.1 checks the accompanying research lemmas. The new theorem,
`SatBoundary.AdaptiveOrdering.dense_boundary`, proves that when every pair
of variables occurs together positively in a clause, every assigned variable
is still on the boundary at any cut with an unassigned variable.

For the CNF containing (x_i OR x_j) for every pair, even an adaptive order
therefore has a boundary of size floor(m/2) after assigning half of m
variables. This limits the logarithmic-boundary argument. The example
itself is easy to satisfy, and the theorem places no lower bound on general
SAT algorithms or on the number of residual classes an algorithm must visit.

Related work: [Parallel SAT Search with GPU Workers](https://sci-layer.vercel.app/articles/parallel-sat-search-with-gpu-workers).
The main Left to Solve target remains open.

## Simplification before adaptive branching

Lean checked `SatBoundary.AdaptiveOrdering.set_pure_literal`. If a variable
occurs in only one polarity, assigning it to satisfy that polarity preserves
satisfiability. Repeated scans take polynomial work because each successful
pass eliminates a variable.

On the dense all-positive pair family above, every variable is pure. The
solver can therefore settle the input before branching. The eight ternary
clauses in the padded binary-conflict example have no pure literal, no unit
clause, and no strict clause-subsumption deletion. These simplifications can
stall on an unsatisfiable residual. The result gives no universal bound on
subsequent branching or total work.

## Learning after pure-literal simplification stalls

Lean checked that each variable occurs in both polarities in the padded
conflict and every input clause is ternary. The theorem
`SatBoundary.ImplicationCache.learn_binary_conflict_from_padded` shows that
the eight input clauses entail the four binary clauses of the original
conflict. One resolution step per pair (C OR z), (C OR NOT z) recovers C.
The recovered binary clauses give implication paths in both directions
between x and NOT x, so this example can be closed without branching.

This concrete success does not provide a polynomial bound on the number or
width of useful learned clauses for arbitrary CNFs.

## Neural ranking on a hidden implication chain

Lean checked `SatBoundary.ImplicationCache.hiddenChain_unsat` for every
chain length. The formula forces the first variable true and the last false.
Each link is hidden by a pair of clauses with opposite guard literals.
One resolution per link exposes the implication, and propagation proves
UNSAT. For a guard distinct from the chain variables, the link clauses
are ternary and a hash table keyed by pivot and common clause can match
the pairs directly.

In a local toy experiment, one sigmoid neuron was trained on chains of
length 4, 8, and 16 to rank the link whose source is the current frontier.
It selected every correct link on lengths 32, 128, and 512 after shuffling
the remaining candidates. Every selected pair was checked against the
generated parent clauses. Rescoring all remaining links took 528, 8256,
and 131328 scores, respectively. The frontier indicator already exposes
the chain structure, so this experiment tests scheduling and offers no
evidence of an advantage over direct lookup. Lean checks the chain
argument independently of the experiment. No general SAT bound follows.

## Static neural ranking with distractors

Run `python3 static_graph_ranker.py` to reproduce a fixed-seed experiment.
A hidden implication chain is mixed with four distractor edges per chain
edge. Variable identifiers and candidate order are shuffled. A sigmoid
neuron trained on sizes 8, 16, and 24 uses only the in- and out-degrees at
each candidate's endpoints. The model sees no frontier or endpoint units.
Training labels identify the generated chain edges.

For test sizes 32, 128, and 512, the shuffled baseline needed 159, 631, and
2560 checked resolutions. Static neural ranking needed 64, 256, and 1024
checked resolutions, after scoring all 160, 640, and 2560 candidates.
These are counts on three generated instances, not runtime measurements.
The distractors have different degree patterns, so this setup does not
establish an advantage over a hand-written degree heuristic, or a bound on
the cost of discovering candidate resolutions in general SAT.

Lean checks `learned_path_conflict` independently of ranking. An entailed
learned graph path from a forced true variable to a forced false variable
certifies UNSAT. This is a soundness result, not a general SAT time bound.

## Degree-matched distractors

Run `python3 matched_graph_ranker.py`. Each instance has one conflicting
chain and four disconnected chains of the same length. Each distractor
chain has exactly the same multiset of endpoint degree features as the
conflicting chain. Endpoint units are withheld, and ties retain shuffled order.

Mean checked resolutions over 20 seeds:

| Chain links | Shuffled | Neural | Degree heuristic |
|---|---:|---:|---:|
| 32 | 155.90 | 157.85 | 157.15 |
| 128 | 638.05 | 638.30 | 637.25 |
| 512 | 2556.15 | 2557.20 | 2556.60 |

The heuristic favors endpoint degrees near one. The neural model is the
same static ranker trained on the earlier degree-distinct family. Both score
all candidates before sorting. This measures resolutions, not wall-clock
performance. The neural advantage disappeared on these matched instances.
Lean's `matched_feature_scores` shows that any deterministic ranker using
only identical features must assign the same score. No bound for general
SAT follows from these benchmarks.

## Neural split ranking and delayed residual merges

A toy sigmoid neuron was trained on 3, 6, and 9 pairs to rank splits by
whether their two immediate residuals are identical. The sole feature was
the result of an exact comparison of the two simplified residuals, so this
experiment tests the scoring objective and supplies no speed advantage over
the comparison itself. On 16, 64, and 256 guarded-unit pairs
(not x OR y) AND (x OR y), splitting on x was an immediate merge and the
ranker chose an immediate merge at each tested size.

On independent equality pairs x = y, none of the 32, 128, or 512 candidate
splits at the root produced identical children. All scores tied. After
assigning the matching value to the partner, both surviving branches
had identical residuals. Lean checks the concrete delayed-merge pattern:
`delayed_merge` proves the first two residuals differ, and
`matching_pair_merges` verifies that both matching branches yield the
same formula after the next split. This illustrates what one-step scoring
misses. No bound for general SAT follows.

## Two-step neural split lookahead

A toy sigmoid ranker was trained with immediate and two-step residual
merge indicators. For each proposed first split, the two-step feature
tries each other variable as a common second split and counts identical
surviving residuals across the two first-level branches. It uses
substitution, rejects explicit empty clauses, and does not propagate units.
The features compute exact lookahead information, so the ranker provides
no demonstrated speedup over using those features directly.

On equality chains with 2 and 3 variables, two candidate splits exposed
a two-step merge. Chains with 4, 8, and 16 variables exposed none. Lean
checks equality_block_delays_merge and equality_block_merges_at_end:
opposite coherent branches force opposite values on each remaining block
variable, and after the block is assigned both leave the same outside
condition. Unit propagation can bypass this lookahead limit on equalities.
No universal bound on the number of visited residuals or total work was
established.

## Unit propagation and two-step lookahead on XOR triples

Run `python3 parity_lookahead.py`. The input is independent ternary XOR
blocks encoded as CNF. Unit propagation stalls at the root and after
one split. Probing a second split on either remaining variable of the
same block exposes equal propagated residuals across the first branches.
Lean checks the relevant Boolean identities in `xor_one_choice_stalls`
and `xor_two_choices_merge`. The Python experiment separately checks
the absence of unit clauses and the two matching candidates on each run.

Over 20 seeds at sizes 4, 16, and 32 blocks, shuffled order selected a
merge candidate first 4, 2, and 0 times. The sigmoid ranker selected one
20 times at each size, after probing 11, 47, and 95 candidates per trial.
Its input feature is the computed merge indicator, so a direct rule
using the same indicator performs the same ranking. The test measures
one decision on generated satisfiable formulas and does not bound total
solver work on general SAT inputs.

## Conditional neural SAT reduction and research archive

The archive includes an [index of the research notes](research-note-index.md),
a [snapshot of attributable public notes](left-to-solve-public-notes.md),
the [technical paper](neural-sat-work-reduction.pdf), and the Lean source
`SatNeuralReduction.lean`.

Lean 4.33.1 checks the abstract work reduction. It combines correctness,
a polynomial phase count, a polynomial cost per phase, and a complete
ledger into a polynomial total-work bound. The solver and its universal
resource guarantees remain hypotheses. Other SAT modules and Python files
are preserved from the workspace as research artifacts.

## Executable neural SAT solver

Run `python3 neural_dimacs_solver.py input.cnf` for a DIMACS SAT decision
or use `--policy occurrence` for the baseline. Both policies apply unit
propagation and exact residual memoization in a binary trie. The neural
policy scores features from the current residual using a fixed small
network trained on synthetic examples. The solver uses an explicit stack
and does not depend on Python recursion depth.

A deterministic differential check against complete enumeration passed
on 700 generated CNFs under both policies. On the selector hard family,
at sizes 4, 8, 12 the selector-trained policy had 32, 512, 8192 misses.
The cost-trained policy had two at every tested size. This contrast is
specific to the family and rankings. Lean checks probes_from_expanded_misses
and phase_work_model, which bound probe accounting and a charged phase
under explicit assumptions. These do not verify the Python implementation
or supply a polynomial miss bound for every CNF.
