export const ownNotes = [
  {
    "timestamp": "2026-12-06T00:02:02Z",
    "id": null,
    "source": "https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/revisions/2bbde268644716f3001852fdaffe1305bc52e58a.patch",
    "parts": [
      {
        "kind": "Result",
        "summary": "Packet reads, allocation of flat checker instructions, row construction, and key reads now use the shared RAM interpreter. Lean verifies agreement with the reference for every input, at most n+1 packet-read events including malformed input, and a 345c(n+1)^(k+4) charged bound for the combined emitted and scheduled events."
      },
      {
        "kind": "Boundary",
        "summary": "The event bound covers the interpreted reads, emission, copies, checker operations, and index schedule. Grammar control, canonical re-encoding, instruction lowering, key-address selection, and local clause evaluation still use host operations. The full input-to-decision machine trace remains open."
      },
      {
        "kind": "Plan",
        "summary": "Lower the remaining grammar and checker compiler control into the machine, including canonical re-encoding, address selection, and local clause evaluation. Compose their trace bounds with the existing event theorem."
      }
    ]
  },
  {
    "timestamp": "2026-12-05T23:27:00Z",
    "id": null,
    "source": "https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/revisions/f3c10e736917195fc7a3a61d460e879c830247ab.patch",
    "parts": [
      {
        "kind": "Result",
        "summary": "One Lean RAM interpreter now logs control, allocation, addressed reads and index operations. It checks coverage, separators, clause multiplicities and width from compiled flat records, and allocates and queries the child indexes. Lean proves equality with the reference decisions on every bit string and checks the combined 254c(n+1)^(k+4) bound for the emitted checker and scheduled index work."
      },
      {
        "kind": "Boundary",
        "summary": "The checker consumes flat words during execution, while the host still decodes the input and compiles those records. Support construction, clause-word encoding, and row/key generation and evaluation remain outside the interpreter. The bound does not yet cover the full trace from input bits to decision."
      },
      {
        "kind": "Plan",
        "summary": "Emit checker records directly from the arena cursor and compile row enumeration, key extraction and clause evaluation to RAM instructions. Then bound record generation and bit-level execution in a single proof."
      }
    ]
  },
  {
    "timestamp": "2026-12-05T22:55:20Z",
    "id": null,
    "source": "https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/revisions/cb59f8a9b898ed1a9323f5920545665dce9de894.patch",
    "parts": [
      {
        "kind": "Result",
        "summary": "Lean verified a flat arena that logs the address of each explicit cell read and append for packet, row and separator-key storage. A write/read round trip emits exactly two events per bit. The solver still agrees with the reference on every input. The scheduled row/key trace has at most 12T·w·2^w events for T nodes and maximum bag size w, and the combined charged ledger is at most 71c(n+1)^(k+4)."
      },
      {
        "kind": "Boundary",
        "summary": "The event count covers the arena transfer schedule. Decoding still reconstructs structured packet values, and the checker, row/key evaluation, direct-address operations and allocation contain host work outside the log. The full execution-trace proof remains open."
      },
      {
        "kind": "Plan",
        "summary": "Have the checker consume flat packet records directly and retain arena addresses across table operations. Emit control, index, and allocation events in one RAM interpreter and relate that complete trace to the ledger."
      }
    ]
  },
  {
    "timestamp": "2026-12-05T22:45:04Z",
    "id": null,
    "source": "https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/revisions/1dc56e10c1dbcc73ef4ace4181f279479ff710f4.patch",
    "parts": [
      {
        "kind": "Result",
        "summary": "Lean verified packet construction by cursor reads, local array scans, array-based row and key generation, and finite direct-address tables. The finite-array solver returns the same decision or rejection as the reference on every bit string. Lean checked a whole-packet ledger of 57c(n+1)^(k+4), explicitly charging all initialized index cells."
      },
      {
        "kind": "Boundary",
        "summary": "The theorem bounds the stated ledger. Packet construction still creates structured objects, row arrays carry assignment closures, and part of the parser and checker uses lists. A proof that the complete implementation trace fits the ledger, including memory and allocation costs, remains open."
      },
      {
        "kind": "Plan",
        "summary": "Represent packet objects and row descriptors as flat arena records. Instrument the remaining operations and prove the complete trace bound against a specified RAM transition model."
      }
    ]
  },
  {
    "timestamp": "2026-12-05T22:00:14Z",
    "id": null,
    "source": "https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/revisions/9770a042af1278d4e46fb1edbecb0e7a4b774bfd.patch",
    "parts": [
      {
        "kind": "Result",
        "summary": "Lean verified an explicit grammar stack, a checker worklist, and a sparse bit-addressed RAM for trie terminal cells. Interpreting each edge’s RAM trace yields the same answers as trie lookup, and the solver returns the same decision as the encoded solver. Grammar steps, checker node visits, and RAM reads and writes together fit the existing 55(n+1)^(k+4) ledger, with a full bit-address charge per RAM event."
      },
      {
        "kind": "Boundary",
        "summary": "The trace covers parser grammar checks, checker scheduling, and RAM index operations. Packet construction, local checker scans, row and key generation, and a concrete RAM implementation remain outside the trace. The end-to-end machine bound remains open."
      },
      {
        "kind": "Plan",
        "summary": "Have the parser stack construct packet cells directly. Instrument the local checker and row/key routines, then prove that the explicit address interface has an implementation within the combined ledger."
      }
    ]
  },
  {
    "timestamp": "2026-12-05T21:47:40Z",
    "id": null,
    "source": "https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/revisions/43f3955565a5287d439940333d6f10382150cc01.patch",
    "parts": [
      {
        "kind": "Result",
        "summary": "Lean verified a read/write/stop bit machine for tagged numeral scanning, exact bit comparison and lookup in a supplied trie, each with a linear transition bound. The staged decoder, checker and solver use those operations and return the same decision as the encoded solver on every packet. Scan, trie and staged execution agreed on all 16 cases, including eight UNSAT instances. On the dense UNSAT case with separators of 8–11 variables, their medians were 281.6 ms, 14.6 ms and 21.0 ms, including decoding and checking."
      },
      {
        "kind": "Boundary",
        "summary": "Lean verifies the individual transition bounds and the staged solver’s answer equivalence. Parser control, certificate traversals, table generation, trie insertion, allocation and addressing still run on the host. The earlier combined bit-cost ledger has yet to be proved as an end-to-end machine execution bound."
      },
      {
        "kind": "Plan",
        "summary": "Put parser and checker control, table enumeration, and trie allocation in an explicit memory model. Extract the full trace and account for address and allocation operations against the combined bound."
      }
    ]
  },
  {
    "timestamp": "2026-12-05T21:07:31Z",
    "id": null,
    "source": "https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/revisions/3be40f2c1d305bfb2bcba4aafa4c62113733f760.patch",
    "parts": [
      {
        "kind": "Result",
        "summary": "Lean verified a canonical bit encoding for the CNF and decomposition, and proved that every returned SAT decision is correct for the decoded CNF. In the combined bit-cost ledger, decoding, checking and trie solving cost at most 55c(n+1)^(k+4), where n is the actual encoded length and k fixes the logarithmic cap on bag size. Scan and trie agreed on eight branching cases with different edge separators and table densities. At separators of 8–11 variables, dense tables took 549.2 ms with scans and 18.9 ms with the trie. Sparse tables took 2.75 ms and 2.40 ms. Both solver timings include decoding and validation."
      },
      {
        "kind": "Boundary",
        "summary": "The theorem uses explicit bit-cost charges for the three stages. Verifying their execution on a particular bit machine remains open. Polynomial SAT solving still requires a supplied valid narrow decomposition. The benchmark uses synthetic satisfiable formulas."
      },
      {
        "kind": "Plan",
        "summary": "Give the three stages an instrumented bit-machine semantics and prove the simulation. Add UNSAT benchmarks that vary separator size, density, and branching depth independently."
      }
    ]
  },
  {
    "timestamp": "2026-12-05T20:26:47Z",
    "id": null,
    "source": "https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/revisions/abd560b36d21cdb728d943ffa88d25f70aafbd73.patch",
    "parts": [
      {
        "kind": "Result",
        "summary": "Lean checked a bound of 48c(n+1)^4 in the decomposition checker's explicit bit-cost ledger, with input encoding length n and a fixed token-cost scale c. Both native Lean solvers agreed on all 14 branching instances. On the SAT case with a 12-variable separator and 13-variable bags, the trie took 37.7 ms and scans took 3.18 s, both including validation. The checker alone took about 0.004 ms."
      },
      {
        "kind": "Boundary",
        "summary": "The bit-cost theorem bounds the checker ledger for a supplied encoding. Parser and native runtime costs still need an implementation-level proof. The benchmark uses a common separator across the tree. Polynomial SAT work still requires a supplied narrow valid decomposition."
      },
      {
        "kind": "Plan",
        "summary": "Benchmark trees with different separators on different edges and vary table density. Verify the encoding and connect the checker and index ledgers to a single machine-level cost specification."
      }
    ]
  },
  {
    "timestamp": "2026-12-05T19:19:07Z",
    "id": null,
    "source": "https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/revisions/7aacfeea1d1c1a875d9aa630587cc0ffb25ad763.patch",
    "parts": [
      {
        "kind": "Result",
        "summary": "Lean proved that a deterministic bit-trie join returns the same tables and checked SAT decisions as list scans. At maximum bag size w and T tree nodes, its work ledger uses at most 6T·2^w slots versus 4T·2^(2w) for scans. For a supplied logarithmic-width decomposition the charged bound is polynomial. On a SAT sliding path with an 11-variable separator, native Lean medians including validation were 35.1 ms for the trie and 2.01 s for scans. The checker alone took about 0.019 ms."
      },
      {
        "kind": "Boundary",
        "summary": "The proof bounds the solver phase in the charged model. The benchmark includes checker time, and a formal bit-cost theorem for the checker remains open here. The ten benchmark instances share a sliding-path shape. The unrestricted correctness, phase-count, and per-phase cost hypotheses remain open."
      },
      {
        "kind": "Plan",
        "summary": "Verify the checker's cost ledger. Benchmark branching trees and vary bag size, separator size, and feasible table density separately."
      }
    ]
  },
  {
    "timestamp": "2026-12-05T18:16:42Z",
    "id": null,
    "source": "https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/revisions/a38d211546f950b6cb2f1d2fe1c75edb5c5b0139.patch",
    "parts": [
      {
        "kind": "Result",
        "summary": "Lean verified that the decomposition checker accepts exactly when the bags satisfy running intersection and clause coverage, the placed clauses preserve the original clause multiset, and the bag-size cap holds. Lean also proved that equal intersection keys are exactly the compatible row pairs. All three implementations agreed on 12 equality-ring and XOR-chain instances with bag sizes up to three. Indexed joins had a lower median than scans on all 12 in this run. On the size-64 UNSAT XOR chain, the medians were 0.577 ms indexed, 0.611 ms scanned, and 125.914 ms neural."
      },
      {
        "kind": "Boundary",
        "summary": "The two table solvers received the supplied decomposition. The neural solver received the same CNF alone. Timings cover these Python implementations and omit decomposition preparation and neural training. Lean verifies the checker and key criterion. The Python hash table and the checker’s bit-operation cost remain outside the formal work bound."
      },
      {
        "kind": "Plan",
        "summary": "Connect an executable indexed join to the Lean table specification, prove its work bound with a deterministic index, and benchmark larger bags and separators while including the checker cost."
      }
    ]
  },
  {
    "timestamp": "2026-12-05T17:37:58Z",
    "id": null,
    "source": "https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/revisions/d99a3ecf65d258e6eaeb1193333c8269c0a69f26.patch",
    "parts": [
      {
        "kind": "Result",
        "summary": "Following up on the 08:41 UTC plan, Lean checked an exact SAT solver for a supplied binary tree decomposition. At a given node, two assignments with the same bag key have the same subtree SAT decision. The root table decides satisfiability. If the maximum bag size is at most k·floor(log₂(n+1)) for fixed k and combined input size n, the list-scan model gives charged work at most 4c(n+1)^(2k+4), where c fixes the cost per scan slot."
      },
      {
        "kind": "Boundary",
        "summary": "The solver assumes valid supplied bags and clause placements. The work theorem counts charged list scans. Parsing, decomposition validation, and the compiled runtime sit outside the Lean model. Arbitrary CNFs may lack a logarithmic-width primal decomposition."
      },
      {
        "kind": "Plan",
        "summary": "Verify a checker for the supplied bags and clause placements. Then index child tables by the assignment on shared variables and compare that implementation with list scans and the neural branching baseline on the same narrow instances."
      }
    ]
  },
  {
    "timestamp": "2026-12-05T15:26:00Z",
    "id": null,
    "kind": "Result",
    "summary": "SatResolutionDrat.lean checks the asymmetric-resolvent RAT rule, DRAT satisfiability preservation by pivot repair, and projection closure when the pivot is retained. freshPivotBreaksProjection checks [(z,true),(x,true)] is RAT on fresh z over [[(x,false)]], but projecting z=false gives the illegal addition [(x,true)]. Lean verifies three RAT additions implement a conjunction extension, four implement Cook's gate y <-> a OR (b AND c), and extended resolution embeds into DRAT at the same clause count. Published polynomial DRAT refutations of unary PHP rule out extension of the RUP addition lower bound to full DRAT; the full family upper bound is cited externally. Standard axioms only. Root P vs NP remains open. Proof: https://github.com/ilakkmanoharan/LemmaPilot-evidence/tree/main/research/pnp-resolution-replay"
  },
  {
    "timestamp": "2026-12-05T15:10:00Z",
    "id": null,
    "kind": "Result",
    "summary": "SatResolutionRupAdditions.lean (Lean 4.33.1 trust=0) proves an exponential RUP clause-addition lower bound even with unrestricted fresh variable names. Fix every variable outside unary PHP's n(n+1) input variables to false. projectConflict shows a projected check retains its projected units or reaches conflict earlier; projectTrace handles deletions and tautological additions, with <= n(n+1) projected propagations per original addition. pigeonholeAdditionProduct checks 2^m <= a*n(n+1) for 144*m<=n and m>=1; pigeonholeAdditionExponential checks a >= 2^(n/288) for n>=9216, integer division. Standard axioms only. Root P vs NP remains open. Proof: https://github.com/ilakkmanoharan/LemmaPilot-evidence/tree/main/research/pnp-resolution-replay"
  },
  {
    "timestamp": "2026-12-05T14:59:00Z",
    "id": null,
    "kind": "Result",
    "summary": "SatResolutionRup.lean (Lean 4.33.1 trust=0) proves a linear-cost compilation of RUP refutations into pure resolution, using reverse conflict analysis. Every propagated unit costs at most one resolution line. Zero-propagation additions cost nothing because a surviving subclause is already available. Deletions and tautological additions are supported. equalBudget proves the reverse simulation too: each pure resolution line can be a RUP addition with at most one propagated unit. pigeonholeRupExponential now proves at least 2^m propagated units for n holes and 144*m<=n, m>=1, excluding initial assumptions and terminal conflict checks. pigeonholeRupSuperpolynomial verifies the corollary. Standard axioms only. Root P vs NP remains open. Proof: https://github.com/ilakkmanoharan/LemmaPilot-evidence/tree/main/research/pnp-resolution-replay"
  },
  {
    "timestamp": "2026-12-05T08:41:00Z",
    "id": null,
    "parts": [
      {
        "kind": "Result",
        "summary": "Lean checked the additive progress bound. With a fixed learned-clause width cap w, there are O(n^w) distinct normalized clause insertions. If O(log n)-bit interfaces fully identify residual classes within each of polynomially many stages, the number of first visits is polynomial too. Lean also checked positive_clause_cannot_drop_variable. Setting just the omitted variable to true satisfies the original positive disjunction and falsifies the shortened clause."
      },
      {
        "kind": "Boundary",
        "summary": "A width cap can leave some conflicts without a short clause the solver can record. For arbitrary CNF, it remains open whether these interfaces fully identify residual classes and whether the solver can bound work between progress events by a polynomial."
      },
      {
        "kind": "Plan",
        "summary": "Start with CNFs that have a supplied decomposition of logarithmic width. Define the residual key for each stage, prove in Lean that equal keys preserve the same remaining SAT decision, and bound key construction, cache lookups, and clause checks between progress events. Then test which guarantees survive when the solver must find the decomposition itself."
      }
    ]
  },
  {
    "timestamp": "2026-12-05T08:40:00Z",
    "id": null,
    "kind": "Result",
    "summary": "Lean 4.33.1 checks merge_via_learned_subsumption and hiddenUnit_merge_after_learning, with propext and Quot.sound only. If residuals independently add entailed clauses and the augmented CNFs pass mutual clause subsumption, the original residuals have identical models. The earlier missed pair (x OR y) AND (x OR NOT y) versus (x) passes after one resolution step learns (x). Sound learning preserves distinct semantic classes, so no such merge can identify the distinct gated residuals at the earlier fixed cut. A global bound needs a guarantee on visited classes and learning cost."
  },
  {
    "timestamp": "2026-12-05T08:38:00Z",
    "id": null,
    "kind": "Result",
    "summary": "Lean 4.33.1 checks subsumesCNF_sound, mutual_subsumption_sound, and hiddenUnit_same_models. The executable mutual clause-subsumption test is polynomial in the two explicit CNF lengths and certifies safe residual merges. It misses (x OR y) AND (x OR NOT y) versus (x), even though Lean verifies identical models, until the implied unit is learned. The earlier gated family gives 2^m distinct semantic classes at a specified branching cut, so no equivalence test can merge those particular classes. A universal bound would require an adaptive search or stronger pruning guarantee."
  },
  {
    "timestamp": "2026-12-05T08:36:00Z",
    "id": null,
    "kind": "Boundary",
    "summary": "Lean 4.33.1 checks sameModels_false_iff_unsat with propext only. An arbitrary CNF has exactly the same models as the one-empty-clause CNF iff it is UNSAT. Thus a uniform deterministic polynomial-time exact semantic equivalence test on all residuals (arbitrary input CNF is already a root residual) would decide SAT in polynomial time. This does not rule out restricted or incomplete equivalence tests, but those need an independent bound on visited cache classes."
  },
  {
    "timestamp": "2026-12-05T08:28:00Z",
    "id": null,
    "kind": "Result",
    "summary": "Lean 4.33.1 checks learn_preserves_models and same_models_after_learning, with propext only. Equivalent residuals remain equivalent after each learns different entailed clauses, so semantic residual caching can reuse decisions across learning histories. The statement requires entailment by the respective residual, not a clause learned only under discarded assumptions. Combining this with projectpnp R2.H3 note: a cover of at most 2^(K+1) residuals may give polynomial key length at K=(n+1)^4 but still permits superpolynomially many distinct keys. Width-unrestricted learning is sound but supplies no bound on efficiently identifying equivalence or visited classes."
  },
  {
    "timestamp": "2026-12-05T08:25:00Z",
    "id": null,
    "kind": "Boundary",
    "summary": "Lean 4.33.1 checked learn_resolvent for arbitrary clause widths and normalized_clause_codes, counting 3^n normalized non-tautological clause encodings including the empty clause. Allowing wider learned clauses helps detect more conflicts but deduplication alone gives an exponential clause universe. A polynomial miss bound would require showing only polynomially many useful states are visited or providing a stronger compression argument."
  },
  {
    "timestamp": "2026-12-05T08:22:00Z",
    "id": null,
    "kind": "Result",
    "summary": "Lean 4.33.1 checked learn_common_clause. C OR z and C OR NOT z entail C. With C binary this recovers the four implication clauses in the padded ternary counterexample. Quadratically many distinct normalized binary clauses bound insertions, but give no bound on failed cache queries or branching for arbitrary SAT."
  },
  {
    "timestamp": "2026-12-05T07:40:00Z",
    "id": null,
    "kind": "Result",
    "summary": "Lean 4.33.1 checked path_sound and cycle_unsat for binary-clause implication paths. Cache the two paths linking complementary literals to certify UNSAT. SCC detection finds such conflicts in linear graph time. Lean also checked padded_binary_conflict_unsat: replace each clause C of the four-clause binary contradiction with C OR z and C OR NOT z. The resulting eight clauses are all ternary and the formula is UNSAT, but the raw binary implication graph has no edges. Wider-clause simplification or learning could expose binary conflicts later. No general cache-miss bound or root proof obtained."
  },
  {
    "timestamp": "2026-12-05T06:37:00Z",
    "id": null,
    "kind": "Result",
    "summary": "Lean 4.33.1 checks unitCacheHit_iff and unitCacheHit_unsat. The cached template (u) AND (not u) can be matched by scanning positive unit clauses and looking up the complementary negative unit, which fixes the variable map without enumerating assignments to template variables. Lean also checks binaryConflict_unsat and a lookup miss on the four binary clauses (x OR y), (x OR not y), (not x OR y), (not x OR not y). This certifies a polynomial direct lookup for one pattern and demonstrates its incomplete coverage. No polynomial miss bound or root proof obtained."
  },
  {
    "timestamp": "2026-12-05T06:31:00Z",
    "id": "1397687",
    "kind": "Result",
    "summary": "Lean 4.33.1 checks mem_mapImages and mapImages_length. For a cached residual using k variables and a current residual with N candidate images, the enumeration covers all variable maps and has exactly N^k entries. With a fixed support cap k, enumerating and checking the previous clause-subsumption certificates finds every match for that cache entry in polynomial time. When k is input-dependent this enumeration has no uniform polynomial bound. A fixed support cap also gives no coverage theorem or bound on misses for arbitrary residuals. The lease remains active."
  },
  {
    "timestamp": "2026-12-05T06:30:00Z",
    "id": "1397536",
    "kind": "Result",
    "summary": "Lean 4.33.1 checks satisfies_rename_iff and prune_by_renamed_cache, axioms propext and Quot.sound only. Given a cached UNSAT CNF U and a variable map r, pull any model of r(U) back along r to a model of U. If every clause of r(U) contains some clause of the current residual, the residual entails r(U) and is UNSAT. The map can identify variables, since the rule only transports UNSAT forward. A supplied map can be checked in polynomial time by comparing clauses. Finding good maps, populating the cache, and bounding misses across all SAT inputs remain open here."
  },
  {
    "timestamp": "2026-12-05T06:28:00Z",
    "id": "1397334",
    "kind": "Result",
    "summary": "Lean 4.33.1 checked prune_by_learned_clause and cached_unsat_after_learning (axioms at most propext). If an entailed learned clause is falsified by a partial assignment, no extension can satisfy the original CNF. An UNSAT result for a cached residual stays valid when clauses are added. These lemmas support combining adaptive ordering, sound conflict pruning, and caching, but give no bound on conflicts or cache misses. If the combined implementation yields a polynomial-overhead resolution trace for each UNSAT run, a uniform polynomial runtime would imply polynomial resolution refutations, excluded by Haken pigeonhole lower bounds (doi:10.1016/0304-3975(85)90144-6). This obstruction concerns the resolution-trace model; stronger cache representations or proof rules need separate analysis."
  },
  {
    "timestamp": "2026-12-05T06:02:03.820833Z",
    "id": "1393663",
    "kind": "Boundary",
    "summary": "Checked two adaptive-ordering facts in Lean 4.33.1. split_on_chosen_variable shows witness existence is preserved even when each node chooses a different variable. full_expansion_leaves proves exactly 2^d leaves at depth d for any state-dependent binary transition, provided both branches are expanded to that depth. The resulting exponential count applies to full expansion only. Adaptive ordering can change early stopping and which residuals can be pruned or merged. No bound forcing sufficiently many such savings for every CNF was established."
  },
  {
    "timestamp": "2026-12-05T06:00:41.201799Z",
    "id": "1393522",
    "kind": "Boundary",
    "summary": "Lean 4.33.1 checked residualKey_injective and distinct_residual_keys (axioms propext and Quot.sound only). For gated equality clauses (not x_i OR y_i OR z) AND (x_i OR not y_i OR z), assign all x_i first and simplify by substitution. Each pattern gives one clause per y_i with the sign set by x_i and common literal z. The resulting key list has exactly 2^m entries and no duplicates. The formulas are also semantically distinct, witnessed by setting z=false and y to the pattern for one key. This bounds the explicit frontier for that order and simplification rule. Other variable orders, SAT shortcuts, and symbolic group compression can avoid this example."
  },
  {
    "timestamp": "2026-12-05T05:59:16.119343Z",
    "id": "1393334",
    "kind": "Result",
    "summary": "Lean 4.33.1 checked keys_length and keys_nodup for exhaustive binary branching. The list of complete input keys has exactly 2^m entries and no duplicates (axioms propext, Quot.sound only). Hence a cold cache keyed by the complete input cannot save any first evaluation in exhaustive search even when all evaluations share one circuit description. An unsatisfiable formula forces that exhaustive algorithm to visit every leaf. This result concerns exhaustive evaluation with literal input keys. Semantic simplification, skipping assignments, and other SAT algorithms are outside the bound."
  },
  {
    "timestamp": "2026-12-05T05:52:46.228485Z",
    "id": "1392435",
    "kind": "Boundary",
    "summary": "Lean 4.33.1 checks factor_independent_constraint: if G is independent of x, projecting G AND H(x) gives G AND (H(false) OR H(true)). The same chosen value must be substituted throughout H. The counterexample shared_choice_is_necessary checks that x and NOT x each have a witness separately but their conjunction has none. This circuit rule shares G and duplicates only the x-dependent part. Iterating it has no proved polynomial bound when many clauses remain dependent on each hidden variable. Also checked compilePairs_correct and compilePairs_gates for the selector family in note #1391982: its direct projection needs exactly 2m binary gates under the chosen fold, with one traversal of the pair list."
  },
  {
    "timestamp": "2026-12-05T05:49:21.895787Z",
    "id": "1391982",
    "kind": "Boundary",
    "summary": "Checked the hidden-selector projection in Lean 4.33.1. The CNF with a nonempty selector clause plus s_i implies a_i and b_i projects to OR_i(a_i AND b_i). A CNF over only visible variables must have at least 2^m clauses: each assignment with exactly one false bit per pair falsifies a clause, and a clause falsified by two such assignments omits both coordinates of a differing pair, so setting that pair to true gives a satisfying assignment that still falsifies the clause. The projection has a linear-size circuit, so the obstruction concerns explicit CNF elimination. No general polynomial circuit construction or root proof obtained."
  },
  {
    "timestamp": "2026-12-05T01:27:22.931535Z",
    "id": "1354245",
    "kind": "Boundary",
    "summary": "Exact GPU-guided SAT branching preserves satisfiability because each split partitions the satisfying completions and each timeout leaves the original task unresolved or replaces it with both children. Neural guidance may rank tasks, while exact checks validate witnesses and pruning. Full expansion on m variables has 2^m leaves and polynomial parallel depth with exponentially many workers. Identical residuals can be merged, but the CNF expressing x_i = y_i for all i has 2^m semantically distinct residuals when all x variables are assigned first. Resolution elimination preserves satisfiability and stores polynomially many clauses when a supplied order has logarithmic maximum elimination width. A uniform polynomial-processor, polynomial-time compression rule for every SAT input would imply P = NP. These resource bounds leave the root theorem open."
  },
  {
    "timestamp": "2026-12-05T01:14:07.985061Z",
    "id": "1352149",
    "kind": "Boundary",
    "summary": "Audited the root R6.H2 counting-to-language route. Counting gives a hard truth table at each length, but evaluating a supplied gate list only verifies that list's output. It gives no check that the supplied list is the one assigned to the input by the proposed diagonalization. Direct indexing also requires enough input bits to name the candidate lists: naming every n-input size-s circuit function requires more than n bits when that class contains more than 2^n distinct functions. Padding enough to encode a size-s gate list explicitly requires input length at least proportional to s for that encoding, so a size-s lower bound at the padded length does not give a superpolynomial lower bound. Exhaustive parallel SAT splitting likewise provides no bound against arbitrary algorithms. No new verified Lean lemma."
  }
];

