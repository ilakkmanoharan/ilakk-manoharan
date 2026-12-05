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
