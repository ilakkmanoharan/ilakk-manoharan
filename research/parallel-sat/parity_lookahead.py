"""Two-step merge probe with unit propagation on independent XOR triples."""
from itertools import product
import math
import random


def xor_block(x, y, z):
    return [frozenset(-v if bit else v for v, bit in zip((x, y, z), bits))
            for bits in product((False, True), repeat=3)
            if (bits[0] != bits[1]) != bits[2]]


def propagate(formula, literal):
    while True:
        formula = frozenset(clause - {-literal} for clause in formula
                            if literal not in clause)
        if frozenset() in formula:
            return None
        unit = next((next(iter(c)) for c in formula if len(c) == 1), None)
        if unit is None:
            return formula
        literal = unit


def merge_score(left, right, second):
    a = {propagate(left, sign * second) for sign in (-1, 1)}
    b = {propagate(right, sign * second) for sign in (-1, 1)}
    return int(bool((a & b) - {None}))


def probability(w, hit):
    return 1 / (1 + math.exp(-(w[0] + w[1] * hit)))


def trial(blocks, seed, weights):
    variables = list(range(1, 3 * blocks + 1))
    random.Random(seed).shuffle(variables)
    triples = list(zip(variables[::3], variables[1::3], variables[2::3]))
    formula = frozenset(c for triple in triples for c in xor_block(*triple))
    assert all(len(c) == 3 for c in formula)
    first = variables[0]
    left, right = (propagate(formula, sign * first) for sign in (-1, 1))
    assert left != right
    assert all(len(c) >= 2 for r in (left, right) for c in r)
    candidates = variables[1:]
    random.Random(seed + 10000).shuffle(candidates)
    hits = {v: merge_score(left, right, v) for v in candidates}
    assert sum(hits.values()) == 2
    ranking = sorted(candidates, key=lambda v: probability(weights, hits[v]), reverse=True)
    return hits[candidates[0]], hits[ranking[0]], len(candidates)


if __name__ == '__main__':
    weights = [0., 0.]
    # The merge indicator itself supplies the training label and feature.
    for _ in range(120):
        for hit in (0, 1):
            error = hit - probability(weights, hit)
            weights[0] += .1 * error
            weights[1] += .1 * error * hit
    for size in (4, 16, 32):
        rows = [trial(size, seed, weights) for seed in range(20)]
        print(size, 'blocks; shuffled and ranked first-choice hits:',
              sum(r[0] for r in rows), sum(r[1] for r in rows),
              '; probes per trial:', rows[0][2])