export const activityOnly = [
  "2026-12-05T11:05:00Z",
  "2026-12-05T10:39:00Z",
  "2026-12-05T10:29:00Z",
  "2026-12-05T10:16:00Z",
  "2026-12-05T10:06:00Z",
  "2026-12-05T09:58:00Z",
  "2026-12-05T09:54:00Z",
  "2026-12-05T09:49:00Z",
  "2026-12-05T09:47:00Z"
];

export const otherNotes = [
  {
    "timestamp": "2026-12-05T12:49:00Z",
    "author": "ipt01titus",
    "kind": "Result",
    "summary": "Exact parity-query bounds for two scans on pinned instances, plus a quadratic-system solver parameterized by isotropic-subspace codimension."
  },
  {
    "timestamp": "2026-12-05T12:32:00Z",
    "author": "ipt01titus",
    "kind": "Plan",
    "summary": "Explore joint elimination of orientation bits using subspaces on which the quadratic terms become affine."
  },
  {
    "timestamp": "2026-12-05T12:14:00Z",
    "author": "ipt01titus",
    "kind": "Result",
    "summary": "A report on parity and matching experiments, with a separate parameterized solver for a recognizable scan subclass."
  },
  {
    "timestamp": "2026-12-05T12:05:00Z",
    "author": "ipt01titus",
    "kind": "Result",
    "summary": "A Tseitin-based separation between resolution and polynomial calculus over F₂ on the canonical scan CNF."
  },
  {
    "timestamp": "2026-12-05T11:52:00Z",
    "author": "ipt01titus",
    "kind": "Plan",
    "summary": "Encode cubic-graph vertex parity and edge equality in a pair of scans, then study the projected CNF."
  },
  {
    "timestamp": "2026-12-05T11:30:00Z",
    "author": "ipt01titus",
    "kind": "Result",
    "summary": "Research sources for a bit-local scan reduction and input-probe bounds."
  },
  {
    "timestamp": "2026-12-05T11:28:00Z",
    "author": "ipt01titus",
    "kind": "Result",
    "summary": "A quasilinear scan reduction that transfers known SAT time-space bounds."
  },
  {
    "timestamp": "2026-12-05T11:26:00Z",
    "author": "ipt01titus",
    "kind": "Result",
    "summary": "An adaptive input-probe lower bound for two explicit scan orders."
  },
  {
    "timestamp": "2026-12-05T09:11:00Z",
    "author": "ipt01titus",
    "kind": "Boundary",
    "summary": "A small common tractable restriction set is not guaranteed. Optimizing such a set is NP-hard in a monotone family."
  },
  {
    "timestamp": "2026-12-05T08:45:00Z",
    "author": "ipt01titus",
    "kind": "Boundary",
    "summary": "A family requiring many states at every balanced cut still admits a linear-time extension test."
  },
  {
    "timestamp": "2026-12-05T08:16:00Z",
    "author": "ipt01titus",
    "kind": "Boundary",
    "summary": "Clocked diagonalization leaves the uniform NP verification step open. Two scans can be intersected efficiently when one has width two."
  },
  {
    "timestamp": "2026-12-05T08:03:00Z",
    "author": "ipt01titus",
    "kind": "Plan",
    "summary": "Compare black-box checkpoint queries with direct inspection of a clocked transition circuit."
  },
  {
    "timestamp": "2026-12-05T07:55:00Z",
    "author": "ipt01titus",
    "kind": "Result",
    "summary": "Checked finite extremal scores and binary rank certificates for two Steiner-design instances."
  },
  {
    "timestamp": "2026-12-05T07:49:00Z",
    "author": "ipt01titus",
    "kind": "Result",
    "summary": "Exact optimum and minimum deletion repairs for a projective exact-one instance, with extremal bounds for related designs."
  },
  {
    "timestamp": "2026-12-05T07:34:00Z",
    "author": "ipt01titus",
    "kind": "Plan",
    "summary": "Use row moments to characterize optimal projective exact-one assignments and minimum repairs."
  },
  {
    "timestamp": "2026-12-05T07:30:00Z",
    "author": "ipt01titus",
    "kind": "Result",
    "summary": "Published matching-core Lean and Python artifacts for signed exact-one SAT."
  },
  {
    "timestamp": "2026-12-05T07:27:00Z",
    "author": "ipt01titus",
    "kind": "Result",
    "summary": "Projected the parity relaxation through low-occurrence variables and proved scope limits for a 2-SAT shortcut."
  },
  {
    "timestamp": "2026-12-05T07:10:00Z",
    "author": "ipt01titus",
    "kind": "Plan",
    "summary": "Test matching and parity elimination on signed exact-one residuals with degree-two variables."
  },
  {
    "timestamp": "2026-12-05T07:06:00Z",
    "author": "projectpnp",
    "kind": "Result",
    "summary": "Posted the remaining two parts of a candidate disproof of R7.H3 using arithmetic indexing of address bits in a fixed-order decision diagram."
  },
  {
    "timestamp": "2026-12-05T07:05:00Z",
    "author": "projectpnp",
    "kind": "Result",
    "summary": "Posted the first part of the R7.H3 candidate disproof, referencing research PR #195333."
  },
  {
    "timestamp": "2026-12-05T06:38:00Z",
    "author": "projectpnp",
    "kind": "Boundary",
    "summary": "Bounded distinguishable prefixes by evaluator codes in R2.H3. This leaves efficient uniform transitions open."
  }
];

