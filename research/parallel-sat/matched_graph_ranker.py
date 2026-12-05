"""Compare static degree-only rankers on exactly degree-matched distractors."""
from collections import Counter
import random
import statistics

from static_graph_ranker import features, resolutions_until_conflict, score, train


def matched_instance(length, seed, distractors=4):
    rng = random.Random(seed)
    labels = list(range((length + 1) * (distractors + 1)))
    rng.shuffle(labels)
    chains = [
        list(zip(labels[offset:offset + length], labels[offset + 1:offset + length + 1]))
        for offset in range(0, len(labels), length + 1)
    ]
    core = chains[0]
    edges = [edge for chain in chains for edge in chain]
    rng.shuffle(edges)
    guard = len(labels)
    clauses = {
        tuple(sorted((-(u + 1), v + 1, sign * (guard + 1))))
        for u, v in edges for sign in (-1, 1)
    }
    rows = features(edges)
    core_counts = Counter(rows[edge] for edge in core)
    assert all(Counter(rows[edge] for edge in chain) == core_counts for chain in chains)
    return edges, core[0][0], core[-1][1], guard, clauses, rows


def degree_priority(row):
    return -sum(abs(degree - 1) for degree in row[1:])


if __name__ == '__main__':
    weights = train()
    for size in (32, 128, 512):
        counts = []
        for seed in range(20):
            edges, source, sink, guard, clauses, rows = matched_instance(size, seed)
            orders = [
                edges,
                sorted(edges, key=lambda e: score(weights, rows[e]), reverse=True),
                sorted(edges, key=lambda e: degree_priority(rows[e]), reverse=True),
            ]
            counts.append([
                resolutions_until_conflict(order, source, sink, guard, clauses)
                for order in orders
            ])
        means = [round(statistics.mean(column), 2) for column in zip(*counts)]
        print(f'{size} links, {5 * size} candidates: mean resolutions '
              f'(shuffled, neural, degree) = {means}')
