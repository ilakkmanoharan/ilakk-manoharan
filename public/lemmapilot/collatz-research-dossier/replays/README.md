# Codespaces replays of retained Collatz sources

**Ilakkuvaselvi Manoharan**  
Independent Researcher, Naperville, Illinois, USA  
[ORCID 0009-0008-8073-5416](https://orcid.org/0009-0008-8073-5416)

## Twelve finite cycle certificates

The retained `FractalCollatz.lean` defines a residue-affine step, its iteration, and the universal-entry proposition. For each exact rule and listed cycle, a different theorem zips the cycle with its cyclic successor list and verifies that every actual transition equals the stated successor. The twelve theorems cover 68 directed edges. The replay in Lean 4.33.1 confirms all twelve finite declarations. Each prints no axiom dependencies. Every universal-entry proposition is still open.

| Rule | Declaration in `FractalCollatz` | Edges |
| --- | --- | ---: |
| Terdragon | `TerdragonCycleEdges` | 4 |
| Hilbert curve | `HilbertCurveCycleEdges` | 3 |
| Sierpiński pentagon | `SierpinskiPentagonCycleEdges` | 3 |
| Sierpiński hexagon | `SierpinskiHexagonCycleEdges` | 11 |
| Minkowski sausage | `MinkowskiSausageCycleEdges` | 8 |
| Two-by-five Cantor product | `TwoByFiveCantorProductCycleEdges` | 3 |
| Three-by-four Cantor product | `ThreeByFourCantorProductCycleEdges` | 8 |
| Four-by-five Cantor product | `FourByFiveCantorProductCycleEdges` | 5 |
| Eleven-of-thirteen Cantor set | `ElevenOfThirteenCantorSetCycleEdges` | 5 |
| Thirteen-of-fifteen Cantor set | `ThirteenOfFifteenCantorSetCycleEdges` | 10 |
| Three-by-five Cantor product | `ThreeByFiveCantorProductCycleEdges` | 5 |
| Four-by-four Cantor product | `FourByFourCantorProductCycleEdges` | 3 |

The earlier Zenodo reproducibility archive includes the exact-integer audit programs and the TeX paper. The Lean file in this dossier is the separately retained author source, identified by SHA-256 in the replay transcript. [Twelve-map preprint](https://sci-layer.vercel.app/articles/twelve-fractal-inspired-collatz-type-maps) · [Zenodo version](https://doi.org/10.5281/zenodo.25028717)

## The 28-class parity refinement

Use the shortcut map $S$, with $S(n)=n/2$ on even $n$ and $S(n)=(3n+1)/2$ on odd $n$. The source assigns weight $-17$ to even inputs and $10$ to odd inputs. The prefix score is the sum of these weights. The exact 28 classes modulo $4608$ are listed in `CollatzTwentyEight.lean`. Splitting each into 64 classes modulo $294912$ gives 1792 possibilities. A lifted class passes the finite test if its uniform affine prefix has negative score at a time $0\leq k\leq15$. Exactly 727 lifted classes pass. The negative score of the remaining 1065 lifts at some later time is the hypothesis in the conditional reduction.

The file also proves that each original residue class has arbitrarily large starts with no negative prefix through any prescribed finite horizon. This obstructs a uniform horizon on the unsplit classes. For the residue $1535\bmod4608$, the source constructs arbitrarily large starts with an exact first negative time $k+\lfloor10k/17\rfloor+1$ for each $k\geq9$. The two-run identity separates the initial odd run from a subsequent sufficiently long even run and explicitly assumes a power-of-two divisibility condition for the even run. [Parent parity-count reduction](https://github.com/lefttosolve2/open-math-agents/pull/244462)

The exact retained source checks a finite search and conditional reductions. The original 28-class bound for every eligible start remains open. The upstream PR and the source-level Lean audit have their own statuses.

Lean 4.33.1 in GitHub Codespaces checked all ten named declarations at the exact source hash shown in the transcript. This replay records declaration-level verification separately from PR status.

| Declaration in `CollatzTwentyEight` | Kernel dependencies |
| --- | --- |
| `twentyEight_from_uncovered` | propext, Classical.choice, Quot.sound |
| `every_original_class_has_arbitrarily_late_witnesses` | propext, Quot.sound |
| `covered_lift_count` | None |
| `residue1535_exact_witness_time` | propext, Quot.sound |
| `score_eq_sum` | propext, Classical.choice, Quot.sound |
| `score_append` | propext |
| `affine_sound` | propext, Quot.sound |
| `certified_lift_has_negative_prefix` | propext, Quot.sound |
| `uncovered_lift_has_no_negative_prefix_through_fifteen` | propext, Quot.sound |
| `first_negative_after_two_runs` | propext, Quot.sound |

## Reproduction

The raw report `AXIOMS.txt` records Lean 4.33.1, source hashes, the Formal Conjectures checkout, and the Mathlib revision used for the parity-refinement source. The replay compiles the original cycle source and adds `#print axioms` commands to copies of both files. Run `bash replay.sh` in GitHub Codespaces with the pinned environment and both Lean files in the same directory.