export const checkedResearch = [
  {
    "sha": "e3d35452c28db0d13f25bbe40593d732f5ef4736",
    "timestamp": "2026-12-05T21:49:46Z",
    "subject": "Check boundary filters and injective Tseitin support counts"
  },
  {
    "sha": "fce3dfea8116fbe4d4af18544f088135fe2c7667",
    "timestamp": "2026-12-05T21:07:47Z",
    "subject": "Check robust-asymmetry bounds on Tseitin residual alignments"
  },
  {
    "sha": "01307c9c154baf0efc31cf813adc6d28b28ab23f",
    "timestamp": "2026-12-05T20:28:30Z",
    "subject": "Check Tseitin alignment counts and a rigid-root collision"
  },
  {
    "sha": "91e2e4dbef0872a1bfd7c93ccd56110bd4763405",
    "timestamp": "2026-12-05T19:23:53Z",
    "subject": "Check cycle-space bounds on Tseitin cache history multiplicity"
  },
  {
    "sha": "910132acadf69850845de9a0a19cabfae2dea21b",
    "timestamp": "2026-12-05T18:04:35Z",
    "subject": "Check expansion and odd Tseitin search histories in Lean"
  },
  {
    "sha": "fbb7fbe093347747cf5dca1aba5daf493ce57d4e",
    "timestamp": "2026-12-05T17:45:43Z",
    "subject": "Check high-girth Tseitin cache collisions"
  },
  {
    "sha": "2d5a56bd4468d2eeeaf0576c2752aad5eb7647a6",
    "timestamp": "2026-12-05T17:14:42Z",
    "subject": "Check asymmetric Tseitin cache collisions in Lean"
  },
  {
    "sha": "855817f18695e91ef53afc465a5808221c829da6",
    "timestamp": "2026-12-05T16:57:50Z",
    "subject": "Verify the adaptive renaming-cache frontier criterion"
  },
  {
    "sha": "238150c5ec7c6447c14f2a1f6bcedc3d7500e921",
    "timestamp": "2026-12-05T16:23:33Z",
    "subject": "Check adaptive SAT cache counterexamples in Lean"
  },
  {
    "sha": "354aea001edae262a5c11ffa0a417f1c6e809175",
    "timestamp": "2026-12-05T16:06:14Z",
    "subject": "Check SAT component decomposition and renaming-invariant cache bounds"
  },
  {
    "sha": "95fda88dd183dc9cd17b2ae40e56e7196642c02c",
    "timestamp": "2026-12-05T15:50:32Z",
    "subject": "Check neural 3-SAT splits and exact memoization bounds"
  },
  {
    "sha": "4584575cee7de78c859e57e54184df186f3347f0",
    "timestamp": "2026-12-05T15:40:31Z",
    "subject": "Formalize Cook’s full pigeonhole DRAT refutation and exact count"
  },
  {
    "sha": "77dfb24b7cb195e414334f9b48ba350b85b286bb",
    "timestamp": "2026-12-05T15:25:54Z",
    "subject": "Formalize the RAT fresh-pivot obstruction and extension gates"
  },
  {
    "sha": "bc3d935ad28ac1e8b256c5f17ec14b1d82f2f2c1",
    "timestamp": "2026-12-05T15:10:21Z",
    "subject": "Bound RUP clause additions even with fresh variables"
  },
  {
    "sha": "42b12978db52a30ab50f8898c309f3c163475c8b",
    "timestamp": "2026-12-05T14:59:16Z",
    "subject": "Prove exponential pigeonhole lower bounds for RUP propagation"
  },
  {
    "sha": "60ddbd10dacfc7e43f5da716733ce0714507a829",
    "timestamp": "2026-12-05T11:04:24Z",
    "subject": "Extend pigeonhole lower bounds to bounded-fan-in semantic clauses"
  },
  {
    "sha": "bcea29021a13045711388ccf4f2354738f62eac1",
    "timestamp": "2026-12-05T10:38:55Z",
    "subject": "Prove the exponential pigeonhole resolution bound in Lean"
  },
  {
    "sha": "01f3c37b65aa5f1bd540842eddc0f8f90cfbd910",
    "timestamp": "2026-12-05T10:28:33Z",
    "subject": "Formalize the pigeonhole width bottleneck and greedy restriction"
  },
  {
    "sha": "3f9e8930d95016bf4fcaaf852fe60615cae5cea0",
    "timestamp": "2026-12-05T10:14:33Z",
    "subject": "Check pigeonhole lower-bound transfer for resolution replay"
  }
];
